const chapters = new Map(bookCatalog.map((chapter) => [chapter.id, chapter]));
chapters.get('2').notes = chapter2.map((note, index) => ({ ...note, number: `2.${index + 1}` }));
const defaultTopic = catalogTopics[0].id;
const assignedChapters = new Set(catalogTopics.flatMap((topic) => topic.chapterIds ?? []));
const topics = new Map(catalogTopics.map((topic) => [topic.id, {
  ...topic,
  href: `#capitulos/${topic.id}`,
  chapters: topic.chapterIds?.map((id) => chapters.get(id)).filter(Boolean)
    ?? [...chapters.values()].filter((chapter) => !assignedChapters.has(chapter.id))
}]));
const notes = new Map([...chapters.values()].flatMap((chapter) => chapter.notes.map((note, index) => [note.id, {
  ...note, chapter: chapter.id, next: chapter.notes[index + 1]
}])));

const home = document.querySelector('#home');
const catalog = document.querySelector('#catalog');
const reader = document.querySelector('#reader');
const roadmap = document.querySelector('#roteiro');
const panels = document.querySelector('#panels');
new ResizeObserver(() => updatePanelResizeLimits(panels)).observe(panels);
const trail = document.querySelector('#trail-list');
const topicList = document.querySelector('#catalog-topic-list');
const catalogContent = document.querySelector('#catalog-content');
const status = document.querySelector('#load-status');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pendingChapters = new Map();
let openNotes = [];
let currentChapter = '2';
let indexChapter;
let revision = 0;
let markedTopic;
let catalogScrollFrame;

function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function chapterLabel(id) {
  return id === 'A' ? 'Apêndice A' : `Capítulo ${id.padStart(2, '0')}`;
}

function chapterUrl(id, showRoadmap = false) {
  if (id === '2' && showRoadmap) return '#roteiro';
  return `#capitulos/${id}${showRoadmap ? '/roteiro' : ''}`;
}

function noteUrl(ids, selected, anchor) {
  return `#notas/${ids.join('/')}${anchor ? `~${selected}~${encodeURIComponent(anchor)}` : ''}`;
}

function readRoute(hash) {
  const [route, first, second] = hash.split('~');
  const ids = route.startsWith('#notas/')
    ? [...new Set(route.slice(7).split('/').filter((id) => notes.has(id)))] : [];
  let anchor = second || first;
  if (anchor) {
    try { anchor = decodeURIComponent(anchor); } catch { anchor = undefined; }
  }
  const chapter = route.match(/^#capitulos\/([^/]+)(?:\/roteiro)?$/)?.[1];
  return { ids, selected: second && ids.includes(first) ? first : ids.at(-1), anchor,
    chapter: chapters.has(chapter) ? chapter : '2',
    catalog: !ids.length && !chapters.has(chapter) && route !== '#roteiro',
    topic: topics.has(chapter) ? chapter : null,
    roadmap: route === '#roteiro' || route.endsWith('/roteiro') };
}

function loadChapter(id) {
  if (id === '2' || bookText.has(id)) return Promise.resolve();
  if (pendingChapters.has(id)) return pendingChapters.get(id);
  const request = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `content/imported/chapter-${id}.js`;
    script.onload = () => bookText.has(id) ? resolve() : reject(new Error(`Capítulo ${id} incompleto`));
    script.onerror = () => reject(new Error(`Falha ao abrir o capítulo ${id}`));
    document.head.append(script);
  }).finally(() => pendingChapters.delete(id));
  pendingChapters.set(id, request);
  return request;
}

function sectionLinks(id, descriptions) {
  return chapters.get(id).notes.map((note) => `
    <li><a href="${noteUrl([note.id])}" data-note="${note.id}">
      <span class="section-number">${note.number}</span>
      <span class="section-text"><strong>${escapeHtml(note.title)}</strong>${descriptions && note.description ? `<small>${escapeHtml(note.description)}</small>` : ''}</span>
      <span class="section-arrow" aria-hidden="true">↗</span>
    </a></li>`).join('');
}

topicList.innerHTML = [...topics.values()].map((topic) => `
  <li><a href="${escapeHtml(topic.href)}" data-go data-topic="${escapeHtml(topic.id)}">
    <span>${escapeHtml(topic.title)}</span><span class="topic-count" aria-hidden="true">${topic.chapters.length}</span>
  </a></li>`).join('');
