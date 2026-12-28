// Builds the sidebar and module sections from modules.js. No need to edit this to add content.
(function () {
	var modules = window.PORTFOLIO_MODULES || [];
	var nav = document.getElementById('module-nav');
	var list = document.getElementById('module-list');

	function esc(text) {
		return String(text || '').replace(/[&<>"]/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
		});
	}
	function unitId(m, u) { return m.id + '-unit-' + u.no; }

	var soon = '<div class="coming-soon">Coming soon</div>';

	function workHtml(m, u, w) {
		var pdf = esc(m.folder + w.pdf);
		return '<details class="document-preview"><summary>' +
			'<span class="document-mark">PDF</span>' +
			'<span class="document-summary"><strong>' + esc(w.title) + '</strong>' +
			'<small>' + esc(w.type) + ' · PDF document</small></span>' +
			'<span class="document-hint">Select to preview</span></summary>' +
			'<div class="document-preview-body">' +
			'<iframe class="document-frame" src="' + pdf + '#toolbar=0&amp;navpanes=0&amp;view=FitH" title="' +
			esc(w.title) + ' preview" loading="lazy"></iframe>' +
			'<div class="document-actions"><a href="' + pdf + '" target="_blank" rel="noopener">Open full PDF ↗</a>' +
			(w.word ? '<a href="' + esc(m.folder + w.word) + '" target="_blank" rel="noopener">View Word document</a>' : '') +
			'</div></div></details>';
	}

	function unitHtml(m, u) {
		var work = u.work || [];
		return '<article class="unit-section" id="' + esc(unitId(m, u)) + '">' +
			'<p class="unit-label">Unit ' + esc(u.no) + '</p><h3>' + esc(u.title) + '</h3>' +
			(work.length
				? '<div class="evidence-panel"><h4>Selected work and evidence</h4>' +
					work.map(function (w) { return workHtml(m, u, w); }).join('') + '</div>'
				: soon) +
			'</article>';
	}

	nav.innerHTML = modules.map(function (m) {
		return '<details data-module="' + esc(m.id) + '"' + (m.open ? ' open' : '') + '>' +
			'<summary>' + esc(m.title) + '<br><small>' + esc(m.date) + '</small></summary>' +
			'<nav class="unit-nav" aria-label="' + esc(m.title) + ' units">' +
			((m.units || []).map(function (u) {
				return '<a href="#' + esc(unitId(m, u)) + '"><span class="unit-no">' + esc(u.no) +
					'</span><span>' + esc(u.title) + '</span></a>';
			}).join('') || '<p class="nav-soon">Coming soon</p>') + '</nav></details>';
	}).join('');

	list.innerHTML = modules.map(function (m) {
		return '<details class="module" id="' + esc(m.id) + '" data-module="' + esc(m.id) + '"' + (m.open ? ' open' : '') + '>' +
			'<summary><span class="module-heading"><h2>' + esc(m.title) + '</h2>' +
			'<small>' + esc(m.date) + '</small></span></summary>' +
			'<div class="module-body"><p class="module-description">' + esc(m.description) + '</p>' +
			((m.units || []).map(function (u) { return unitHtml(m, u); }).join('') || soon) +
			'</div></details>';
	}).join('');

	// Opening or closing a module in the sidebar does the same in the page, and vice versa.
	var panels = Array.prototype.slice.call(document.querySelectorAll('details[data-module]'));
	panels.forEach(function (panel) {
		panel.addEventListener('toggle', function () {
			panels.forEach(function (other) {
				if (other.dataset.module === panel.dataset.module && other.open !== panel.open) other.open = panel.open;
			});
		});
	});

	// Open the right module when a link points inside it.
	function goToHash() {
		var id = decodeURIComponent(location.hash.slice(1));
		if (/^unit-\d+$/.test(id) && modules.length) id = modules[0].id + '-' + id; // links from the old page
		var target = id && document.getElementById(id);
		var module = target && target.closest('.module');
		if (!module) return;
		module.open = true;
		target.scrollIntoView();
	}
	nav.addEventListener('click', function (event) {
		// Covers clicking the same link twice, which does not change the hash.
		var link = event.target.closest('a');
		if (link && link.getAttribute('href') === location.hash) goToHash();
	});
	window.addEventListener('hashchange', goToHash);
	window.addEventListener('load', goToHash);

	// Replay the gradient flash each time a box is clicked.
	list.querySelectorAll('summary, .coming-soon').forEach(function (el) {
		var box = el.closest('.document-preview') || el;
		el.addEventListener('click', function () {
			box.classList.remove('is-clicked');
			void box.offsetWidth; // restart the animation
			box.classList.add('is-clicked');
		});
	});
})();
