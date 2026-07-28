async function loadDigests() {
  const list = document.getElementById('dispatch-list');
  const todayEl = document.getElementById('today-date');
  const countEl = document.getElementById('edition-count');

  todayEl.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  let digests = [];
  try {
    const res = await fetch('digests.json', { cache: 'no-store' });
    digests = await res.json();
  } catch (err) {
    list.innerHTML = '<div class="empty-state">Could not load today\'s dispatches. Check digests.json.</div>';
    return;
  }

  if (!digests.length) {
    list.innerHTML = '<div class="empty-state">No dispatches filed yet. The first edition will appear here.</div>';
    return;
  }

  // Newest first
  digests.sort((a, b) => new Date(b.date) - new Date(a.date));

  countEl.textContent = digests.length + (digests.length === 1 ? ' edition on file' : ' editions on file');

  list.innerHTML = digests.map((d, i) => renderDispatch(d, i)).join('');

  list.querySelectorAll('.dispatch-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = document.getElementById(btn.dataset.target);
      const isOpen = body.classList.toggle('open');
      btn.textContent = isOpen ? 'Collapse dispatch' : 'Read full dispatch';
    });
  });
}

function renderDispatch(d, i) {
  const dateStr = new Date(d.date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
  const tags = (d.tags || []).map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('');
  const bodyParas = (d.body || [])
    .map(p => `<p>${escapeHTML(p)}</p>`)
    .join('');
  const bodyId = `body-${i}`;

  const readMore = d.url
    ? `<a class="dispatch-toggle" href="${escapeHTML(d.url)}">Read full dispatch →</a>`
    : `<button class="dispatch-toggle" data-target="${bodyId}">Read full dispatch</button>`;

  return `
    <article class="dispatch">
      <div class="dispatch-meta">
        <span class="edition">Edition No. ${escapeHTML(String(d.edition ?? (i + 1)))}</span>
        <span>${dateStr}</span>
        ${d.filedAt ? `<span>Filed ${escapeHTML(d.filedAt)}</span>` : ''}
      </div>
      <h2>${escapeHTML(d.title)}</h2>
      ${tags ? `<div class="dispatch-tags">${tags}</div>` : ''}
      <p class="dispatch-lede">${escapeHTML(d.summary)}</p>
      ${d.url ? '' : `<div class="dispatch-body" id="${bodyId}">${bodyParas}</div>`}
      ${readMore}
    </article>
  `;
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

loadDigests();