catalogContent.innerHTML = [...topics.values()].map((topic) => {
  const id = escapeHtml(topic.id);
  const chapters = topic.chapters.map((chapter) => `
    <li><a href="${chapterUrl(chapter.id)}" data-go>
      <span class="section-number">${chapter.id.padStart(chapter.id === 'A' ? 1 : 2, '0')}</span>
      <span class="section-text"><strong>${escapeHtml(chapter.title)}</strong>${chapter.description ? `<small>${escapeHtml(chapter.description)}</small>` : ''}</span>
      <span class="section-arrow" aria-hidden="true">→</span>
    </a></li>`).join('');
  return `
    <section class="catalog-topic" id="${escapeHtml(topic.href.slice(1))}" data-topic-section="${id}" aria-labelledby="topic-title-${id}">
      <h2 id="topic-title-${id}" tabindex="-1">${escapeHtml(topic.title)}</h2>
      ${chapters ? `<nav class="catalog-chapters" aria-labelledby="topic-title-${id}"><ol class="roadmap-list">${chapters}</ol></nav>`
    : '<p class="catalog-empty">Ainda não há capítulos neste tema.</p>'}
    </section>`;
}).join('');
const catalogSections = [...catalogContent.querySelectorAll('[data-topic-section]')];
const catalogLinks = new Map([...topicList.querySelectorAll('[data-topic]')].map((link) => [link.dataset.topic, link]));

function markCatalogTopic() {
  if (catalog.hidden) return;
  const limit = parseFloat(getComputedStyle(catalogSections[0]).scrollMarginTop) + 2;
  let current = catalogSections[0];
  for (const section of catalogSections) {
    if (section.getBoundingClientRect().top > limit) break;
    current = section;
  }
  const id = current.dataset.topicSection;
  if (id === markedTopic) return;
  catalogLinks.get(markedTopic)?.removeAttribute('aria-current');
  markedTopic = id;
  const link = catalogLinks.get(id);
  link.setAttribute('aria-current', 'location');

  const item = link.getBoundingClientRect();
  const bounds = topicList.getBoundingClientRect();
  const left = item.right > bounds.right ? item.right - bounds.right : Math.min(0, item.left - bounds.left);
  const top = item.bottom > bounds.bottom ? item.bottom - bounds.bottom : Math.min(0, item.top - bounds.top);
  if (left || top) topicList.scrollBy({ left, top, behavior: 'instant' });
}

function queueCatalogMarker() {
  if (catalogScrollFrame || catalog.hidden) return;
  catalogScrollFrame = requestAnimationFrame(() => {
    catalogScrollFrame = undefined;
    markCatalogTopic();
  });
}

function updateRoadmapLinks(id) {
  currentChapter = id;
  for (const link of document.querySelectorAll('[data-roadmap]')) link.href = chapterUrl(id, true);
}

function renderChapterMap(chapter) {
  const root = home.querySelector('.map-root');
  root.querySelector('span').textContent = chapter.id === 'A' ? 'Apêndice' : 'Capítulo';
  root.querySelector('strong').textContent = chapter.id.padStart(chapter.id === 'A' ? 1 : 2, '0');

  const remaining = new Map(chapter.notes.map((note) => [note.id, note]));
  const branches = Object.entries(chapterTopics[chapter.id] ?? {}).map(([topic, entries]) => {
    const links = entries.flatMap((entry) => {
      const [id, label] = Array.isArray(entry) ? entry : [entry];
      const note = remaining.get(id);
      if (!note) return [];
      remaining.delete(id);
      return [{ note, label: label ?? note.title }];
    });
    return { topic, links };
  });
  if (remaining.size) {
    branches.push({ topic: 'Seções do capítulo', links: [...remaining.values()].map((note) => ({ note, label: note.title })) });
  }

  document.querySelector('#map-branches').innerHTML = branches.filter(({ links }) => links.length).map(({ topic, links }) => `
    <li class="map-branch">
      <h3>${escapeHtml(topic)}</h3>
      <ul class="map-notes">${links.map(({ note, label }) => `
        <li><a href="${noteUrl([note.id])}" data-note="${note.id}" title="${note.number} · ${escapeHtml(note.title)}">${escapeHtml(label)}</a></li>`).join('')}
      </ul>
    </li>`).join('');
}

function renderChapter(id) {
  const chapter = chapters.get(id);
  const featured = id === '2';
  const intro = document.querySelector('#chapter-intro');
  document.querySelector('#chapter-label').textContent = chapterLabel(id);
  document.querySelector('#chapter-title').innerHTML = featured ? 'Teoria básica<br><em>dos conjuntos</em>' : escapeHtml(chapter.title);
  home.querySelector('.hero-summary').textContent = chapter.description;
  const first = home.querySelector('.primary-action');
  first.dataset.note = chapter.notes[0].id;
  first.href = noteUrl([first.dataset.note]);
  intro.hidden = !chapter.introHtml;
  intro.innerHTML = chapter.introHtml;
  document.querySelector('#roadmap-title').innerHTML = featured ? 'Do axioma<br> à construção' : 'Seções do capítulo';
  document.querySelector('#roadmap-list').innerHTML = sectionLinks(id, true);
  renderChapterMap(chapter);
  updateRoadmapLinks(id);
  document.title = `${chapter.title} · Teoria dos Conjuntos`;
}

