(() => {
  const $ = (selector) => document.querySelector(selector);
  const fmt = new Intl.NumberFormat('pt-BR');
  const pageSize = 10;
  const state = { all: [], filtered: [], page: 0, map: null, markers: null };
  const el = {
    search: $('#search-input'), classification: $('#class-filter'), city: $('#city-filter'),
    sites: $('#metric-sites'), cities: $('#metric-cities'), classified: $('#metric-classified'),
    period: $('#metric-period'), cityChart: $('#city-chart'), classChart: $('#classification-chart'),
    rows: $('#site-rows'), mapCaption: $('#map-caption'), mapCount: $('#map-count'),
    tableCaption: $('#table-caption'), pageCaption: $('#page-caption'),
    previous: $('#previous-page'), next: $('#next-page'),
  };

  const text = (value) => String(value ?? '');
  const safe = (value) => text(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const label = (value) => value && value !== 'nan' ? value : 'Não informado';

  function options(select, values) {
    [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR')).forEach((value) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = value;
      select.append(option);
    });
  }

  function setupMap() {
    if (!window.L) return;
    state.map = L.map('map', { scrollWheelZoom: false }).setView([-20.8, -54.5], 6);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18, attribution: '&copy; OpenStreetMap contributors',
    }).addTo(state.map);
    state.markers = L.layerGroup().addTo(state.map);
  }

  function filteredRecords() {
    const query = el.search.value.trim().toLocaleLowerCase('pt-BR');
    return state.all.filter((record) => {
      const fields = [record.nome, record.NM_MUN, record.codigo_nacional, record.id_bem, record.classificacao];
      return (!query || fields.some((field) => text(field).toLocaleLowerCase('pt-BR').includes(query)))
        && (!el.classification.value || record.classificacao === el.classification.value)
        && (!el.city.value || record.NM_MUN === el.city.value);
    });
  }

  function countsBy(records, field) {
    return records.reduce((counts, record) => {
      const value = record[field] || 'Não informado';
      counts[value] = (counts[value] || 0) + 1;
      return counts;
    }, {});
  }

  function render() {
    state.filtered = filteredRecords();
    state.page = 0;
    renderMetrics();
    renderChart(el.cityChart, countsBy(state.filtered, 'NM_MUN'), 10, false);
    renderChart(el.classChart, countsBy(state.filtered, 'classificacao'), 10, true);
    renderTable();
    renderMap();
  }

  function renderMetrics() {
    const rows = state.filtered;
    const years = rows.map((r) => Number(text(r.data_cadastro).slice(0, 4))).filter((y) => y > 1900 && y < 2100);
    el.sites.textContent = fmt.format(rows.length);
    el.cities.textContent = fmt.format(new Set(rows.map((r) => r.NM_MUN)).size);
    el.classified.textContent = fmt.format(rows.filter((r) => r.classificacao !== 'Sem classificação').length);
    el.period.textContent = years.length ? Math.min(...years) + '–' + Math.max(...years) : '—';
    el.mapCaption.textContent = fmt.format(rows.length) + ' registros com coordenadas';
    el.mapCount.textContent = fmt.format(rows.length) + ' sítios';
  }

  function renderChart(container, counts, limit, showPercent) {
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR')).slice(0, limit);
    const max = entries[0]?.[1] || 1;
    if (!entries.length) {
      container.innerHTML = '<div class="empty-state">Nenhum registro encontrado.</div>';
      return;
    }
    container.innerHTML = entries.map(([name, count]) => {
      const detail = showPercent ? fmt.format(count) + ' · ' + Math.round(count / state.filtered.length * 100) + '%' : fmt.format(count);
      if (showPercent) {
        return '<div class="class-row"><div class="class-info"><span>' + safe(name) + '</span><span>' + detail + '</span></div>'
          + '<div class="class-track"><div class="class-fill" style="width:' + Math.round(count / max * 100) + '%"></div></div></div>';
      }
      return '<div class="bar-row"><span class="bar-name">' + safe(name) + '</span>'
        + '<span class="bar-track"><span class="bar-fill" style="display:block;width:' + Math.round(count / max * 100) + '%"></span></span>'
        + '<span class="bar-value">' + detail + '</span></div>';
    }).join('');
  }

  function renderTable() {
    const total = state.filtered.length;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    state.page = Math.min(state.page, pages - 1);
    const start = state.page * pageSize;
    const rows = state.filtered.slice(start, start + pageSize);
    el.rows.innerHTML = rows.length ? rows.map((record, index) => (
      '<tr data-index="' + (start + index) + '"><td class="site-name" title="' + safe(label(record.nome)) + '">' + safe(label(record.nome))
      + '</td><td>' + safe(label(record.NM_MUN)) + '</td><td class="class-label">' + safe(label(record.classificacao))
      + '</td><td>' + safe(label(record.data_cadastro)) + '</td></tr>'
    )).join('') : '<tr><td colspan="4" class="empty-state">Nenhum sítio encontrado.</td></tr>';
    el.rows.querySelectorAll('[data-index]').forEach((row) => row.addEventListener('click', () => focus(state.filtered[Number(row.dataset.index)])));
    el.pageCaption.textContent = total ? fmt.format(start + 1) + '–' + fmt.format(Math.min(start + pageSize, total)) + ' de ' + fmt.format(total) : '0 registros';
    el.previous.disabled = state.page === 0;
    el.next.disabled = state.page >= pages - 1;
    el.tableCaption.textContent = fmt.format(total) + ' registros · selecione uma linha para localizar no mapa';
  }

  function popup(record) {
    return '<strong>' + safe(label(record.nome)) + '</strong><br>' + safe(label(record.NM_MUN))
      + ' · ' + safe(label(record.classificacao));
  }

  function focus(record) {
    if (!state.map || !record || !Number.isFinite(record.Latitude) || !Number.isFinite(record.Longitude)) return;
    state.map.flyTo([record.Latitude, record.Longitude], 11);
    L.popup().setLatLng([record.Latitude, record.Longitude]).setContent(popup(record)).openOn(state.map);
  }

  function renderMap() {
    if (!state.markers) return;
    state.markers.clearLayers();
    state.filtered.forEach((record) => {
      if (!Number.isFinite(record.Latitude) || !Number.isFinite(record.Longitude)) return;
      L.circleMarker([record.Latitude, record.Longitude], {
        radius: 4, color: '#fff', weight: 1, fillColor: '#486a57', fillOpacity: .85,
      }).bindPopup(popup(record)).addTo(state.markers);
    });
  }

  async function start() {
    try {
      const response = await fetch('./dashboard/data/sitios_ms.json');
      if (!response.ok) throw new Error('Falha ao carregar os dados');
      state.all = await response.json();
      options(el.classification, state.all.map((r) => r.classificacao));
      options(el.city, state.all.map((r) => r.NM_MUN));
      setupMap();
      [el.search, el.classification, el.city].forEach((control) => control.addEventListener(control === el.search ? 'input' : 'change', render));
      $('#clear-filters').addEventListener('click', () => {
        el.search.value = '';
        el.classification.value = '';
        el.city.value = '';
        render();
      });
      el.previous.addEventListener('click', () => { state.page--; renderTable(); });
      el.next.addEventListener('click', () => { state.page++; renderTable(); });
      render();
    } catch (error) {
      document.querySelector('main').innerHTML = '<div class="panel empty-state">Não foi possível carregar os dados. Abra o painel pelo GitHub Pages ou por um servidor local.</div>';
    }
  }

  start();
})();
