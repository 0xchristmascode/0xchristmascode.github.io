(function () {
  // ---------- writeups filter + search ----------
  var grid = document.getElementById('writeup-grid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
    var search = document.getElementById('search');
    var empty = document.getElementById('no-results');
    var state = { platform: 'all', category: 'all', q: '' };

    var sections = Array.prototype.slice.call(grid.querySelectorAll('.platform-section'));

    function apply() {
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (state.platform === 'all' || c.dataset.platform === state.platform) &&
                 (state.category === 'all' || c.dataset.category === state.category) &&
                 (!state.q || c.dataset.search.indexOf(state.q) !== -1);
        c.classList.toggle('hide', !ok);
        if (ok) shown++;
      });
      // hide series folders / standalone grids / platform sections with nothing left to show
      grid.querySelectorAll('.series, .grid.standalone').forEach(function (box) {
        var has = !!box.querySelector('.card:not(.hide)');
        box.classList.toggle('hide', !has);
        // open folders that contain search matches
        if (has && state.q && box.tagName === 'DETAILS') box.open = true;
      });
      sections.forEach(function (s) {
        s.classList.toggle('hide', !s.querySelector('.card:not(.hide)'));
      });
      if (empty) empty.hidden = shown !== 0;
    }

    function setChip(key, value) {
      var row = document.querySelector('.filter-row[data-filter="' + key + '"]');
      if (!row) return false;
      var btn = row.querySelector('.chip[data-value="' + value + '"]');
      if (!btn) return false;
      row.querySelectorAll('.chip').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      state[key] = value;
      return true;
    }

    document.querySelectorAll('.filter-row').forEach(function (row) {
      var key = row.dataset.filter;
      row.addEventListener('click', function (e) {
        var btn = e.target.closest('.chip');
        if (!btn) return;
        setChip(key, btn.dataset.value);
        if (key === 'platform') {
          // shareable link per platform, e.g. /writeups/#hack-the-box
          history.replaceState(null, '', btn.dataset.value === 'all' ? location.pathname : '#' + btn.dataset.value);
        }
        apply();
      });
    });

    // open a platform section directly from the URL hash
    // #tryhackme  -> show that platform
    // #tryhackme--advent-of-cyber-2025 -> show that platform and jump to the folder
    function fromHash() {
      var h = decodeURIComponent(location.hash.slice(1));
      if (!h) return;
      var platform = h.split('--')[0];
      if (!setChip('platform', platform)) return;
      apply();
      var folder = h.indexOf('--') !== -1 ? document.getElementById(h) : null;
      if (folder) { folder.open = true; folder.scrollIntoView({ block: 'start' }); }
      else window.scrollTo(0, 0);
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);

    if (search) {
      search.addEventListener('input', function () {
        state.q = search.value.trim().toLowerCase();
        apply();
      });
    }
  }

  // ---------- table of contents ----------
  var toc = document.getElementById('toc');
  var prose = document.querySelector('.writeup .prose');
  if (toc && prose) {
    var heads = prose.querySelectorAll('h2[id], h3[id]');
    if (heads.length >= 3) {
      var ol = toc.querySelector('ol');
      heads.forEach(function (h) {
        var li = document.createElement('li');
        if (h.tagName === 'H3') li.className = 'sub';
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        ol.appendChild(li);
      });
      toc.hidden = false;
      toc.parentElement.classList.add('has-toc');

      var links = toc.querySelectorAll('a');
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              links.forEach(function (l) { l.classList.toggle('current', l.getAttribute('href') === '#' + en.target.id); });
            }
          });
        }, { rootMargin: '-80px 0px -70% 0px' });
        heads.forEach(function (h) { io.observe(h); });
      }
    }
  }

  // ---------- copy buttons on code blocks ----------
  document.querySelectorAll('.prose pre').forEach(function (pre) {
    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'copy';
    btn.addEventListener('click', function () {
      var code = pre.querySelector('code') || pre;
      var text = code.innerText;
      var done = function () {
        btn.textContent = 'copied';
        btn.classList.add('done');
        setTimeout(function () { btn.textContent = 'copy'; btn.classList.remove('done'); }, 1500);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(done, function () {});
      }
    });
    pre.appendChild(btn);
  });
})();