function renderReaderIndex(id) {
  if (indexChapter === id) return;
  indexChapter = id;
  reader.querySelector('.reader-index .eyebrow').innerHTML = `<span></span> ${chapterLabel(id)}`;
  document.querySelector('#reader-title').innerHTML = id === '2'
    ? 'Teoria básica<br><em>dos conjuntos</em>' : escapeHtml(chapters.get(id).title);
  document.querySelector('#reader-list').innerHTML = sectionLinks(id, false);
}

function createPanel(id) {
  const note = notes.get(id);
  const next = note.next;
  const panel = document.createElement('article');
  panel.id = `note-${id}`;
  panel.className = 'note-panel';
  panel.dataset.panel = id;
  panel.setAttribute('aria-labelledby', `title-${id}`);
  panel.innerHTML = `
    <header class="panel-header">
      <span class="eyebrow">Seção ${note.number}</span>
      <button class="close-note" type="button" data-close="${id}" aria-label="Fechar ${escapeHtml(note.title)}">×</button>
    </header>
    <div class="panel-scroll">
      <div class="panel-content">
        <h2 id="title-${id}" tabindex="-1">${escapeHtml(note.title)}</h2>
        ${note.description ? `<p class="note-description">${escapeHtml(note.description)}</p>` : ''}
        <div class="note-body">${note.body ?? bookText.get(note.chapter)[id]}</div>
        <footer class="panel-footer">
          ${next ? `<a href="${noteUrl([next.id])}" data-note="${next.id}"><span><small>Próxima seção · ${next.number}</small>${escapeHtml(next.title)}</span><span aria-hidden="true">→</span></a>`
    : `<a href="${chapterUrl(note.chapter, true)}" data-go><span>Voltar ao roteiro</span><span aria-hidden="true">←</span></a>`}
        </footer>
      </div>
    </div>
    <div class="panel-resize" role="separator" aria-label="Largura do painel ${escapeHtml(note.title)}"
      aria-orientation="vertical" aria-controls="${panel.id}" tabindex="0" title="Arraste para ajustar a largura" hidden></div>`;

  for (const anchor of panel.querySelectorAll('.note-body a[href^="#"]')) {
    const href = anchor.getAttribute('href');
    if (href.startsWith('#notas/')) {
      const target = readRoute(href);
      if (target.selected) anchor.dataset.note = target.selected;
      if (target.anchor) anchor.dataset.anchor = target.anchor;
    } else if (href.startsWith('#capitulos') || href === '#roteiro') {
      anchor.dataset.go = '';
    } else {
      anchor.dataset.note = id;
      anchor.dataset.anchor = href.slice(1);
      anchor.href = noteUrl([id], id, anchor.dataset.anchor);
    }
  }
  enablePanelResize(panel, panels);
  return panel;
}

