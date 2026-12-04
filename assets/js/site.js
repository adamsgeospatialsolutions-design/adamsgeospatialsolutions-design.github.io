(function () {
	// Experience highlights modal
	var modal = document.getElementById('experienceModal');
	var title = document.getElementById('modalTitle');
	var subtitle = document.getElementById('modalSubtitle');
	var body = document.getElementById('modalText');
	var lastFocus = null;

	function openModal(trigger) {
		lastFocus = trigger;
		var section = trigger.closest('section');
		title.textContent = section.querySelector('h2').textContent;
		var role = section.querySelector('.role');
		var team = section.querySelector('.team');
		subtitle.textContent = [role && role.textContent.trim(), team && team.textContent.trim()].filter(Boolean).join(' · ');
		var tpl = document.getElementById('exp-' + trigger.getAttribute('data-exp'));
		body.innerHTML = tpl ? tpl.innerHTML : '';
		var list = body.querySelector('ul');
		if (list) list.classList.add('exp-modal__achievements');
		modal.classList.add('is-open');
		modal.setAttribute('aria-hidden', 'false');
		document.body.classList.add('exp-modal-open');
		modal.querySelector('.exp-modal__close').focus();
	}
	function closeModal() {
		modal.classList.remove('is-open');
		modal.setAttribute('aria-hidden', 'true');
		document.body.classList.remove('exp-modal-open');
		if (lastFocus) lastFocus.focus();
	}
	document.querySelectorAll('[data-exp]').forEach(function (btn) {
		btn.addEventListener('click', function (e) { e.preventDefault(); openModal(btn); });
	});
	modal.querySelector('.exp-modal__backdrop').addEventListener('click', closeModal);
	modal.querySelector('.exp-modal__close').addEventListener('click', closeModal);
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
	});

	// Project filters
	var filterBtns = document.querySelectorAll('.filter-link');
	var projects = document.querySelectorAll('.project-item');
	filterBtns.forEach(function (btn) {
		btn.addEventListener('click', function () {
			filterBtns.forEach(function (b) { b.classList.remove('active'); });
			btn.classList.add('active');
			var f = btn.getAttribute('data-filter');
			projects.forEach(function (p) {
				var cats = (p.getAttribute('data-category') || '').split(/\s+/);
				p.style.display = (f === 'all' || cats.indexOf(f) !== -1) ? '' : 'none';
			});
		});
	});

	// Click to copy email
	document.querySelectorAll('.copy-text').forEach(function (el) {
		el.addEventListener('click', function () {
			if (!navigator.clipboard) return;
			navigator.clipboard.writeText(el.getAttribute('data-copy')).then(function () {
				el.setAttribute('title', 'Copied!');
				setTimeout(function () { el.setAttribute('title', 'Click to copy'); }, 2000);
			});
		});
	});

	// Fallback if a hosted thumbnail fails to load
	document.querySelectorAll('.project-item img').forEach(function (img) {
		img.addEventListener('error', function () { img.src = 'images/fallback.jpg'; }, { once: true });
	});
})();
