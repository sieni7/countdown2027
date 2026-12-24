(() => {
  const scenes = [...document.querySelectorAll('.scene')];
  const dots = [...document.querySelectorAll('.chapter-dot')];
  const stage = document.getElementById('stage');
  const header = document.getElementById('site-header');
  const hint = document.getElementById('scroll-hint');
  const fill = document.getElementById('progress-fill');
  const announcement = document.getElementById('chapter-announcement');
  const params = new URLSearchParams(location.search);
  const queryProgress = params.has('p') ? Number(params.get('p')) : null;
  const fixedProgress = Number.isFinite(queryProgress) ? Math.max(0, Math.min(1, queryProgress)) : null;
  const screenshotMode = params.get('screenshot') === '1';
  const forcedReducedMotion = params.get('reducedMotion') === '1';
  if (screenshotMode || forcedReducedMotion) document.body.classList.add('qa-mode');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = forcedReducedMotion || motionPreference.matches;
  let desiredProgress = fixedProgress ?? 0;
  let displayedProgress = desiredProgress;
  let pointerX = 0;
  let pointerY = 0;
  let lastAnnounced = 0;
  let lastSyncedChapter = null;
  let framePending = false;
  const chapterNames = ['Minuit', 'La ville', 'L’instant', '2027'];
  const REFERENCE_TIME_ZONE = 'Africa/Abidjan';
  const CELEBRATION_DURATION_MS = 60 * 1000;
  const FIRST_EVENT_YEAR = 2027;
  const openedAt = new Date();

  function clamp(value, low, high) { return Math.max(low, Math.min(high, value)); }

  function measureScroll() {
    if (fixedProgress !== null) return fixedProgress;
    const maximum = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp(window.scrollY / maximum, 0, 1);
  }

  function loadSceneAssets(index) {
    const scene = scenes[index];
    if (!scene || scene.dataset.assetsLoaded === 'true') return;
    if (typeof scene.querySelectorAll === 'function') {
      scene.querySelectorAll('source[data-srcset]').forEach(source => {
        source.srcset = source.dataset.srcset;
        source.removeAttribute('data-srcset');
      });
      scene.querySelectorAll('img[data-src]').forEach(image => {
        image.src = image.dataset.src;
        image.removeAttribute('data-src');
        image.removeAttribute('loading');
        if (typeof image.decode === 'function') image.decode().catch(() => {});
      });
    }
    scene.dataset.assetsLoaded = 'true';
  }

  function referenceYear(now) {
    const parts = new Intl.DateTimeFormat('en', { timeZone: REFERENCE_TIME_ZONE, year: 'numeric' }).formatToParts(now);
    return Number(parts.find(part => part.type === 'year').value);
  }

  function targetForYear(year) {
    // Africa/Abidjan is UTC; UTC construction keeps the reference zone explicit and
    // prevents the browser's local timezone from changing the absolute target.
    return new Date(Date.UTC(year, 0, 1, 0, 0, 0, 0));
  }

  function getTimeState(now = new Date()) {
    const year = Math.max(referenceYear(now), FIRST_EVENT_YEAR);
    const eventTarget = targetForYear(year);
    const nextTarget = targetForYear(year + 1);
    const celebrationEnd = new Date(eventTarget.getTime() + CELEBRATION_DURATION_MS);
    if (now < eventTarget) return { state: 'BEFORE', eventTarget, nextTarget, effectiveTarget: eventTarget, celebrationEnd };
    if (now < celebrationEnd) {
      const witnessedTarget = openedAt.getTime() <= eventTarget.getTime();
      return { state: witnessedTarget ? 'AT' : 'AFTER', eventTarget, nextTarget, effectiveTarget: null, celebrationEnd };
    }
    return { state: 'AFTER', eventTarget, nextTarget, effectiveTarget: null, celebrationEnd };
  }

  function formatTargetYear(target) {
    return new Intl.DateTimeFormat('en', { timeZone: REFERENCE_TIME_ZONE, year: 'numeric' }).format(target);
  }

  function setCountdown() {
    const now = new Date();
    const temporal = getTimeState(now);
    let secondsLeft = 0;
    document.documentElement.dataset.countdownState = temporal.state;
    if (temporal.state === 'BEFORE') {
      secondsLeft = Math.max(0, Math.floor((temporal.effectiveTarget.getTime() - now.getTime()) / 1000));
    } else {
      secondsLeft = Math.max(0, Math.floor((now.getTime() - temporal.eventTarget.getTime()) / 1000));
    }
    const days = Math.floor(secondsLeft / 86400); secondsLeft %= 86400;
    const hours = Math.floor(secondsLeft / 3600); secondsLeft %= 3600;
    const minutes = Math.floor(secondsLeft / 60); const seconds = secondsLeft % 60;
    document.getElementById('days').textContent = String(days).padStart(3, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    const celebration = temporal.state === 'AT' || temporal.state === 'AFTER';
    const displayedYear = formatTargetYear(celebration ? temporal.eventTarget : temporal.effectiveTarget);
    const countdownNote = document.getElementById('countdown-note');
    const countdown = document.getElementById('countdown');
    if (celebration) {
      countdownNote.textContent = `${displayedYear} est là — très belle année à vous. · Africa/Abidjan`;
      countdown.setAttribute('aria-label', `Bonne année ${displayedYear} ! Heure de référence Africa/Abidjan`);
    } else {
      countdownNote.textContent = `Jusqu’au 1er janvier ${displayedYear} · minuit · Africa/Abidjan`;
      countdown.setAttribute('aria-label', `Temps restant jusqu’au 1er janvier ${displayedYear}, minuit, heure de référence Africa/Abidjan`);
    }
  }

  function chapterIndexFromHash(hash) {
    const id = String(hash || '').replace(/^#/, '');
    if (!id) return -1;
    try { return scenes.findIndex(scene => scene.id === decodeURIComponent(id)); }
    catch (_) { return -1; }
  }

  function chapterHash(index) {
    return `#${scenes[index]?.id || `chapitre-${index + 1}`}`;
  }

  function syncChapterUrl(index) {
    if (fixedProgress !== null || screenshotMode || index === lastSyncedChapter) return;
    lastSyncedChapter = index;
    const hash = chapterHash(index);
    if (location.hash === hash) return;
    if (window.history && typeof window.history.replaceState === 'function') {
      window.history.replaceState(null, '', hash);
    } else if (typeof location.hash === 'string') {
      location.hash = hash;
    }
  }

  function scrollToChapter(index) {
    const chapter = clamp(index, 0, scenes.length - 1);
    if (fixedProgress !== null) return;
    const maximum = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: maximum * (chapter / (scenes.length - 1)), behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function paint() {
    framePending = false;
    desiredProgress = measureScroll();
    displayedProgress = (screenshotMode || reduceMotion) ? desiredProgress : displayedProgress + (desiredProgress - displayedProgress) * .12;
    if (Math.abs(desiredProgress - displayedProgress) < .0007) displayedProgress = desiredProgress;

    const scaled = displayedProgress * (scenes.length - 1);
    const outgoing = Math.min(scenes.length - 2, Math.floor(scaled));
    const transition = clamp(scaled - outgoing, 0, 1);
    const activeIndex = Math.min(scenes.length - 1, Math.round(scaled));
    loadSceneAssets(outgoing);
    if (transition > 0) loadSceneAssets(outgoing + 1);
    loadSceneAssets(activeIndex);
    if (displayedProgress > 0) loadSceneAssets(Math.min(scenes.length - 1, activeIndex + 1));
    syncChapterUrl(activeIndex);
    const width = window.innerWidth;
    const height = window.innerHeight;
    const px = screenshotMode || reduceMotion ? 0 : pointerX;
    const py = screenshotMode || reduceMotion ? 0 : pointerY;

    scenes.forEach((scene, index) => {
      let opacity = 0;
      let phase = 0;
      if (index === outgoing) { opacity = 1; phase = transition; }
      if (index === outgoing + 1) { opacity = transition; phase = transition; }
      if (displayedProgress >= 1) { opacity = index === scenes.length - 1 ? 1 : 0; phase = 1; }
      const far = scene.querySelector('.plane-far');
      const mid = scene.querySelector('.plane-mid');
      const near = scene.querySelector('.plane-near');
      const copy = scene.querySelector('.scene-copy');
      const enabled = !reduceMotion;
      far.style.transform = `translate3d(${px * -.005 * width}px, ${enabled ? -phase * 16 + py * -.004 * height : 0}px, 0) scale(${enabled ? 1.065 + phase * .075 : 1})`;
      mid.style.transform = `translate3d(${enabled ? px * .012 * width : 0}px, ${enabled ? -phase * 40 + py * .012 * height : 0}px, 0) scale(${enabled ? 1 + phase * .2 : 1})`;
      near.style.transform = `translate3d(${enabled ? px * .03 * width : 0}px, ${enabled ? -phase * 72 + py * .02 * height : 0}px, 0) scale(${enabled ? 1 + phase * .45 : 1})`;
      let copyOpacity = 0;
      if (index === outgoing) copyOpacity = Math.max(0, 1 - transition / .45);
      if (index === outgoing + 1) copyOpacity = clamp((transition - .55) / .45, 0, 1);
      if (displayedProgress >= 1) copyOpacity = index === scenes.length - 1 ? 1 : 0;
      copy.style.opacity = String(copyOpacity);
      scene.style.opacity = String(opacity);
      scene.classList.toggle('is-active', opacity > .002);
      const accessible = index === activeIndex;
      scene.setAttribute('aria-hidden', accessible ? 'false' : 'true');
      scene.inert = !accessible;
    });

    dots.forEach((dot, index) => {
      const current = index === activeIndex;
      dot.classList.toggle('is-current', current);
      if (current) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });
    if (fill) fill.style.width = `${displayedProgress * 100}%`;
    if (header) {
      const show = displayedProgress > .025;
      header.style.opacity = show ? '1' : '0';
      header.style.visibility = show ? 'visible' : 'hidden';
      header.style.pointerEvents = show ? 'auto' : 'none';
    }
    if (hint) hint.style.opacity = displayedProgress > .04 ? '0' : '1';
    if (activeIndex !== lastAnnounced && announcement) {
      lastAnnounced = activeIndex;
      announcement.textContent = `Chapitre ${activeIndex + 1} sur 4 : ${chapterNames[activeIndex]}.`;
    }

    if (!screenshotMode && Math.abs(desiredProgress - displayedProgress) > .0007) requestPaint();
  }

  function requestPaint() {
    if (!framePending) { framePending = true; requestAnimationFrame(paint); }
  }

  window.addEventListener('scroll', requestPaint, { passive: true });
  window.addEventListener('resize', requestPaint, { passive: true });
  window.addEventListener('hashchange', () => {
    if (fixedProgress !== null) return;
    const index = chapterIndexFromHash(location.hash);
    if (index < 0) return;
    lastSyncedChapter = index;
    scrollToChapter(index);
  });
  window.addEventListener('pointermove', event => {
    if (!window.matchMedia('(pointer: fine)').matches || reduceMotion || screenshotMode) return;
    pointerX = clamp((event.clientX / window.innerWidth - .5) * 2, -1, 1);
    pointerY = clamp((event.clientY / window.innerHeight - .5) * 2, -1, 1);
    requestPaint();
  }, { passive: true });
  document.querySelectorAll('[data-to]').forEach(control => {
    control.addEventListener('click', event => {
      if (control.tagName === 'A') event.preventDefault();
      scrollToChapter(Number(control.dataset.to));
    });
  });
  motionPreference.addEventListener?.('change', event => { reduceMotion = forcedReducedMotion || event.matches; requestPaint(); });

  setCountdown();
  window.setInterval(setCountdown, 1000);
  const initialHashChapter = fixedProgress === null ? chapterIndexFromHash(location.hash) : -1;
  if (fixedProgress !== null) {
    // A fixed query progress is for reproducible visual review; allow the document to stay at its natural top.
    window.scrollTo(0, 0);
  } else if (initialHashChapter >= 0) {
    const initialProgress = initialHashChapter / (scenes.length - 1);
    const maximum = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    try { window.scrollTo({ top: maximum * initialProgress, left: 0, behavior: 'instant' }); }
    catch (_) { window.scrollTo(0, maximum * initialProgress); }
    desiredProgress = initialProgress;
    displayedProgress = initialProgress;
    lastSyncedChapter = initialHashChapter;
  } else {
    desiredProgress = measureScroll(); displayedProgress = desiredProgress;
  }
  paint();
})();