function activateNote(id, { focus = false, smooth = false, anchor } = {}) {
  const panel = Array.from(panels.children).find((element) => element.dataset.panel === id);
  if (!panel) return;
  const note = notes.get(id);
  renderReaderIndex(note.chapter);
  updateRoadmapLinks(note.chapter);

  for (const link of document.querySelectorAll('#reader-list a')) {
    if (link.dataset.note === id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  for (const button of trail.querySelectorAll('[data-reveal]')) {
    if (button.dataset.reveal === id) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }

  const behavior = smooth && !motion.matches ? 'smooth' : 'instant';
  const left = panels.scrollLeft + panel.getBoundingClientRect().left - panels.getBoundingClientRect().left;
  const right = left + panel.offsetWidth;
  if (openNotes.at(-1) === id || left < panels.scrollLeft || right > panels.scrollLeft + panels.clientWidth) {
    panels.scrollTo({ left, behavior });
  }
  const current = trail.querySelector('[aria-current]');
  if (current) {
    const active = current.closest('li').getBoundingClientRect();
    const viewport = trail.getBoundingClientRect();
    const offset = active.right > viewport.right ? active.right - viewport.right : Math.min(0, active.left - viewport.left);
    if (offset) current.closest('ol').scrollBy({ left: offset, behavior });
  }

  const target = anchor && panel.querySelector(`#${CSS.escape(anchor)}`);
  if (target) {
    const scroll = panel.querySelector('.panel-scroll');
    const top = scroll.scrollTop + target.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
    scroll.scrollTo({ top: Math.max(0, top - 15), behavior });
    if (focus) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  } else if (focus) {
    panel.querySelector('h2').focus({ preventScroll: true });
  }
  document.title = `${note.title} · Teoria dos Conjuntos`;
}

async function showRoute({ focus = false, smooth = false, selected } = {}) {
  const requested = ++revision;
  const route = readRoute(location.hash);
  const reading = route.ids.length > 0;
  const chapterIds = [...new Set(route.ids.map((id) => notes.get(id).chapter))];
  const missing = chapterIds.filter((id) => id !== '2' && !bookText.has(id));
  if (missing.length) {
    status.textContent = 'Carregando notas…';
    status.hidden = false;
    try {
      await Promise.all(missing.map(loadChapter));
    } catch (error) {
      if (requested === revision) status.textContent = error.message;
      return;
    }
    if (requested !== revision) return;
  }
  status.hidden = true;
  openNotes = route.ids;
  home.hidden = reading || route.catalog;
  catalog.hidden = !route.catalog;
  reader.hidden = !reading;

  for (const panel of Array.from(panels.children)) {
    if (!openNotes.includes(panel.dataset.panel)) panel.remove();
  }

  if (!reading) {
    trail.replaceChildren();
    if (route.catalog) {
      const id = route.topic ?? defaultTopic;
      const section = catalogSections.find((entry) => entry.dataset.topicSection === id);
      const behavior = smooth && !motion.matches ? 'smooth' : 'instant';
      if (route.topic) section.scrollIntoView({ behavior });
      else window.scrollTo({ top: 0, behavior });
      if (focus) section.querySelector('h2').focus({ preventScroll: true });
      document.title = id === defaultTopic ? topics.get(id).title : `${topics.get(id).title} · Teoria dos Conjuntos`;
      queueCatalogMarker();
    } else {
      renderChapter(route.chapter);
      if (route.roadmap) {
        roadmap.scrollIntoView({ behavior: smooth && !motion.matches ? 'smooth' : 'instant' });
        if (focus) roadmap.focus({ preventScroll: true });
      } else if (focus) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.querySelector('#chapter-title').focus({ preventScroll: true });
      }
    }
    return;
  }

  openNotes.forEach((id, index) => {
    const existing = Array.from(panels.children).find((panel) => panel.dataset.panel === id);
    const anchor = panels.children[index] || null;
    if (!existing || existing !== anchor) panels.insertBefore(existing || createPanel(id), anchor);
  });
  updatePanelResizeLimits(panels);
  trail.innerHTML = openNotes.map((id) => {
    const note = notes.get(id);
    const title = escapeHtml(note.title);
    return `<li>
      <button type="button" data-reveal="${id}"><span class="section-number">${note.number}</span> ${title}</button>
      <button class="close-tab" type="button" data-close="${id}" aria-label="Fechar aba ${title}">×</button>
    </li>`;
  }).join('');
  activateNote(selected || route.selected, { focus, smooth, anchor: route.anchor });
}

function navigate(hash, selected) {
  const target = hash === '#' ? '' : hash;
  if (location.hash !== target) history.pushState(null, '', target || location.pathname + location.search);
  showRoute({ focus: true, smooth: true, selected });
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const control = event.target.closest('[data-note], [data-close], [data-reveal], [data-roadmap], [data-home], [data-go]');
  if (!control) return;
  event.preventDefault();

  if (control.hasAttribute('data-home')) {
    navigate('#');
  } else if (control.hasAttribute('data-roadmap') || control.hasAttribute('data-go')) {
    navigate(control.hash || '#');
  } else if (control.dataset.close) {
    const index = openNotes.indexOf(control.dataset.close);
    const remaining = openNotes.filter((id) => id !== control.dataset.close);
    const active = trail.querySelector('[aria-current]')?.dataset.reveal;
    const selected = remaining.includes(active) ? active : remaining[index] || remaining.at(-1);
    navigate(remaining.length ? noteUrl(remaining) : chapterUrl(currentChapter, true), selected);
  } else if (control.dataset.reveal) {
    activateNote(control.dataset.reveal, { focus: true, smooth: true });
  } else {
    const id = control.dataset.note;
    const anchor = control.dataset.anchor;
    const origin = control.closest('[data-panel]')?.dataset.panel;
    if (openNotes.includes(id)) {
      if (anchor) navigate(noteUrl(openNotes, id, anchor));
      else activateNote(id, { focus: true, smooth: true });
      return;
    }
    const branch = origin ? openNotes.slice(0, openNotes.indexOf(origin) + 1) : openNotes;
    navigate(noteUrl([...branch, id], id, anchor));
  }
});

window.addEventListener('scroll', queueCatalogMarker, { passive: true });
window.addEventListener('resize', queueCatalogMarker);
window.addEventListener('hashchange', () => showRoute({ focus: true }));
showRoute();
