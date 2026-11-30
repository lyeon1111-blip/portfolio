// Tabs for the nine works, and the experience details. Without this script every work stays visible on one page.
(() => {
  const d = document, b = d.body;
  d.documentElement.classList.add('js');
  const works = [...d.querySelectorAll('.proj')];
  const tabs = [...d.querySelectorAll('.tabs a')];
  const prev = d.querySelector('.pager .prev'), next = d.querySelector('.pager .next');
  const baseTitle = d.title;
  const name = (p) => p.dataset.title;

  function route() {
    const h = location.hash;
    const m = h.match(/^#\/work\/(\w+)/);
    d.querySelectorAll('video').forEach((v) => v.pause());
    if (m && d.getElementById(m[1]) && d.getElementById(m[1]).classList.contains('proj')) {
      const id = m[1];
      b.classList.add('is-work'); b.classList.remove('is-home');
      works.forEach((p) => { p.hidden = p.id !== id; });
      tabs.forEach((a) => { if (a.dataset.k === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      const cur = tabs.find((a) => a.dataset.k === id);
      if (cur) cur.parentElement.scrollLeft = cur.offsetLeft - cur.parentElement.clientWidth / 2 + cur.clientWidth / 2;
      const i = works.findIndex((p) => p.id === id);
      const pv = works[i - 1], nx = works[i + 1];
      prev.hidden = !pv; next.hidden = !nx;
      if (pv) { prev.href = '#/work/' + pv.id; prev.innerHTML = '<span>이전 작업</span>' + name(pv); }
      if (nx) { next.href = '#/work/' + nx.id; next.innerHTML = '<span>다음 작업</span>' + name(nx); }
      d.title = name(works[i]) + ' | 이연 포트폴리오';
      window.scrollTo(0, 0);
    } else {
      b.classList.add('is-home'); b.classList.remove('is-work');
      d.title = baseTitle;
      const t = h.length > 1 && !h.startsWith('#/') ? d.getElementById(h.slice(1)) : null;
      if (t) t.scrollIntoView(); else if (h === '#/' ) window.scrollTo(0, 0);
    }
  }
  addEventListener('hashchange', route);
  route();

  // experience rows: hover shows the summary (CSS), click opens the detail
  const dlg = d.getElementById('exd');
  const inner = dlg.querySelector('.exin');
  d.querySelectorAll('[data-cert]').forEach((btn) => {
    btn.addEventListener('click', () => {
      inner.innerHTML = '<img class="certbig" alt="">' + '<div class="gos"><button class="go ghost" type="button" data-close>닫기</button></div>';
      const img = inner.querySelector('img'); img.src = btn.dataset.cert; img.alt = btn.dataset.alt || '';
      dlg.removeAttribute('aria-labelledby'); dlg.setAttribute('aria-label', btn.dataset.alt || '상장');
      dlg.showModal();
    });
  });
  d.querySelectorAll('.x.has .xr:not([data-cert])').forEach((btn) => {
    btn.addEventListener('click', () => {
      dlg.setAttribute('aria-labelledby', 'exd-t'); dlg.removeAttribute('aria-label');
      inner.innerHTML = btn.parentElement.querySelector('.xd').innerHTML;
      const h = inner.querySelector('h3'); if (h) h.id = 'exd-t';
      dlg.showModal();
    });
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
  });
})();
