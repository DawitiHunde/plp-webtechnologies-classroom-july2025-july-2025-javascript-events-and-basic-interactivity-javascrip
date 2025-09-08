// script.js
// Purpose: Add interactivity with event listeners, DOM manipulation, and form validation.

// ---------------
// Theme Toggle
// ---------------
(function themeToggleModule() {
	const toggleButton = document.getElementById('themeToggle');
	const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
	const savedTheme = localStorage.getItem('theme');

	function applyTheme(theme) {
		const isDark = theme === 'dark';
		document.documentElement.classList.toggle('dark', isDark);
		toggleButton.setAttribute('aria-pressed', String(isDark));
		localStorage.setItem('theme', theme);
	}

	applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

	toggleButton.addEventListener('click', () => {
		const isDark = document.documentElement.classList.contains('dark');
		applyTheme(isDark ? 'light' : 'dark');
	});
})();

// ---------------------
// Hello Button + Message
// ---------------------
(function helloModule() {
	const helloBtn = document.getElementById('helloBtn');
	const helloMsg = document.getElementById('helloMsg');

	helloBtn.addEventListener('click', () => {
		helloMsg.textContent = 'Hello there! 🎉 You just triggered a click event!';
	});

	helloBtn.addEventListener('mouseover', () => {
		helloMsg.textContent = 'Hover detected. Click to see a greeting!';
	});
})();

// ---------
// Counter
// ---------
(function counterModule() {
	const countEl = document.getElementById('count');
	const decBtn = document.getElementById('decrement');
	const incBtn = document.getElementById('increment');
	const resetBtn = document.getElementById('reset');
	let count = 0;

	function update() {
		countEl.textContent = String(count);
	}

	decBtn.addEventListener('click', () => { count--; update(); });
	incBtn.addEventListener('click', () => { count++; update(); });
	resetBtn.addEventListener('click', () => { count = 0; update(); });

	// Keyboard accessibility: +/- keys when buttons are focused
	[decBtn, incBtn].forEach(btn => btn.addEventListener('keydown', (e) => {
		if (e.key === '+' || e.key === '=') { count++; update(); }
		if (e.key === '-' || e.key === '_') { count--; update(); }
	}));
})();

// ---------------------
// FAQ (Collapsible)
// ---------------------
(function faqModule() {
	const questions = document.querySelectorAll('.faq-q');
	questions.forEach((btn) => {
		btn.addEventListener('click', () => {
			const answer = btn.nextElementSibling;
			const open = btn.getAttribute('aria-expanded') === 'true';
			btn.setAttribute('aria-expanded', String(!open));
			if (answer) {
				answer.hidden = open;
			}
		});
	});
})();

// ---------------------
// Tabs
// ---------------------
(function tabsModule() {
	const tabButtons = document.querySelectorAll('.tab-btn');
	const panels = document.querySelectorAll('.tab-panel');

	function activateTab(id) {
		tabButtons.forEach((b) => b.setAttribute('aria-selected', String(b.id === id)));
		panels.forEach((p) => {
			const isActive = p.getAttribute('aria-labelledby') === id;
			p.hidden = !isActive;
		});
	}

	tabButtons.forEach((btn) => {
		btn.addEventListener('click', () => activateTab(btn.id));
		btn.addEventListener('keydown', (e) => {
			if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
				const list = Array.from(tabButtons);
				const index = list.indexOf(btn);
				const nextIndex = e.key === 'ArrowRight' ? (index + 1) % list.length : (index - 1 + list.length) % list.length;
				list[nextIndex].focus();
			}
		});
	});
})();

