'use strict';
'require baseclass';
'require ui';

const SVG_NS = 'http://www.w3.org/2000/svg';
const OPEN_GROUPS_STORAGE_KEY = 'ob-nav-open-groups';

const CATEGORY_ICON_PATHS = {
	status: [
		['polyline', { points: '22 12 18 12 15 20 9 4 6 12 2 12' }]
	],
	system: [
		['circle', { cx: '12', cy: '12', r: '3' }],
		['path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' }]
	],
	network: [
		['rect', { x: '9', y: '2', width: '6', height: '5', rx: '1' }],
		['rect', { x: '2', y: '17', width: '6', height: '5', rx: '1' }],
		['rect', { x: '16', y: '17', width: '6', height: '5', rx: '1' }],
		['path', { d: 'M12 7v5m0 0H5v5m7-5h7v5' }]
	],
	services: [
		['polygon', { points: '12 2 2 7 12 12 22 7 12 2' }],
		['polyline', { points: '2 12 12 17 22 12' }],
		['polyline', { points: '2 17 12 22 22 17' }]
	],
	vpn: [
		['path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }],
		['path', { d: 'M9 12l2 2 4-4' }]
	],
	nas: [
		['rect', { x: '3', y: '4', width: '18', height: '6', rx: '1.5' }],
		['rect', { x: '3', y: '14', width: '18', height: '6', rx: '1.5' }],
		['line', { x1: '7', y1: '7', x2: '7.01', y2: '7' }],
		['line', { x1: '7', y1: '17', x2: '7.01', y2: '17' }]
	],
	statistics: [
		['line', { x1: '18', y1: '20', x2: '18', y2: '10' }],
		['line', { x1: '12', y1: '20', x2: '12', y2: '4' }],
		['line', { x1: '6', y1: '20', x2: '6', y2: '14' }],
		['line', { x1: '2', y1: '20', x2: '22', y2: '20' }]
	],
	modem: [
		['path', { d: 'M5 12.55a11 11 0 0 1 14.08 0' }],
		['path', { d: 'M8.53 16.11a6 6 0 0 1 6.95 0' }],
		['line', { x1: '12', y1: '20', x2: '12.01', y2: '20' }]
	],
	logout: [
		['path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }],
		['polyline', { points: '16 17 21 12 16 7' }],
		['line', { x1: '21', y1: '12', x2: '9', y2: '12' }]
	],
	default: [
		['rect', { x: '4', y: '4', width: '16', height: '16', rx: '2' }],
		['line', { x1: '9', y1: '12', x2: '15', y2: '12' }]
	],
	chevron: [
		['polyline', { points: '6 9 12 15 18 9' }]
	]
};

function createSvgIcon(name, size) {
	const shapes = CATEGORY_ICON_PATHS[name] || CATEGORY_ICON_PATHS.default;
	const svg = document.createElementNS(SVG_NS, 'svg');
	const px = String(size || 18);

	svg.setAttribute('viewBox', '0 0 24 24');
	svg.setAttribute('width', px);
	svg.setAttribute('height', px);
	svg.setAttribute('fill', 'none');
	svg.setAttribute('stroke', 'currentColor');
	svg.setAttribute('stroke-width', '1.8');
	svg.setAttribute('stroke-linecap', 'round');
	svg.setAttribute('stroke-linejoin', 'round');
	svg.setAttribute('aria-hidden', 'true');
	svg.setAttribute('focusable', 'false');

	for (let i = 0; i < shapes.length; i++) {
		const shape = shapes[i];
		const el = document.createElementNS(SVG_NS, shape[0]);
		const attrs = shape[1];
		const keys = Object.keys(attrs);
		for (let j = 0; j < keys.length; j++) {
			el.setAttribute(keys[j], attrs[keys[j]]);
		}
		svg.appendChild(el);
	}

	return svg;
}

function getDispatchPath() {
	if (typeof L !== 'undefined' && L.env) {
		if (Array.isArray(L.env.dispatchpath) && L.env.dispatchpath.length > 0) {
			return L.env.dispatchpath;
		}
		if (Array.isArray(L.env.requestpath) && L.env.requestpath.length > 0) {
			return L.env.requestpath;
		}
	}
	return [];
}

function loadOpenGroups() {
	try {
		const raw = window.sessionStorage.getItem(OPEN_GROUPS_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? new Set(parsed) : null;
	} catch {
		return null;
	}
}

function saveOpenGroups(openSet) {
	try {
		window.sessionStorage.setItem(OPEN_GROUPS_STORAGE_KEY, JSON.stringify(Array.from(openSet)));
	} catch {
		// Ignore sessionStorage failures
	}
}

/** The desktop sidebar is collapsed to icons (see sidebar.js). */
function isRail() {
	return document.body.classList.contains('ob-sidebar-collapsed') &&
		window.matchMedia('(min-width: 960px)').matches;
}

return baseclass.extend({
	__init__() {
		this._openGroups = loadOpenGroups();
		this._filterQuery = '';
		this._indicatorObserver = null;
		this._flyout = null;
		this.wireIndicators();
		this.wireRail();
		ui.menu.load().then((tree) => this.render(tree));
	},

	render(tree) {
		let node = tree;
		let url = '';
		const dispatchpath = getDispatchPath();

		this._lastTree = tree;
		this.renderModeMenu(tree);
		this.initNavFilter();

		const tabContainer = document.querySelector('#tabmenu');
		if (tabContainer) {
			tabContainer.innerHTML = '';
			tabContainer.style.display = 'none';
		}
		this._activeTabTitle = null;

		if (dispatchpath.length >= 3) {
			for (let i = 0; i < 3 && node; i++) {
				node = node.children ? node.children[dispatchpath[i]] : null;
				url = url + (url ? '/' : '') + dispatchpath[i];
			}

			if (node) {
				this.renderTabMenu(node, url, 0);
			}
		}

		this.updateTopBarMeta(tree);
		this.watchDuplicateTitle();
	},

	/*
	 * Pages with tabs show their name three times: breadcrumb leaf, active tab
	 * and the view's own <h2>. Visually hide the h2 when it repeats the active
	 * tab label (kept in the accessibility tree via .ob-title-dup so the
	 * page still has a heading). Pages without tabs are left alone. Views
	 * render asynchronously and may re-render, so keep watching #maincontent.
	 */
	watchDuplicateTitle() {
		const main = document.querySelector('#maincontent') || document.querySelector('#view');
		const tabLabel = this._activeTabTitle;

		if (this._titleObserver) {
			this._titleObserver.disconnect();
			this._titleObserver = null;
		}

		const normalize = (text) => String(text || '').replace(/\s+/g, ' ').trim().toLowerCase();
		const wanted = normalize(tabLabel);

		const check = () => {
			if (!main) return;
			const h2 = main.querySelector('h2');
			main.querySelectorAll('h2.ob-title-dup').forEach((el) => {
				if (el !== h2 || !wanted || normalize(el.textContent) !== wanted) {
					el.classList.remove('ob-title-dup');
				}
			});
			if (!h2 || !wanted) return;
			if (normalize(h2.textContent) === wanted) {
				h2.classList.add('ob-title-dup');
			}
		};

		check();

		if (main && wanted && typeof MutationObserver === 'function') {
			let queued = false;
			this._titleObserver = new MutationObserver(() => {
				if (queued) return;
				queued = true;
				Promise.resolve().then(() => {
					queued = false;
					check();
				});
			});
			this._titleObserver.observe(main, { childList: true, subtree: true, characterData: true });
		}
	},

	renderTabMenu(tree, url, level) {
		const container = document.querySelector('#tabmenu');
		if (!container) return E([]);

		const currentLevel = level || 0;
		const ul = E('ul', { 'class': 'tabs' });
		const children = ui.menu.getChildren(tree);
		const dispatchpath = getDispatchPath();
		let activeNode = null;

		children.forEach((child) => {
			const isActive = (dispatchpath[3 + currentLevel] === child.name);
			const activeClass = isActive ? ' active' : '';
			const className = 'tabmenu-item-' + child.name + activeClass;

			const linkAttrs = { 'href': L.url(url, child.name) };
			if (isActive) {
				linkAttrs['aria-current'] = 'page';
			}

			ul.appendChild(E('li', { 'class': className }, [
				E('a', linkAttrs, [ _(child.title) ])
			]));

			if (isActive) {
				activeNode = child;
				this._activeTabTitle = _(child.title);
			}
		});

		if (ul.children.length === 0) {
			return E([]);
		}

		container.appendChild(ul);
		container.style.display = '';

		if (activeNode) {
			this.renderTabMenu(activeNode, url + '/' + activeNode.name, currentLevel + 1);
		}

		return ul;
	},

	renderMainMenu(tree, url) {
		const nav = document.querySelector('#topmenu');
		if (!nav) return E([]);

		const children = ui.menu.getChildren(tree);
		const dispatchpath = getDispatchPath();
		const activeSection = dispatchpath[1] || '';
		const activeItem = dispatchpath[2] || '';

		this.closeFlyout();
		nav.innerHTML = '';

		if (children.length === 0) {
			nav.style.display = 'none';
			return nav;
		}

		const list = nav.tagName === 'UL' ? nav : E('ul', { 'class': 'ob-nav-list' });
		if (nav.tagName === 'UL') {
			list.classList.add('ob-nav-list');
		}

		// Ensure we have an open-groups set; default to expanding the active section (or first group)
		if (!this._openGroups) {
			this._openGroups = new Set();
			if (activeSection) {
				this._openGroups.add(activeSection);
			} else if (children[0]) {
				this._openGroups.add(children[0].name);
			}
		} else if (activeSection) {
			this._openGroups.add(activeSection);
		}

		children.forEach((child) => {
			const subChildren = ui.menu.getChildren(child);
			const sectionKey = (child.name || '').toLowerCase();
			const isSectionActive = (activeSection === child.name);
			const iconEl = createSvgIcon(CATEGORY_ICON_PATHS[sectionKey] ? sectionKey : 'default', 18);

			if (subChildren.length > 0) {
				const isOpen = isSectionActive || this._openGroups.has(child.name);
				const groupClass = 'ob-nav-group' +
					(isOpen ? ' is-open' : '') +
					(isSectionActive ? ' is-active' : '');

				const subList = E('ul', {
					'class': 'ob-nav-sublist ob-nav-group-items',
					'aria-label': _(child.title)
				});

				subChildren.forEach((sub) => {
					const isItemActive = isSectionActive && (activeItem === sub.name);
					const subHref = L.url(url, child.name, sub.name);
					const linkAttrs = {
						'class': 'ob-nav-link',
						'href': subHref
					};
					if (isItemActive) {
						linkAttrs['aria-current'] = 'page';
					}

					const itemLi = E('li', {
						'class': 'ob-nav-item' + (isItemActive ? ' is-active' : ''),
						'data-nav-path': url + '/' + child.name + '/' + sub.name,
						'data-nav-text': (_(sub.title) + ' ' + _(child.title)).toLowerCase()
					}, [
						E('a', linkAttrs, [
							E('span', { 'class': 'ob-nav-label' }, [ _(sub.title) ])
						])
					]);

					subList.appendChild(itemLi);
				});

				const toggleBtn = E('button', {
					'type': 'button',
					'class': 'ob-nav-group-toggle',
					'aria-expanded': isOpen && !isRail() ? 'true' : 'false',
					'data-rail-label': _(child.title)
				}, [
					E('span', { 'class': 'ob-nav-icon', 'aria-hidden': 'true' }, [ iconEl ]),
					E('span', { 'class': 'ob-nav-label' }, [ _(child.title) ]),
					E('span', { 'class': 'ob-nav-chevron', 'aria-hidden': 'true' }, [ createSvgIcon('chevron', 16) ])
				]);

				const groupLi = E('li', {
					'class': groupClass,
					'data-nav-name': child.name,
					'data-nav-section': sectionKey,
					'data-nav-text': _(child.title).toLowerCase()
				}, [
					toggleBtn,
					subList
				]);

				toggleBtn.addEventListener('click', () => {
					if (isRail()) {
						this.toggleFlyout(groupLi);
						return;
					}
					const nowOpen = groupLi.classList.toggle('is-open');
					toggleBtn.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
					if (nowOpen) {
						this._openGroups.add(child.name);
					} else {
						this._openGroups.delete(child.name);
					}
					saveOpenGroups(this._openGroups);
				});

				list.appendChild(groupLi);
			} else {
				const leafHref = L.url(url, child.name);
				const leafAttrs = {
					'class': 'ob-nav-link ob-nav-leaf-link',
					'data-rail-label': _(child.title),
					'href': leafHref
				};
				if (isSectionActive) {
					leafAttrs['aria-current'] = 'page';
				}

				const leafLi = E('li', {
					'class': 'ob-nav-group ob-nav-leaf' + (isSectionActive ? ' is-active' : ''),
					'data-nav-section': sectionKey,
					'data-nav-path': url + '/' + child.name,
					'data-nav-text': _(child.title).toLowerCase()
				}, [
					E('a', leafAttrs, [
						E('span', { 'class': 'ob-nav-icon', 'aria-hidden': 'true' }, [ iconEl ]),
						E('span', { 'class': 'ob-nav-label' }, [ _(child.title) ])
					])
				]);

				list.appendChild(leafLi);
			}
		});

		if (nav.tagName !== 'UL') {
			nav.appendChild(list);
			nav.appendChild(E('div', {
				'class': 'ob-nav-empty is-hidden',
				'hidden': ''
			}, [ _('No matching menu items') ]));
		}

		nav.style.display = '';

		if (this._filterQuery) {
			this.applyNavFilter(this._filterQuery);
		}

		return nav;
	},

	renderModeMenu(tree) {
		const ul = document.querySelector('#modemenu');
		const children = ui.menu.getChildren(tree);
		const reqPath = (typeof L !== 'undefined' && L.env && Array.isArray(L.env.requestpath))
			? L.env.requestpath
			: [];

		if (ul) {
			ul.innerHTML = '';
		}

		children.forEach((child, index) => {
			const isActive = reqPath.length
				? (child.name === reqPath[0])
				: (index === 0);

			if (ul) {
				ul.appendChild(E('li', { 'class': isActive ? 'active' : '' }, [
					E('a', { 'href': L.url(child.name) }, [ _(child.title) ])
				]));
			}

			if (isActive) {
				this.renderMainMenu(child, child.name);
			}
		});

		if (ul) {
			ul.style.display = ul.children.length > 1 ? '' : 'none';
		}
	},

	/* Collapsed sidebar: a section opens beside its icon, one at a time */
	wireRail() {
		document.addEventListener('ob-sidebar-change', () => {
			this.closeFlyout();
			document.querySelectorAll('#topmenu .ob-nav-group:not(.ob-nav-leaf)').forEach((group) => {
				group.querySelector('.ob-nav-group-toggle')
					.setAttribute('aria-expanded', !isRail() && group.classList.contains('is-open') ? 'true' : 'false');
			});
		});

		document.addEventListener('click', (event) => {
			if (this._flyout && !this._flyout.contains(event.target)) this.closeFlyout();
		});

		document.addEventListener('focusin', (event) => {
			if (this._flyout && !this._flyout.contains(event.target)) this.closeFlyout();
		});

		document.addEventListener('keydown', (event) => {
			if (event.key === 'Escape' && this._flyout) {
				const toggle = this._flyout.querySelector('.ob-nav-group-toggle');
				this.closeFlyout();
				toggle.focus();
			}
		});

		window.addEventListener('resize', () => this.closeFlyout());
	},

	closeFlyout() {
		if (!this._flyout) return;
		this._flyout.classList.remove('is-flyout');
		this._flyout.querySelector('.ob-nav-group-toggle').setAttribute('aria-expanded', 'false');
		this._flyout.querySelector('.ob-nav-sublist').style.top = '';
		this._flyout = null;
	},

	toggleFlyout(group) {
		const wasOpen = (this._flyout === group);
		this.closeFlyout();
		if (wasOpen) return;

		const toggle = group.querySelector('.ob-nav-group-toggle');
		const list = group.querySelector('.ob-nav-sublist');

		group.classList.add('is-flyout');
		toggle.setAttribute('aria-expanded', 'true');
		this._flyout = group;

		// Line up with the icon, but stay on screen
		const lowest = window.innerHeight - list.offsetHeight - 8;
		list.style.top = Math.max(56, Math.min(toggle.getBoundingClientRect().top - 4, lowest)) + 'px';
	},

	initNavFilter() {
		const input = document.querySelector('#ob-nav-filter');
		if (!input) return;

		if (!input.dataset.obFilterBound) {
			input.dataset.obFilterBound = 'true';

			input.addEventListener('input', () => {
				this._filterQuery = (input.value || '').trim().toLowerCase();
				this.applyNavFilter(this._filterQuery);
			});

			input.addEventListener('keydown', (event) => {
				if (event.key === 'Escape') {
					if (input.value) {
						input.value = '';
						this._filterQuery = '';
						this.applyNavFilter('');
						event.stopPropagation();
					}
				} else if (event.key === 'Enter') {
					const firstVisible = document.querySelector(
						'#topmenu .ob-nav-item:not(.is-hidden) > a.ob-nav-link, #topmenu .ob-nav-leaf:not(.is-hidden) > a.ob-nav-link'
					);
					if (firstVisible) {
						event.preventDefault();
						firstVisible.click();
					}
				}
			});
		}

		if (input.value && input.value.trim().toLowerCase() !== this._filterQuery) {
			this._filterQuery = input.value.trim().toLowerCase();
		}
		if (this._filterQuery) {
			this.applyNavFilter(this._filterQuery);
		}
	},

	applyNavFilter(query) {
		const nav = document.querySelector('#topmenu');
		if (!nav) return;

		const q = (query || '').trim().toLowerCase();
		const groups = nav.querySelectorAll('.ob-nav-group');
		let visibleCount = 0;

		groups.forEach((group) => {
			if (group.classList.contains('ob-nav-leaf')) {
				const text = group.getAttribute('data-nav-text') || '';
				const matched = !q || text.indexOf(q) !== -1;
				group.hidden = !matched;
				group.classList.toggle('is-hidden', !matched);
				if (matched) visibleCount++;
				return;
			}

			const groupText = group.getAttribute('data-nav-text') || '';
			const groupMatched = Boolean(q && groupText.indexOf(q) !== -1);
			const items = group.querySelectorAll('.ob-nav-item');
			let matchedChildren = 0;

			items.forEach((item) => {
				const itemText = item.getAttribute('data-nav-text') || '';
				const matched = !q || groupMatched || itemText.indexOf(q) !== -1;
				item.hidden = !matched;
				item.classList.toggle('is-hidden', !matched);
				if (matched) matchedChildren++;
			});

			const showGroup = !q || matchedChildren > 0;
			group.hidden = !showGroup;
			group.classList.toggle('is-hidden', !showGroup);

			const toggleBtn = group.querySelector('.ob-nav-group-toggle');
			if (q) {
				if (showGroup) {
					group.classList.add('is-open');
					if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
				}
			} else {
				const shouldBeOpen = this._openGroups && this._openGroups.has(group.getAttribute('data-nav-name'));
				group.classList.toggle('is-open', Boolean(shouldBeOpen));
				if (toggleBtn) toggleBtn.setAttribute('aria-expanded', shouldBeOpen && !isRail() ? 'true' : 'false');
			}

			if (showGroup) visibleCount += Math.max(1, matchedChildren);
		});

		const emptyEl = nav.querySelector('.ob-nav-empty');
		if (emptyEl) {
			const isEmpty = Boolean(q && visibleCount === 0);
			emptyEl.hidden = !isEmpty;
			emptyEl.classList.toggle('is-hidden', !isEmpty);
		}
	},

	updateTopBarMeta(tree) {
		const dispatchpath = getDispatchPath();
		const titles = [];
		let node = tree;

		for (let i = 0; i < dispatchpath.length && node; i++) {
			const segment = dispatchpath[i];
			node = node.children ? node.children[segment] : null;
			if (node && i >= 1 && node.title) {
				titles.push(_(node.title));
			}
		}

		let pageName = titles.join(' / ');
		if (!pageName) {
			const h2 = document.querySelector('#maincontent h2');
			pageName = h2 ? h2.textContent.trim() : (document.title || 'LuCI');
		}

		if (window.OpenBridgeLuCI && typeof window.OpenBridgeLuCI.updatePageMeta === 'function') {
			window.OpenBridgeLuCI.updatePageMeta({ pageName, pageTitles: titles });
		} else {
			const topBar = document.getElementById('ob-topbar');
			if (topBar) {
				topBar.pageName = pageName;
				topBar.setAttribute('pagename', pageName);
			}
		}
	},

	wireIndicators() {
		const indicators = document.getElementById('indicators');
		if (!indicators || this._indicatorObserver) return;

		const syncIndicatorState = () => {
			const hasItems = indicators.children.length > 0;
			indicators.classList.toggle('has-indicators', hasItems);
		};

		syncIndicatorState();

		if (typeof MutationObserver === 'function') {
			this._indicatorObserver = new MutationObserver(syncIndicatorState);
			this._indicatorObserver.observe(indicators, { childList: true });
		}
	}
});
