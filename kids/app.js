/* Cute Animal Maker Studio — free name tag / mini schedule / reward chart maker.
 * Pure vanilla JS. No network requests, no storage, no external libraries.
 * Everything the visitor types stays in this browser tab and is drawn onto a 300 dpi A4 canvas. */
(function () {
  'use strict';

  /* ============================================================
   * 1. Config & static data
   * ============================================================ */
  const LINKS = window.KIDDO_LINKS || { products: [], kmong: {} };
  const ANIMAL_DATA = window.KIDDO_ANIMALS || {};
  const ANIMAL_IDS = ['bear', 'bunny', 'cat', 'puppy', 'fox', 'penguin', 'hamster', 'deer', 'koala', 'hedgehog', 'panda', 'chick'];
  const THEME_IDS = ['peach', 'pink', 'mint', 'sky', 'lavender', 'butter', 'white'];

  const THEMES = {
    peach:    { ko: '복숭아', en: 'Peach',    page: '#FFF1E7', soft: '#FFDCC4', accent: '#F5884F', accentDark: '#A94B22', text: '#4A3634', sub: '#9A7B72' },
    pink:     { ko: '벚꽃',   en: 'Blossom',  page: '#FFF0F5', soft: '#FFD6E4', accent: '#F0729D', accentDark: '#A8406A', text: '#4A343C', sub: '#99757F' },
    mint:     { ko: '민트',   en: 'Mint',     page: '#ECF9F2', soft: '#CFF0E0', accent: '#45B48A', accentDark: '#237257', text: '#33473F', sub: '#75938A' },
    sky:      { ko: '하늘',   en: 'Sky',      page: '#EEF5FF', soft: '#D3E5FF', accent: '#5E96EC', accentDark: '#2E5C9C', text: '#333E4F', sub: '#75849B' },
    lavender: { ko: '라벤더', en: 'Lavender', page: '#F4F0FF', soft: '#E2D8FF', accent: '#8E78E2', accentDark: '#53409A', text: '#3B3550', sub: '#837C9C' },
    butter:   { ko: '버터',   en: 'Butter',   page: '#FFF9E4', soft: '#FFEDB0', accent: '#E3AA2F', accentDark: '#855D10', text: '#4A3F2F', sub: '#978A6C' },
    white:    { ko: '화이트 (잉크 절약)', en: 'White (ink saver)', page: '#FFFFFF', soft: '#F4EDE3', accent: '#F0A15E', accentDark: '#8F5A2A', text: '#46343A', sub: '#9C8F8A' }
  };

  const DEFAULTS = {
    ko: {
      nametag: { name: '김하늘', group: '햇님반', contact: '' },
      schedule: {
        title: '우리 아이 겨울방학 계획표',
        rows: [
          { time: '08:00', text: '기상 & 세수' },
          { time: '09:30', text: '책 읽기' },
          { time: '12:00', text: '점심 & 산책' },
          { time: '15:00', text: '숙제 · 학습' },
          { time: '19:00', text: '가족 시간' }
        ]
      },
      reward: { name: '김하늘', goal: '스스로 양치하기', reward: '좋아하는 간식' }
    },
    en: {
      nametag: { name: 'Lily', group: 'Sunshine Class', contact: '' },
      schedule: {
        title: 'My Winter Break Plan',
        rows: [
          { time: '08:00', text: 'Wake up & wash' },
          { time: '09:30', text: 'Reading time' },
          { time: '12:00', text: 'Lunch & walk' },
          { time: '15:00', text: 'Homework' },
          { time: '19:00', text: 'Family time' }
        ]
      },
      reward: { name: 'Lily', goal: 'Brush my teeth by myself', reward: 'My favorite snack' }
    }
  };

  const I18N = {
    ko: {
      'doc.title': '무료 동물 이름표·시간표·칭찬판 만들기 | Cute Animal Maker',
      'doc.desc': '귀여운 동물 친구들과 이름표 스티커(A4 12칸), 미니 주간·방학 시간표, 5칸 칭찬 스티커판을 무료로 만들고 PNG로 저장하거나 A4로 바로 인쇄하세요. 회원가입 없이 브라우저에서만 동작합니다.',
      'og.title': '무료 동물 이름표·시간표·칭찬판 만들기',
      'og.desc': '귀여운 동물 12종과 파스텔 테마로 이름표 12칸, 미니 시간표, 5칸 칭찬 스티커판을 만들어 PNG 저장·A4 인쇄. 무료, 회원가입 없음.',
      'brand.name': '동물 만들기 스튜디오',
      'nav.maker': '무료 제작기',
      'nav.full': '풀버전 자료',
      'hero.eyebrow': 'FREE · 회원가입 없음 · 내 기기에서만',
      'hero.title': '우리 아이 이름표·시간표·칭찬판,<br>1분 만에 귀엽게 뚝딱',
      'hero.lead': '이름만 적으면 A4 한 장에 12개 이름표가 뚝딱! 방학 시간표와 칭찬 스티커판도 같은 동물 친구들로 만들 수 있어요. 마음에 들면 바로 <strong>PNG 저장</strong>하거나 <strong>A4 인쇄</strong>하세요.',
      'hero.chip1': 'A4 · 300dpi 인쇄',
      'hero.chip2': 'PNG 바로 저장',
      'hero.chip3': '귀여운 동물 12종',
      'hero.chip4': '파스텔 테마 7종',
      'maker.title': '무료 제작기',
      'maker.tabsAria': '무료 제작기 종류',
      'tab.nametag': '이름표 스티커',
      'tab.schedule': '미니 시간표',
      'tab.reward': '5칸 칭찬판',
      'nametag.desc': '이름·반을 넣으면 A4 한 장에 꼭 맞는 이름표 12장이 만들어져요.',
      'nametag.name': '이름',
      'nametag.namePh': '예: 김하늘',
      'nametag.group': '반 / 소속 (선택)',
      'nametag.groupPh': '예: 햇님반',
      'nametag.contact': '연락처 (선택)',
      'nametag.contactPh': '예: 010-1234-5678',
      'schedule.desc': '제목과 시간·할 일을 4~6줄로 적으면 A4 한 장 시간표가 완성돼요. 오른쪽 동그라미에 요일별 스티커를 붙여도 좋아요.',
      'schedule.title': '시간표 제목',
      'schedule.titlePh': '예: 우리 아이 겨울방학 계획표',
      'schedule.rows': '시간 · 할 일',
      'schedule.minNote': '최소 4줄 ~ 최대 6줄',
      'schedule.add': '＋ 한 줄 추가 (최대 6줄)',
      'schedule.timePh': '08:00',
      'schedule.textPh': '예: 그림 그리기',
      'schedule.timeAria': '시간표 {n}번째 줄 시간',
      'schedule.textAria': '시간표 {n}번째 줄 할 일',
      'schedule.removeAria': '시간표 {n}번째 줄 삭제',
      'reward.desc': '목표와 보상을 적으면 스티커를 차례로 붙일 수 있는 5칸 칭찬판이 만들어져요.',
      'reward.name': '아이 이름',
      'reward.namePh': '예: 김하늘',
      'reward.goal': '목표',
      'reward.goalPh': '예: 스스로 양치하기',
      'reward.reward': '보상',
      'reward.rewardPh': '예: 좋아하는 간식',
      'pick.animal': '동물 친구 선택',
      'pick.theme': '파스텔 색상 테마',
      'animal.aria': '{name} 선택',
      'preview.title': '미리보기',
      'preview.meta': 'A4 · 300 dpi (2480×3508)',
      'preview.canvasAria': '완성된 A4 시트 미리보기',
      'action.download': 'PNG 저장',
      'action.print': 'A4로 인쇄하기',
      'note.print': '인쇄는 A4 1장에 맞춰지고, 내려받은 PNG는 300dpi A4 크기예요.',
      'full.eyebrow': 'FULL VERSIONS',
      'full.title': '무료 맛보기가 마음에 들었다면, 풀버전 자료',
      'full.lead': '같은 동물 친구들로 더 많이, 더 자세하게 담았어요. Gumroad에서 결제 즉시 내려받는 디지털 파일이에요.',
      'full.cta': 'Gumroad에서 보기 →',
      'full.note': '이 페이지의 무료 도구는 계속 무료예요. 입력한 내용은 어디에도 저장·전송되지 않습니다.',
      'footer.line1': '© 2026 Cute Animal Maker Studio · 무료 도구는 GitHub Pages로 제공돼요.',
      'footer.line2': '모든 입력과 그림은 이 브라우저 안에서만 처리되며, 서버로 전송되지 않아요. (외부 광고·추적 없음)',
      'footer.back': '셀러 마진 계산기로 돌아가기 →',
      'sheet.nametagTitle': '이름표 스티커',
      'sheet.nametagCount': 'A4 · 12장',
      'sheet.scheduleEyebrow': '주간 · 방학 미니 시간표',
      'sheet.nameLabel': '이름',
      'sheet.scheduleGoal': '★ 이번 주 목표',
      'sheet.rewardEyebrow': '5 STEP REWARD CHART',
      'sheet.rewardTitle': '칭찬 스티커판',
      'sheet.goalLabel': '목표',
      'sheet.rewardLabel': '보상',
      'sheet.rewardCaption': '스티커를 5개 모으면 보상 받기!',
      'sheet.signedBy': '칭찬한 사람',
      'sheet.rewardBanner': '하나씩 해내는 멋진 친구야! 꾸준히 해낸 너를 칭찬해.',
      'sheet.stickerHint': '스티커',
      'sheet.footerNametag': '무료 동물 이름표 만들기 · 더 많은 귀여운 동물 자료는 sfgmjw-rgb.github.io/kids',
      'sheet.footerSchedule': '무료 동물 시간표 만들기 · 더 많은 귀여운 동물 자료는 sfgmjw-rgb.github.io/kids',
      'sheet.footerReward': '무료 5칸 칭찬 스티커판 · 10·20·30칸 풀버전은 sfgmjw-rgb.github.io/kids',
      'sheet.days': ['월', '화', '수', '목', '금', '토', '일']
    },
    en: {
      'doc.title': 'Free Cute Animal Name Tag, Schedule & Reward Chart Maker',
      'doc.desc': 'Make cute animal name tag stickers (12 per A4 page), a mini weekly or vacation schedule and a 5-step reward sticker chart for free. Save a 300 dpi PNG or print on A4 — no sign-up, everything stays in your browser.',
      'og.title': 'Free Cute Animal Name Tag, Schedule & Reward Chart Maker',
      'og.desc': 'Cute animal name tags, mini schedules and 5-step reward charts. Free, no sign-up — save PNG or print A4.',
      'brand.name': 'Cute Animal Maker',
      'nav.maker': 'Free Maker',
      'nav.full': 'Full Packs',
      'hero.eyebrow': 'FREE · NO SIGN-UP · STAYS ON YOUR DEVICE',
      'hero.title': 'Cute name tags, schedules & reward charts,<br>ready in one minute',
      'hero.lead': 'Type a name and get 12 ready-to-cut name tags on one A4 sheet. Turn the same cute animal friends into a mini weekly schedule or a reward sticker chart — then <strong>save a PNG</strong> or <strong>print on A4</strong>.',
      'hero.chip1': 'A4 · 300 dpi print',
      'hero.chip2': 'Instant PNG download',
      'hero.chip3': '12 cute animals',
      'hero.chip4': '7 pastel themes',
      'maker.title': 'Free Maker',
      'maker.tabsAria': 'Free maker type',
      'tab.nametag': 'Name Tags',
      'tab.schedule': 'Mini Schedule',
      'tab.reward': 'Reward Chart',
      'nametag.desc': 'Enter a name and class to make 12 matching name tags that fit one A4 page exactly.',
      'nametag.name': 'Name',
      'nametag.namePh': 'e.g. Lily',
      'nametag.group': 'Class / Group (optional)',
      'nametag.groupPh': 'e.g. Sunshine Class',
      'nametag.contact': 'Contact (optional)',
      'nametag.contactPh': 'e.g. 010-1234-5678',
      'schedule.desc': 'Add a title and 4–6 lines of time & activity to build a one-page A4 schedule. Tick the day circles with stickers too!',
      'schedule.title': 'Schedule title',
      'schedule.titlePh': 'e.g. My Winter Break Plan',
      'schedule.rows': 'Time · Activity',
      'schedule.minNote': '4 to 6 lines',
      'schedule.add': '＋ Add a line (max 6)',
      'schedule.timePh': '08:00',
      'schedule.textPh': 'e.g. Drawing time',
      'schedule.timeAria': 'Time of schedule line {n}',
      'schedule.textAria': 'Activity of schedule line {n}',
      'schedule.removeAria': 'Remove schedule line {n}',
      'reward.desc': 'Enter a goal and a reward to make a 5-step chart kids can fill with stickers.',
      'reward.name': "Child's name",
      'reward.namePh': 'e.g. Lily',
      'reward.goal': 'Goal',
      'reward.goalPh': 'e.g. Brush my teeth by myself',
      'reward.reward': 'Reward',
      'reward.rewardPh': 'e.g. My favorite snack',
      'pick.animal': 'Choose an animal friend',
      'pick.theme': 'Pastel color theme',
      'animal.aria': 'Choose {name}',
      'preview.title': 'Preview',
      'preview.meta': 'A4 · 300 dpi (2480×3508)',
      'preview.canvasAria': 'Preview of the finished A4 sheet',
      'action.download': 'Download PNG',
      'action.print': 'Print on A4',
      'note.print': 'Print fits exactly one A4 page; the PNG is 300 dpi A4 size.',
      'full.eyebrow': 'FULL VERSIONS',
      'full.title': 'Loved the free sample? Explore the full packs',
      'full.lead': 'Same cute animal friends, many more pages. Instant digital downloads on Gumroad.',
      'full.cta': 'View on Gumroad →',
      'full.note': 'The free tools on this page stay free. Nothing you type is stored or sent anywhere.',
      'footer.line1': '© 2026 Cute Animal Maker Studio · Free tools hosted on GitHub Pages.',
      'footer.line2': 'Everything is drawn in your browser — nothing is uploaded. No ads, no tracking.',
      'footer.back': 'Seller margin calculator →',
      'sheet.nametagTitle': 'Name Tag Stickers',
      'sheet.nametagCount': 'A4 · 12 tags',
      'sheet.scheduleEyebrow': 'WEEKLY · VACATION MINI SCHEDULE',
      'sheet.nameLabel': 'Name',
      'sheet.scheduleGoal': "★ Goal of the week",
      'sheet.rewardEyebrow': '5 STEP REWARD CHART',
      'sheet.rewardTitle': 'Reward Sticker Chart',
      'sheet.goalLabel': 'GOAL',
      'sheet.rewardLabel': 'REWARD',
      'sheet.rewardCaption': 'Collect 5 stickers and earn a reward!',
      'sheet.signedBy': 'Signed by',
      'sheet.rewardBanner': 'You did it, one sticker at a time. Great job!',
      'sheet.stickerHint': 'sticker',
      'sheet.footerNametag': 'Free animal name tag maker · more cute printables at sfgmjw-rgb.github.io/kids',
      'sheet.footerSchedule': 'Free animal schedule maker · more cute printables at sfgmjw-rgb.github.io/kids',
      'sheet.footerReward': 'Free 5-step reward chart · 10/20/30-slot full pack at sfgmjw-rgb.github.io/kids',
      'sheet.days': ['M', 'T', 'W', 'T', 'F', 'S', 'S']
    }
  };

  /* ============================================================
   * 2. State
   * ============================================================ */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  const state = {
    lang: 'ko',
    tab: 'nametag',
    animal: 'bear',
    theme: 'peach',
    nametag: clone(DEFAULTS.ko.nametag),
    schedule: clone(DEFAULTS.ko.schedule),
    reward: clone(DEFAULTS.ko.reward)
  };

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.ko;
    let s = dict[key] !== undefined ? dict[key] : (I18N.ko[key] !== undefined ? I18N.ko[key] : key);
    if (vars && typeof s === 'string') {
      Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    }
    return s;
  }
  function tArr(key) {
    const dict = I18N[state.lang] || I18N.ko;
    return dict[key] || I18N.ko[key] || [];
  }
  function animalLabel(id) {
    const meta = ANIMAL_DATA[id];
    if (!meta) return id;
    return state.lang === 'ko' ? meta.ko : meta.en;
  }

  /* ============================================================
   * 3. DOM references
   * ============================================================ */
  const $ = function (id) { return document.getElementById(id); };
  const canvas = $('sheetCanvas');
  const ctx = canvas.getContext('2d');
  const elAnimalList = $('animalList');
  const elThemeList = $('themeList');
  const elScRows = $('scRows');
  const elScAdd = $('scAdd');
  const elProductGrid = $('productGrid');
  const elKmongRow = $('kmongRow');
  const elKmongLink = $('kmongLink');

  /* ============================================================
   * 4. Small routing helpers
   * ============================================================ */
  function isKo() { return state.lang === 'ko'; }
  function safeName(s) {
    return String(s || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '').trim().replace(/\s+/g, '-').slice(0, 24);
  }
  function withAlpha(hex, a) {
    let h = String(hex || '#000000').replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    const n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  /* ============================================================
   * 5. Canvas helpers (all coordinates are millimetres on a 210×297 A4 page)
   * ============================================================ */
  const PAGE_W = 2480;            // px (300 dpi)
  const PAGE_H = 3508;
  const MM_W = 210;
  const MM_H = 297;
  const S = PAGE_W / MM_W;        // px per mm (~11.81)
  const FONT_DISPLAY = '"Jua", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Noto Sans CJK KR", sans-serif';
  const FONT_SANS = '"Noto Sans KR", "Noto Sans CJK KR", "Apple SD Gothic Neo", "Malgun Gothic", "Segoe UI", sans-serif';

  /* Text is shaped and drawn with an identity transform at real pixel sizes (sizeMm * S):
     Skia mis-kerns some fonts (e.g. Jua) when they are drawn as tiny user units under a scaled CTM.
     Shape fills/strokes still use the millimetre CTM; only text goes through drawText()/textWidth(). */
  let curFont = { size: 4, family: 'display', weight: '' };
  function fontString(f) {
    const fam = (f.family === 'display') ? FONT_DISPLAY : FONT_SANS;
    return (f.weight ? f.weight + ' ' : '') + (f.size * S) + 'px ' + fam;
  }
  function setFont(sizeMm, family, weight) {
    curFont = { size: sizeMm, family: family || 'display', weight: weight || '' };
  }
  function textWidth(text) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.font = fontString(curFont);
    const w = ctx.measureText(String(text)).width / S;
    ctx.restore();
    return w;
  }
  function drawText(text, x, y) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.font = fontString(curFont);
    ctx.fillText(String(text), x * S, y * S);
    ctx.restore();
  }

  function rrPath(x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
  function fillRR(x, y, w, h, r, fill, stroke, lw) {
    rrPath(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 0.5; ctx.stroke(); }
  }
  function dot(x, y, r, color) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function star(cx, cy, r, color, rot) {
    const a0 = (rot === undefined ? -Math.PI / 2 : rot);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = (i % 2 === 0) ? r : r * 0.45;
      const a = a0 + i * Math.PI / 5;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  function heart(cx, cy, s, color) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + s * 0.85);
    ctx.bezierCurveTo(cx - s * 1.45, cy - s * 0.15, cx - s * 0.65, cy - s * 1.05, cx, cy - s * 0.32);
    ctx.bezierCurveTo(cx + s * 0.65, cy - s * 1.05, cx + s * 1.45, cy - s * 0.15, cx, cy + s * 0.85);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  /* Shrink a single-line font size until the text fits maxW (in mm). Leaves curFont set. */
  function fitFont(text, maxW, maxSize, minSize, family, weight) {
    setFont(maxSize, family, weight);
    if (textWidth(text) <= maxW) return maxSize;
    let lo = minSize, hi = maxSize;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      setFont(mid, family, weight);
      if (textWidth(text) <= maxW) lo = mid; else hi = mid;
    }
    setFont(lo, family, weight);
    return lo;
  }

  function wrapLines(text, maxW) {
    const out = [];
    const paras = String(text == null ? '' : text).split(/\r?\n/);
    for (let p = 0; p < paras.length; p++) {
      const words = paras[p].trim().split(/\s+/).filter(Boolean);
      if (!words.length) { out.push(''); continue; }
      let line = '';
      for (let wi = 0; wi < words.length; wi++) {
        const word = words[wi];
        const test = line ? line + ' ' + word : word;
        if (textWidth(test) <= maxW) { line = test; continue; }
        if (line) { out.push(line); line = ''; }
        let chunk = '';
        for (const ch of word) {
          if (!chunk || textWidth(chunk + ch) <= maxW) chunk += ch;
          else { out.push(chunk); chunk = ch; }
        }
        line = chunk;
      }
      if (line) out.push(line);
    }
    return out.length ? out : [''];
  }

  /* Draw wrapped, auto-shrinking text inside a box. Returns { size, lines }. */
  function drawParagraph(text, x, cy, maxW, maxSize, minSize, maxLines, family, color, align, weight) {
    let size = maxSize, lines = [];
    let guard = 0;
    for (;;) {
      setFont(size, family, weight);
      lines = wrapLines(text, maxW);
      if (lines.length <= maxLines || size <= minSize || guard++ > 40) break;
      size = Math.max(minSize, size - Math.max(0.2, size * 0.06));
    }
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      let last = lines[maxLines - 1];
      while (last.length > 1 && textWidth(last + '…') > maxW) last = last.slice(0, -1);
      lines[maxLines - 1] = last + '…';
    }
    const lh = size * 1.16;
    const total = lh * lines.length;
    ctx.fillStyle = color;
    ctx.textAlign = (align === 'center') ? 'center' : 'left';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < lines.length; i++) {
      drawText(lines[i], x, cy - total / 2 + lh * (i + 0.5) + size * 0.03);
    }
    ctx.textBaseline = 'alphabetic';
    return { size: size, lines: lines };
  }

  /* Small rounded label pill (GOAL / REWARD / 목표 / 보상). Returns its width in mm. */
  function drawPill(text, x, y, th, sizeMm) {
    setFont(sizeMm, 'display');
    const w = textWidth(text) + 11;
    const h = 8.6;
    fillRR(x, y, w, h, 4.3, th.accent, null);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawText(text, x + w / 2, y + h / 2 + sizeMm * 0.04);
    ctx.textBaseline = 'alphabetic';
    return w;
  }

  /* ============================================================
   * 6. Animal image cache (data URIs from assets/animals-data.js)
   * ============================================================ */
  const imgCache = {};
  function animalImage(id) {
    if (!imgCache[id]) {
      const im = new Image();
      im.onload = function () { requestRender(); };
      const meta = ANIMAL_DATA[id];
      im.src = meta ? meta.data : ('assets/animals/' + id + '.webp');
      imgCache[id] = im;
    }
    return imgCache[id];
  }
  function imageReady(im) { return !!(im && im.complete && im.naturalWidth > 0); }

  /* ============================================================
   * 7. Sheet drawings
   * ============================================================ */
  function drawPageBase(th) {
    ctx.fillStyle = th.page;
    ctx.fillRect(0, 0, MM_W, MM_H);
  }

  function drawBlobs(th) {
    const a = state.theme === 'white' ? 0.65 : 0.55;
    ctx.save();
    ctx.globalAlpha = a;
    dot(205, 4, 34, th.soft);
    dot(4, 290, 38, th.soft);
    ctx.globalAlpha = a * 0.65;
    dot(199, 252, 12, th.soft);
    dot(13, 29, 10, th.soft);
    ctx.globalAlpha = a;
    star(197, 46, 2.4, th.soft);
    star(18, 222, 2.0, th.soft);
    heart(191, 209, 2.0, th.soft);
    ctx.restore();
  }

  function drawFooter(th, key) {
    setFont(2.85, 'sans', 600);
    ctx.fillStyle = th.sub;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    drawText(t(key), MM_W / 2, 292.2);
  }

  /* ---------- 7-1. Name tag sheet: 3 × 4 = 12 tags ---------- */
  function drawNameTag(th, im, x, y, w, h, name, group, contact) {
    const cx = x + w / 2;

    // card + pastel top band
    rrPath(x, y, w, h, 5.5);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.save();
    rrPath(x, y, w, h, 5.5);
    ctx.clip();
    ctx.fillStyle = th.soft;
    ctx.fillRect(x, y, w, 26.5);
    ctx.restore();
    rrPath(x, y, w, h, 5.5);
    ctx.strokeStyle = th.accent;
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // band bottom hairline
    ctx.beginPath();
    ctx.moveTo(x, y + 26.5);
    ctx.lineTo(x + w, y + 26.5);
    ctx.strokeStyle = withAlpha(th.accent, 0.22);
    ctx.lineWidth = 0.35;
    ctx.stroke();

    // band decorations
    dot(x + 6.6, y + 6.2, 1.1, '#FFFFFF');
    dot(x + 9.0, y + 10.4, 0.65, '#FFFFFF');
    dot(x + w - 6.6, y + 6.2, 1.0, '#FFFFFF');
    dot(x + w - 9.2, y + 10.8, 0.6, '#FFFFFF');
    star(x + w - 11.2, y + 19.6, 1.35, '#FFFFFF');
    star(x + 10.4, y + 19.2, 1.15, '#FFFFFF');

    // animal
    if (imageReady(im)) {
      ctx.drawImage(im, cx - 12.5, y + 4.2, 25, 25);
    } else {
      dot(cx, y + 17, 8, th.accent);
    }

    // name
    if (name) {
      const ns = fitFont(name, w - 9, 9.6, 4.2, 'display');
      setFont(ns, 'display');
      ctx.fillStyle = th.text;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      drawText(name, cx, y + 41.2);
    }

    // class / group
    const gy = contact ? y + 49.4 : y + 51.2;
    if (group) {
      const gs = fitFont(group, w - 11, contact ? 5.0 : 5.5, 2.9, 'display');
      setFont(gs, 'display');
      ctx.fillStyle = th.accentDark;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      drawText(group, cx, gy);
    }

    // contact (optional)
    if (contact) {
      const cs = fitFont(contact, w - 9, 3.8, 2.2, 'sans', 600);
      setFont(cs, 'sans', 600);
      ctx.fillStyle = th.sub;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      drawText(contact, cx, y + 56.8);
    }
  }

  function drawNameTagSheet(th, im) {
    drawPageBase(th);
    drawBlobs(th);

    // header
    const title = t('sheet.nametagTitle');
    setFont(5.4, 'display');
    ctx.fillStyle = th.accentDark;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    drawText(title, 12, 12.7);
    star(12 + textWidth(title) + 4.2, 10.3, 1.7, th.accent);
    setFont(3.2, 'sans', 700);
    ctx.fillStyle = th.sub;
    ctx.textAlign = 'right';
    drawText(t('sheet.nametagCount'), 198, 12.1);

    const cols = 3, rows = 4, gapX = 4, gapY = 4;
    const gx = 10, gy = 17, gw = 190, gh = 266;
    const tw = (gw - (cols - 1) * gapX) / cols;
    const thh = (gh - (rows - 1) * gapY) / rows;
    const nt = state.nametag;
    const name = (nt.name || '').trim();
    const group = (nt.group || '').trim();
    const contact = (nt.contact || '').trim();

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        drawNameTag(th, im, gx + c * (tw + gapX), gy + r * (thh + gapY), tw, thh, name, group, contact);
      }
    }
    drawFooter(th, 'sheet.footerNametag');
  }

  /* ---------- 7-2. Mini weekly / vacation schedule (A4 one page) ---------- */
  function drawScheduleSheet(th, im) {
    drawPageBase(th);
    drawBlobs(th);

    // header card
    fillRR(12, 12, 186, 52, 11, '#FFFFFF', th.accent, 0.8);
    dot(38, 38, 21.5, th.soft);
    if (imageReady(im)) ctx.drawImage(im, 38 - 18.5, 37.5 - 18.5, 37, 37);

    setFont(3.6, 'display');
    ctx.fillStyle = th.accentDark;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    drawText(t('sheet.scheduleEyebrow'), 65, 23.8);

    drawParagraph(state.schedule.title || '', 65, 39.5, 127, 10.8, 4.8, 2, 'display', th.text, 'left');

    // name line
    const nl = t('sheet.nameLabel');
    const nlSize = fitFont(nl, 30, 4.6, 3.0, 'display');
    setFont(nlSize, 'display');
    ctx.fillStyle = th.accentDark;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    drawText(nl, 65, 58.4);
    const nlw = textWidth(nl);
    ctx.save();
    ctx.setLineDash([0.8, 1.5]);
    ctx.strokeStyle = withAlpha(th.accentDark, 0.45);
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(65 + nlw + 3, 58.8);
    ctx.lineTo(192, 58.8);
    ctx.stroke();
    ctx.restore();

    // rows
    const rows = state.schedule.rows;
    const n = Math.max(4, Math.min(6, rows.length));
    const top = 69, bottom = 271, gap = 4;
    const rh = (bottom - top - (n - 1) * gap) / n;
    const days = tArr('sheet.days');
    const cellW = 62 / 7;
    const trackerX = 131;

    for (let i = 0; i < n; i++) {
      const row = rows[i] || { time: '', text: '' };
      const y = top + i * (rh + gap);

      // time pill
      fillRR(12, y, 36, rh, Math.min(8, rh * 0.26), th.accent, null);
      const timeTxt = (row.time || '').trim() || '—';
      const ts = fitFont(timeTxt, 29, Math.min(7.8, rh * 0.40), 3.4, 'display');
      setFont(ts, 'display');
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawText(timeTxt, 30, y + rh / 2 + ts * 0.04);

      // activity card
      fillRR(52, y, 146, rh, 8, '#FFFFFF', withAlpha(th.accent, 0.35), 0.7);
      const txt = (row.text || '').trim();
      if (txt) drawParagraph(txt, 60, y + rh / 2, 68, 7.0, 4.0, 2, 'display', th.text, 'left');

      // 7-day tracker
      const cyc = y + rh / 2 + 1.6;
      for (let j = 0; j < 7; j++) {
        const cx2 = trackerX + (j + 0.5) * cellW;
        setFont(2.7, 'display');
        ctx.fillStyle = th.accentDark;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        drawText(days[j] || '', cx2, cyc - 4.3);
        ctx.beginPath();
        ctx.arc(cx2, cyc, 2.85, 0, Math.PI * 2);
        ctx.fillStyle = j >= 5 ? withAlpha(th.soft, 0.7) : '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = withAlpha(th.accent, 0.62);
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }

    // bottom goal line
    const gl = t('sheet.scheduleGoal');
    const glSize = fitFont(gl, 80, 4.8, 3.2, 'display');
    setFont(glSize, 'display');
    ctx.fillStyle = th.accentDark;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    drawText(gl, 14, 281.5);
    const glw = textWidth(gl);
    ctx.save();
    ctx.setLineDash([0.8, 1.5]);
    ctx.strokeStyle = withAlpha(th.accentDark, 0.45);
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(14 + glw + 3, 281.9);
    ctx.lineTo(196, 281.9);
    ctx.stroke();
    ctx.restore();

    drawFooter(th, 'sheet.footerSchedule');
  }

  /* ---------- 7-3. 5-step reward sticker chart (A4 one page) ---------- */
  function drawRewardSheet(th, im) {
    drawPageBase(th);
    drawBlobs(th);

    // eyebrow
    setFont(3.8, 'display');
    ctx.fillStyle = th.accentDark;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    drawText(t('sheet.rewardEyebrow'), 105, 20.6);

    // title
    const title = t('sheet.rewardTitle');
    const ts = fitFont(title, 172, 15.5, 8.5, 'display');
    setFont(ts, 'display');
    ctx.fillStyle = th.text;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    drawText(title, 105, 26.8 + ts * 0.88);

    // name chip
    const nm = (state.reward.name || '').trim();
    if (nm) {
      const cs = fitFont(nm, 150, 6.2, 3.8, 'display');
      setFont(cs, 'display');
      const tw2 = textWidth(nm);
      const pillW = Math.min(190, tw2 + 22);
      const pillH = 12.5;
      const px = (MM_W - pillW) / 2;
      const py = 46.5;
      fillRR(px, py, pillW, pillH, 6.25, th.accent, null);
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawText(nm, MM_W / 2, py + pillH / 2 + cs * 0.03);
    }

    // goal card
    fillRR(14, 66, 182, 50, 10, '#FFFFFF', th.accent, 0.8);
    dot(43, 91, 22, th.soft);
    if (imageReady(im)) ctx.drawImage(im, 43 - 19, 90.5 - 19, 38, 38);
    drawPill(t('sheet.goalLabel'), 74, 72.5, th, 4.4);
    const goal = (state.reward.goal || '').trim();
    drawParagraph(goal, 74, 98, 113, 8.4, 4.2, 2, 'display', th.text, 'left');

    // five big circles
    const cy = 158, r = 16.5;
    const xs = [30.5, 67.75, 105, 142.25, 179.5];
    for (let i = 0; i < 5; i++) {
      const x = xs[i];
      ctx.beginPath();
      ctx.arc(x, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = (i % 2 === 0) ? withAlpha(th.soft, 0.9) : withAlpha(th.soft, 0.55);
      ctx.fill();
      ctx.save();
      ctx.setLineDash([2.6, 2.0]);
      ctx.strokeStyle = th.accent;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();

      setFont(12.5, 'display');
      ctx.fillStyle = withAlpha(th.accentDark, 0.92);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawText(String(i + 1), x, cy + 0.4);

      setFont(3.2, 'display');
      ctx.fillStyle = withAlpha(th.accentDark, 0.55);
      drawText(t('sheet.stickerHint'), x, cy + 7.4);

      star(x, cy - r - 3.8, 2.0, th.accent);

      if (i < 4) {
        const mx = (x + xs[i + 1]) / 2;
        ctx.beginPath();
        ctx.moveTo(mx - 0.9, cy - 1.6);
        ctx.lineTo(mx + 0.9, cy);
        ctx.lineTo(mx - 0.9, cy + 1.6);
        ctx.strokeStyle = th.accent;
        ctx.lineWidth = 0.85;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
    }
    ctx.textBaseline = 'alphabetic';

    // caption under circles
    const cap = t('sheet.rewardCaption');
    fitFont(cap, 174, 5.0, 3.4, 'display');
    ctx.fillStyle = th.accentDark;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    drawText(cap, 105, 189.2);

    // reward card
    fillRR(22, 198, 166, 46, 10, '#FFFFFF', th.accent, 0.8);
    star(180, 205.5, 1.6, th.accent);
    star(28.5, 238.5, 1.4, withAlpha(th.accent, 0.55));
    drawPill(t('sheet.rewardLabel'), 30, 203.5, th, 4.6);
    const reward = (state.reward.reward || '').trim();
    drawParagraph(reward, 105, 227, 148, 9.0, 4.6, 2, 'display', th.text, 'center');

    // signed-by line
    const sb = t('sheet.signedBy');
    setFont(4.6, 'display');
    ctx.fillStyle = th.accentDark;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    drawText(sb, 30, 259.5);
    const sbw = textWidth(sb);
    ctx.save();
    ctx.setLineDash([0.8, 1.5]);
    ctx.strokeStyle = withAlpha(th.accentDark, 0.45);
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(30 + sbw + 4, 259.9);
    ctx.lineTo(186, 259.9);
    ctx.stroke();
    ctx.restore();

    // encouragement banner
    fillRR(14, 266, 182, 20, 10, th.soft, null);
    const ban = t('sheet.rewardBanner');
    fitFont(ban, 164, 5.0, 3.4, 'display');
    ctx.fillStyle = th.accentDark;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawText(ban, 105, 276.2);
    ctx.textBaseline = 'alphabetic';

    drawFooter(th, 'sheet.footerReward');
  }

  /* ============================================================
   * 8. Render loop
   * ============================================================ */
  let rafId = 0;
  function requestRender() {
    if (rafId) return;
    rafId = requestAnimationFrame(function () { rafId = 0; render(); });
  }

  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, PAGE_W, PAGE_H);
    ctx.setTransform(S, 0, 0, S, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'miter';
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.textBaseline = 'alphabetic';

    const th = THEMES[state.theme] || THEMES.peach;
    const im = animalImage(state.animal);
    if (state.tab === 'nametag') drawNameTagSheet(th, im);
    else if (state.tab === 'schedule') drawScheduleSheet(th, im);
    else drawRewardSheet(th, im);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  /* ============================================================
   * 9. UI: pickers
   * ============================================================ */
  function buildAnimalList() {
    elAnimalList.replaceChildren();
    ANIMAL_IDS.forEach(function (id) {
      const meta = ANIMAL_DATA[id] || { ko: id, en: id };
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'animal-btn';
      btn.dataset.animal = id;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      const img = document.createElement('img');
      img.src = 'assets/animals/' + id + '.webp';
      img.alt = '';
      img.width = 52;
      img.height = 52;
      img.loading = 'lazy';
      img.draggable = false;
      const sp = document.createElement('span');
      sp.textContent = isKo() ? meta.ko : meta.en;
      btn.append(img, sp);
      btn.addEventListener('click', function () {
        state.animal = id;
        updatePickerStates();
        requestRender();
      });
      elAnimalList.append(btn);
    });
  }

  function buildThemeList() {
    elThemeList.replaceChildren();
    THEME_IDS.forEach(function (id) {
      const th = THEMES[id];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-btn';
      btn.dataset.theme = id;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      const sw = document.createElement('span');
      sw.className = 'swatch';
      [th.soft, th.accent, th.page].forEach(function (col, i) {
        const dotEl = document.createElement('i');
        dotEl.style.background = col;
        if (i === 2) dotEl.style.borderColor = 'rgba(0,0,0,.18)';
        sw.append(dotEl);
      });
      const nm = document.createElement('span');
      nm.className = 'theme-name';
      nm.textContent = isKo() ? th.ko : th.en;
      btn.append(sw, nm);
      btn.addEventListener('click', function () {
        state.theme = id;
        updatePickerStates();
        requestRender();
      });
      elThemeList.append(btn);
    });
  }

  function updatePickerStates() {
    elAnimalList.querySelectorAll('.animal-btn').forEach(function (b) {
      const on = b.dataset.animal === state.animal;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    elThemeList.querySelectorAll('.theme-btn').forEach(function (b) {
      const on = b.dataset.theme === state.theme;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }

  function updatePickerLabels() {
    elAnimalList.querySelectorAll('.animal-btn').forEach(function (b) {
      const id = b.dataset.animal;
      const label = animalLabel(id);
      const sp = b.querySelector('span');
      if (sp) sp.textContent = label;
      b.setAttribute('aria-label', t('animal.aria', { name: label }));
    });
    elThemeList.querySelectorAll('.theme-btn').forEach(function (b) {
      const th = THEMES[b.dataset.theme];
      const nm = b.querySelector('.theme-name');
      if (nm) nm.textContent = isKo() ? th.ko : th.en;
      b.setAttribute('aria-label', isKo() ? th.ko : th.en);
    });
  }

  /* Arrow-key navigation inside the radio groups */
  function wireRadioKeys(container, selector) {
    container.addEventListener('keydown', function (e) {
      if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].indexOf(e.key) === -1) return;
      const items = Array.prototype.slice.call(container.querySelectorAll(selector));
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      const dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1;
      const next = items[(idx + dir + items.length) % items.length];
      next.focus();
      next.click();
    });
  }

  /* ============================================================
   * 10. UI: schedule row editor
   * ============================================================ */
  function renderScheduleRows() {
    elScRows.replaceChildren();
    const rows = state.schedule.rows;
    rows.forEach(function (row, i) {
      const div = document.createElement('div');
      div.className = 'row';

      const time = document.createElement('input');
      time.type = 'text';
      time.className = 'row-time';
      time.maxLength = 8;
      time.value = row.time || '';
      time.placeholder = t('schedule.timePh');
      time.setAttribute('aria-label', t('schedule.timeAria', { n: i + 1 }));
      time.spellcheck = false;

      const text = document.createElement('input');
      text.type = 'text';
      text.className = 'row-text';
      text.maxLength = 36;
      text.value = row.text || '';
      text.placeholder = t('schedule.textPh');
      text.setAttribute('aria-label', t('schedule.textAria', { n: i + 1 }));

      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'row-remove';
      rm.textContent = '✕';
      rm.setAttribute('aria-label', t('schedule.removeAria', { n: i + 1 }));
      rm.disabled = rows.length <= 4;

      time.addEventListener('input', function () { row.time = time.value; requestRender(); });
      text.addEventListener('input', function () { row.text = text.value; requestRender(); });
      rm.addEventListener('click', function () {
        if (state.schedule.rows.length <= 4) return;
        state.schedule.rows.splice(i, 1);
        renderScheduleRows();
        requestRender();
      });

      div.append(time, text, rm);
      elScRows.append(div);
    });
    elScAdd.disabled = rows.length >= 6;
  }

  /* ============================================================
   * 11. UI: text fields
   * ============================================================ */
  const FIELD_MAP = [
    ['ntName', 'nametag', 'name'],
    ['ntGroup', 'nametag', 'group'],
    ['ntContact', 'nametag', 'contact'],
    ['scTitle', 'schedule', 'title'],
    ['rwName', 'reward', 'name'],
    ['rwGoal', 'reward', 'goal'],
    ['rwReward', 'reward', 'reward']
  ];

  function wireFields() {
    FIELD_MAP.forEach(function (def) {
      const el = $(def[0]);
      el.addEventListener('input', function () {
        state[def[1]][def[2]] = el.value;
        requestRender();
      });
    });
  }
  function syncInputsFromState() {
    FIELD_MAP.forEach(function (def) {
      const el = $(def[0]);
      el.value = state[def[1]][def[2]] || '';
    });
  }

  /* ============================================================
   * 12. UI: tabs
   * ============================================================ */
  const TAB_IDS = { nametag: 'tabNametag', schedule: 'tabSchedule', reward: 'tabReward' };
  const PANEL_IDS = { nametag: 'panelNametag', schedule: 'panelSchedule', reward: 'panelReward' };

  function setTab(tab) {
    if (!TAB_IDS[tab]) return;
    state.tab = tab;
    Object.keys(TAB_IDS).forEach(function (key) {
      const btn = $(TAB_IDS[key]);
      const panel = $(PANEL_IDS[key]);
      const on = key === tab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
      panel.hidden = !on;
    });
    requestRender();
  }

  function wireTabs() {
    Object.keys(TAB_IDS).forEach(function (key) {
      const btn = $(TAB_IDS[key]);
      btn.addEventListener('click', function () { setTab(key); });
      btn.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const order = ['nametag', 'schedule', 'reward'];
        const idx = order.indexOf(state.tab);
        const next = order[(idx + (e.key === 'ArrowRight' ? 1 : -1) + order.length) % order.length];
        setTab(next);
        $(TAB_IDS[next]).focus();
      });
    });
  }

  /* ============================================================
   * 13. UI: language
   * ============================================================ */
  function setMeta(attr, name, content) {
    const el = document.querySelector('meta[' + attr + '="' + name + '"]');
    if (el) el.setAttribute('content', content);
  }

  function applyLanguage() {
    const lang = state.lang;
    document.documentElement.lang = lang;
    document.title = t('doc.title');
    setMeta('name', 'description', t('doc.desc'));
    setMeta('property', 'og:title', t('og.title'));
    setMeta('property', 'og:description', t('og.desc'));
    setMeta('name', 'twitter:title', t('og.title'));
    setMeta('name', 'twitter:description', t('og.desc'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.placeholder = t(el.dataset.i18nPh);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    updatePickerLabels();
    renderProducts();
  }

  function setLanguage(lang) {
    if (lang === state.lang || !DEFAULTS[lang]) return;
    const old = state.lang;
    const od = DEFAULTS[old], nd = DEFAULTS[lang];

    // Swap values the visitor has not touched yet (still equal to the previous language defaults).
    if (state.nametag.name === od.nametag.name) state.nametag.name = nd.nametag.name;
    if (state.nametag.group === od.nametag.group) state.nametag.group = nd.nametag.group;
    if (state.nametag.contact === od.nametag.contact) state.nametag.contact = nd.nametag.contact;
    if (state.schedule.title === od.schedule.title) state.schedule.title = nd.schedule.title;
    if (JSON.stringify(state.schedule.rows) === JSON.stringify(od.schedule.rows)) state.schedule.rows = clone(nd.schedule.rows);
    if (state.reward.name === od.reward.name) state.reward.name = nd.reward.name;
    if (state.reward.goal === od.reward.goal) state.reward.goal = nd.reward.goal;
    if (state.reward.reward === od.reward.reward) state.reward.reward = nd.reward.reward;

    state.lang = lang;
    applyLanguage();
    syncInputsFromState();
    renderScheduleRows();
    requestRender();
  }

  /* ============================================================
   * 14. Full-version product cards (from links.config.js)
   * ============================================================ */
  function renderProducts() {
    elProductGrid.replaceChildren();
    const products = (LINKS && LINKS.products) || [];
    products.forEach(function (p) {
      const url = p.url || '';
      if (!url || url.indexOf('PLACEHOLDER') === 0) return;
      const ko = isKo();
      const card = document.createElement('article');
      card.className = 'card-item';

      const top = document.createElement('div');
      top.className = 'card-top';
      const thumb = document.createElement('div');
      thumb.className = 'card-thumb';
      const img = document.createElement('img');
      img.src = 'assets/animals/' + (p.animal || 'bear') + '.webp';
      img.alt = '';
      img.loading = 'lazy';
      img.width = 46;
      img.height = 46;
      thumb.append(img);
      top.append(thumb);
      const badgeText = ko ? p.badgeKo : p.badgeEn;
      if (badgeText) {
        const badge = document.createElement('span');
        badge.className = 'card-badge';
        badge.textContent = badgeText;
        top.append(badge);
      }

      const price = document.createElement('span');
      price.className = 'card-price';
      price.textContent = p.price || '';

      const h3 = document.createElement('h3');
      h3.textContent = ko ? p.titleKo : p.titleEn;

      const desc = document.createElement('p');
      desc.textContent = ko ? p.descKo : p.descEn;

      const link = document.createElement('a');
      link.className = 'card-link';
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = t('full.cta');

      card.append(top, price, h3, desc, link);
      elProductGrid.append(card);
    });

    // Kmong link only when a real URL has been set in links.config.js
    const km = (LINKS && LINKS.kmong) || {};
    const kmUrl = km.url || '';
    if (kmUrl && kmUrl.indexOf('PLACEHOLDER') !== 0) {
      elKmongLink.href = kmUrl;
      elKmongLink.textContent = isKo() ? (km.labelKo || '크몽에서 보기 →') : (km.labelEn || 'View on Kmong →');
      elKmongRow.hidden = false;
    } else {
      elKmongRow.hidden = true;
      elKmongLink.removeAttribute('href');
    }
  }

  /* ============================================================
   * 15. Export: PNG download + A4 print
   * ============================================================ */
  function exportFilename() {
    const base = state.tab === 'nametag' ? 'animal-name-tags'
      : state.tab === 'schedule' ? 'animal-schedule'
      : 'animal-reward-chart';
    let who = '';
    if (state.tab === 'nametag') who = safeName(state.nametag.name);
    if (state.tab === 'reward') who = safeName(state.reward.name);
    if (state.tab === 'schedule') who = safeName(state.schedule.title);
    return base + (who ? '-' + who : '') + '.png';
  }

  function downloadPng() {
    const filename = exportFilename();
    canvas.toBlob(function (blob) {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
    }, 'image/png');
  }

  /* The print stylesheet reveals only #sheetCanvas, pinned to the top-left of an A4 page.
     No extra image is generated, so Ctrl+P and the button both print the same sheet. */
  function printSheet() {
    window.print();
  }

  /* ============================================================
   * 16. Init
   * ============================================================ */
  function init() {
    buildAnimalList();
    buildThemeList();
    updatePickerStates();
    wireFields();
    wireTabs();
    wireRadioKeys(elAnimalList, '.animal-btn');
    wireRadioKeys(elThemeList, '.theme-btn');
    renderScheduleRows();
    syncInputsFromState();
    applyLanguage();
    setTab('nametag');

    elScAdd.addEventListener('click', function () {
      if (state.schedule.rows.length >= 6) return;
      state.schedule.rows.push({ time: '', text: '' });
      renderScheduleRows();
      requestRender();
      const inputs = elScRows.querySelectorAll('.row .row-time');
      if (inputs.length) inputs[inputs.length - 1].focus();
    });

    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () { setLanguage(b.dataset.lang); });
    });

    $('btnDownload').addEventListener('click', downloadPng);
    $('btnPrint').addEventListener('click', printSheet);

    // Preload every animal so tab/animal switches draw instantly.
    ANIMAL_IDS.forEach(function (id) { animalImage(id); });

    // Make sure the display font is ready before the first draw (and redraw once it is).
    if (document.fonts && document.fonts.load) {
      document.fonts.load('20px Jua').then(requestRender).catch(function () { requestRender(); });
      if (document.fonts.ready) document.fonts.ready.then(requestRender);
    }
    requestRender();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
