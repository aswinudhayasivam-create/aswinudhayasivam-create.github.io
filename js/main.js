/* Draws the page from data.js. There is no framework and no build step. */
(function () {
  'use strict';
  const P = window.PROFILE || {};
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const web = (u) => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (err) { return ''; } };

  /* Name, place, lede */
  if (P.name) { $('name').textContent = P.name; document.title = P.name; $('footName').textContent = P.name; }
  if (P.place) { $('place').textContent = P.place; $('footPlace').textContent = P.place; }
  if (P.lede) $('lede').textContent = P.lede;
  const av = $('avail');
  if (av) { if (P.available) av.textContent = P.available; else av.remove(); }
  if (P.photo) {
    const img = el('img', 'portrait');
    img.alt = P.name || '';
    img.onload = () => img.classList.add('ready');
    img.src = P.photo;
    $('lede').before(img);
  }

  /* Links */
  const gh = P.github ? 'https://github.com/' + encodeURIComponent(P.github) : '';
  for (const id of ['githubTop', 'githubBottom']) if (gh) $(id).href = gh;
  if (P.resume) { for (const id of ['resumeTop', 'resumeBottom']) { const a = $(id); if (a) { a.href = P.resume; a.setAttribute('download', ''); } } }
  const li = web(P.linkedin || '');
  for (const id of ['linkedinTop', 'linkedinBottom']) { if (li) $(id).href = li; else $(id).remove(); }

  /* Email */
  if (P.email) {
    $('mail').textContent = P.email;
    $('mail').href = 'mailto:' + P.email;
  }

  /* Selected work */
  const work = Array.isArray(P.work) ? P.work : [];
  if (work.length) {
    work.forEach((p, i) => {
      const li2 = el('li', 'project');
      li2.append(el('span', 'num', String(i + 1).padStart(2, '0')));

      const body = el('div');
      const h = el('h3');
      const first = (p.links || []).find((l) => l.label === 'Live') || (p.links || [])[0];
      if (first && web(first.href)) { const a = el('a', null, p.title); a.href = web(first.href); h.append(a); }
      else h.textContent = p.title;
      body.append(h);
      if (p.text) body.append(el('p', null, p.text));
      if (p.tech) body.append(el('p', 'tech', p.tech));
      if (p.built) body.append(el('p', 'built', p.built));
      if (p.shot) {
        const img = el('img', 'shot');
        img.src = p.shot;
        img.alt = p.title ? p.title + ', screenshot' : 'Screenshot';
        img.width = 960;
        img.height = 600;
        img.decoding = 'async';
        body.append(img);
      }
      li2.append(body);

      const links = el('div', 'links');
      for (const l of (p.links || [])) {
        const url = web(l.href);
        if (!url) continue;
        const a = el('a', 'mini' + (l.label === 'Live' ? ' solid' : ''), l.label);
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
        links.append(a);
      }
      li2.append(links);
      $('workList').append(li2);
    });
  } else {
    document.getElementById('work').hidden = true;
  }

  /* The line under the projects */
  if (P.more && P.more.text) {
    const a = $('also');
    a.append(document.createTextNode(P.more.text + ' '));
    const url = web(P.more.href || '');
    if (url) { const link = el('a', null, P.more.linkText || 'All repositories'); link.href = url; link.target = '_blank'; link.rel = 'noopener'; a.append(link); }
  } else { $('also').remove(); }

  /* Record */
  const record = Array.isArray(P.record) ? P.record : [];
  if (record.length) {
    for (const r of record) {
      const card = el('article', 'glass card award');
      if (r.when) card.append(el('span', 'when', r.when));
      if (r.title) card.append(el('h3', null, r.title));
      if (r.where) card.append(el('p', null, r.where));
      $('recordList').append(card);
    }
  } else { document.getElementById('record').hidden = true; }
  if (P.recordNote) $('recordNote').textContent = P.recordNote; else $('recordNote').remove();
  if (P.certificates) $('certificates').textContent = P.certificates; else $('certificates').remove();

  /* Education and skills */
  function fillList(id, rows) {
    const dl = $(id);
    if (!Array.isArray(rows) || !rows.length) return;
    for (const r of rows) {
      const row = el('div');
      row.append(el('dt', null, r.k), el('dd', null, r.v));
      dl.append(row);
    }
  }
  fillList('education', P.education);
  fillList('skills', P.skills);
  if (P.skillsNote) { $('skillsNote').textContent = P.skillsNote; } else { $('skillsNote').remove(); }

  /* Copy the email address */
  const copy = $('copyMail');
  if (copy && P.email) {
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(P.email); $('copied').textContent = 'Copied'; }
      catch (err) { getSelection().selectAllChildren($('mail')); $('copied').textContent = 'Selected. Now copy it.'; }
      setTimeout(() => { $('copied').textContent = ''; }, 3000);
    });
  } else if (copy) { copy.remove(); }

  /* Glass panels lean towards the pointer. Touch screens skip this. */
  if (matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const cards = document.querySelectorAll('.card');
    document.addEventListener('pointermove', (e) => {
      const over = e.target.closest && e.target.closest('.card');
      cards.forEach((c) => {
        if (c !== over) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); return; }
        const b = c.getBoundingClientRect(), k = Math.min(1, 420 / b.width);
        c.style.setProperty('--ry', (((e.clientX - b.left) / b.width - .5) * 5 * k).toFixed(2) + 'deg');
        c.style.setProperty('--rx', ((.5 - (e.clientY - b.top) / b.height) * 4 * k).toFixed(2) + 'deg');
      });
    }, { passive: true });
  }
})();
