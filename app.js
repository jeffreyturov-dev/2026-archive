import { archive, categories } from './data.js';
import { entriesByMonth, filterEntries, formatDate, validateArchive } from './lib.js';

const errors = validateArchive(archive);
if (errors.length) throw new Error(errors.join('\n'));

const state = { category: 'all', query: '' };
const timeline = document.querySelector('#timeline');
const resultCount = document.querySelector('#result-count');
const empty = document.querySelector('#empty');
const reset = document.querySelector('#reset');

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
  })[character]);
}

function renderMetrics() {
  document.querySelector('#metrics').innerHTML = archive.metrics.map((metric) => `
    <a class="metric" href="${escapeHtml(metric.source)}" target="_blank" rel="noopener noreferrer">
      <strong>${metric.value}</strong><span>${escapeHtml(metric.label)} ↗</span>
    </a>`).join('');
}

function renderFilters() {
  document.querySelector('#filters').innerHTML = categories.map((category) => `
    <button type="button" data-category="${category.id}" aria-pressed="${state.category === category.id}">${escapeHtml(category.label)}</button>`).join('');
}

function renderArchive() {
  const entries = filterEntries(archive.entries, state.category, state.query);
  const labels = Object.fromEntries(categories.map((category) => [category.id, category.label]));
  resultCount.textContent = `${entries.length} of ${archive.entries.length} moments`;
  reset.hidden = state.category === 'all' && !state.query;
  empty.hidden = entries.length !== 0;
  timeline.hidden = entries.length === 0;
  timeline.innerHTML = entries.map((entry) => {
    const originalIndex = archive.entries.findIndex((candidate) => candidate.id === entry.id) + 1;
    return `<article class="moment" id="${entry.id}">
      <div class="moment-top">
        <div class="moment-date"><span class="moment-number">${String(originalIndex).padStart(2, '0')}</span><time datetime="${entry.date}">${formatDate(entry.date)}</time></div>
        <span class="moment-tag">${escapeHtml(labels[entry.category])}</span>
      </div>
      <h3>${escapeHtml(entry.title)}</h3>
      <p class="moment-subtitle">${escapeHtml(entry.subtitle)}</p>
      <p class="moment-description">${escapeHtml(entry.description)}</p>
      <div class="moment-bottom">
        <p class="moment-lesson"><strong>Kept lesson:</strong> ${escapeHtml(entry.lesson)}</p>
        <a class="moment-link" href="${escapeHtml(entry.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(entry.linkLabel)} <span aria-hidden="true">↗</span></a>
      </div>
    </article>`;
  }).join('');
  renderFilters();
}

function renderChart() {
  const months = entriesByMonth(archive.entries);
  const maximum = Math.max(...months.map((month) => month.count));
  const chart = document.querySelector('#month-chart');
  chart.setAttribute('aria-label', months.map((month) => `${month.month}: ${month.count} archive entries`).join(', '));
  chart.innerHTML = months.map((month) => `<div class="month-bar">
    <span class="month-bar-value">${month.count}</span>
    <div class="month-bar-fill" style="height:${Math.round((month.count / maximum) * 105)}px"></div>
    <span class="month-bar-label">${month.month.slice(0, 3)}</span>
  </div>`).join('');
}

function clearFilters() {
  state.category = 'all';
  state.query = '';
  document.querySelector('#search').value = '';
  renderArchive();
}

document.querySelector('#filters').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  state.category = button.dataset.category;
  renderArchive();
});
document.querySelector('#search').addEventListener('input', (event) => {
  state.query = event.target.value;
  renderArchive();
});
reset.addEventListener('click', clearFilters);
document.querySelector('#empty-reset').addEventListener('click', clearFilters);

renderMetrics();
renderArchive();
renderChart();