// ---------------------
// Dropdown
// ---------------------
(function dropdownModule() {
	const toggle = document.getElementById('dropdownToggle');
	const menu = document.getElementById('dropdownMenu');
	const selection = document.getElementById('dropdownSelection');

	function openMenu() {
		toggle.setAttribute('aria-expanded', 'true');
		menu.hidden = false;
	}
	function closeMenu() {
		toggle.setAttribute('aria-expanded', 'false');
		menu.hidden = true;
	}

	toggle.addEventListener('click', (e) => {
		e.stopPropagation();
		const expanded = toggle.getAttribute('aria-expanded') === 'true';
		expanded ? closeMenu() : openMenu();
	});

	menu.addEventListener('click', (e) => {
		const item = e.target.closest('li');
		if (!item) return;
		selection.textContent = `Selected: ${item.textContent}`;
		closeMenu();
	});

	document.addEventListener('click', (e) => {
		if (!menu.hidden && !toggle.contains(e.target)) {
			closeMenu();
		}
	});

	// Keyboard navigation
	menu.addEventListener('keydown', (e) => {
		const items = Array.from(menu.querySelectorAll('li'));
		const currentIndex = items.indexOf(document.activeElement);
		if (e.key === 'Escape') { closeMenu(); toggle.focus(); }
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			const next = items[(currentIndex + 1) % items.length];
			next && next.focus();
		}
		if (e.key === 'ArrowUp') {
			e.preventDefault();
			const prev = items[(currentIndex - 1 + items.length) % items.length];
			prev && prev.focus();
		}
		if (e.key === 'Enter' || e.key === ' ') {
			const item = document.activeElement;
			if (item && item.tagName === 'LI') {
				selection.textContent = `Selected: ${item.textContent}`;
				closeMenu();
			}
		}
	});
})();

// ---------------------
// Form Validation
// ---------------------
(function formValidationModule() {
	const form = document.getElementById('signupForm');
	const nameInput = document.getElementById('name');
	const emailInput = document.getElementById('email');
	const passwordInput = document.getElementById('password');
	const confirmPasswordInput = document.getElementById('confirmPassword');
	const termsInput = document.getElementById('terms');

	const nameError = document.getElementById('nameError');
	const emailError = document.getElementById('emailError');
	const passwordError = document.getElementById('passwordError');
	const confirmPasswordError = document.getElementById('confirmPasswordError');
	const termsError = document.getElementById('termsError');
	const formSuccess = document.getElementById('formSuccess');

	// Validation helpers
	function validateName() {
		const value = nameInput.value.trim();
		if (value.length < 2) {
			nameError.textContent = 'Name must be at least 2 characters.';
			return false;
		}
		nameError.textContent = '';
		return true;
	}

	function validateEmail() {
		const value = emailInput.value.trim();
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
		if (!emailRegex.test(value)) {
			emailError.textContent = 'Please enter a valid email address.';
			return false;
		}
		emailError.textContent = '';
		return true;
	}

	function validatePassword() {
		const value = passwordInput.value;
		// At least 8 chars, 1 letter, 1 number
		const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-={}|\[\]\\:\";'<>?,.\/]{8,}$/;
		if (!passRegex.test(value)) {
			passwordError.textContent = 'Min 8 chars, include a letter and a number.';
			return false;
		}
		passwordError.textContent = '';
		return true;
	}

	function validateConfirmPassword() {
		if (confirmPasswordInput.value !== passwordInput.value) {
			confirmPasswordError.textContent = 'Passwords do not match.';
			return false;
		}
		confirmPasswordError.textContent = '';
		return true;
	}

	function validateTerms() {
		if (!termsInput.checked) {
			termsError.textContent = 'You must accept the terms to continue.';
			return false;
		}
		termsError.textContent = '';
		return true;
	}

	// Real-time validation
	nameInput.addEventListener('input', validateName);
	emailInput.addEventListener('input', validateEmail);
	passwordInput.addEventListener('input', () => { validatePassword(); validateConfirmPassword(); });
	confirmPasswordInput.addEventListener('input', validateConfirmPassword);
	termsInput.addEventListener('change', validateTerms);

	form.addEventListener('submit', (e) => {
		e.preventDefault();
		formSuccess.textContent = '';

		const valid = [
			validateName(),
			validateEmail(),
			validatePassword(),
			validateConfirmPassword(),
			validateTerms()
		].every(Boolean);

		if (!valid) {
			formSuccess.textContent = '';
			return;
		}

		formSuccess.textContent = 'Success! Your account has been created.';
		form.reset();
	});
})();
