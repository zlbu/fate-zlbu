/* FateLens v3.1 — 탭 전용 코드(지연 로딩: app.js 의 ensureExtras() 가 필요할 때 불러온다)
   · 궁합 · 타로/화투/트럼프 · 결단·전생 · 꿈·징조 · 풍수·택일 · 타로 카드 SVG · 부동산 궁합
   · 첫 화면(사주)과 리포트에 필요 없는 코드라서 app.js 에서 분리했다. */

/* ---------- Premium tarot card artwork (SVG) ---------- */
const ARCANA_EMBLEMS = {
  sun: `<circle cx="32" cy="30" r="9"/><path d="M32 12v4M32 44v4M14 30h4M46 30h4M19 17l3 3M45 17l-3 3M19 43l3-3M45 43l-3-3"/><path d="M14 52h36M32 39v13M26 47l-4 5M38 47l4 5"/>`,
  moon: `<path d="M40 14a12 12 0 1 0 0 20 9 9 0 1 1 0-20z"/><rect x="12" y="32" width="6" height="16"/><rect x="46" y="32" width="6" height="16"/><path d="M12 32l3-3 3 3M46 32l3-3 3 3"/><path d="M28 46l2 4 2-4zM34 52l2 4 2-4z"/>`,
  star: `<path d="M32 12l3.5 10 10 3.5-10 3.5L32 39l-3.5-10-10-3.5 10-3.5z"/><circle cx="13" cy="16" r="1.5"/><circle cx="51" cy="16" r="1.5"/><circle cx="11" cy="36" r="1.5"/><circle cx="53" cy="36" r="1.5"/><path d="M12 50c6-4 10 4 20 0s14 4 20 0M12 57c6-4 10 4 20 0s14 4 20 0"/>`,
  leaf: `<path d="M16 50c0-18 14-30 32-30 0 18-12 30-32 30z"/><path d="M16 50l20-20M24 42c2-4 4-6 8-8M32 34c2-4 4-6 8-8"/><path d="M46 50a5 5 0 1 1-10 0 5 5 0 0 1 10 0z"/>`,
  crown: `<path d="M14 26l4 12 14-12 14 12 4-12-2 18H16z"/><path d="M18 44v10h28V44"/><path d="M24 44v10M32 44v10M40 44v10M14 54h36"/>`,
  pillar: `<path d="M32 12v40"/><path d="M22 20h20M25 28h14M28 36h8"/><circle cx="24" cy="50" r="4"/><path d="M28 50h14"/><path d="M38 46v8M42 46v8"/>`,
  heart: `<circle cx="25" cy="34" r="9"/><circle cx="39" cy="34" r="9"/><circle cx="32" cy="13" r="4"/><path d="M12 18c6 2 8 8 8 12M52 18c-6 2-8 8-8 12"/><path d="M32 22v6"/>`,
  arrow: `<path d="M14 20h36v9H14z"/><path d="M14 20l4-4h28l4 4"/><circle cx="22" cy="24" r="1.2"/><circle cx="32" cy="24" r="1.2"/><circle cx="42" cy="24" r="1.2"/><circle cx="32" cy="46" r="9"/><path d="M32 37v18M23 46h18M26 40l12 12M38 40L26 52"/>`,
  flame: `<path d="M20 14c0-5 8-5 12 0s12 5 12 0-8-5-12 0-12 5-12 0z"/><circle cx="32" cy="40" r="12"/><circle cx="32" cy="40" r="7"/><path d="M28 38h1M35 38h1M29 45c2 2 4 2 6 0"/>`,
  lantern: `<path d="M46 12v42"/><rect x="24" y="26" width="14" height="18" rx="3"/><path d="M28 26v-5h6v5M32 16v5"/><path d="M31 32l1.5 3 3 1.5-3 1.5L31 43l-1.5-5-3-1.5 3-1.5z"/><circle cx="16" cy="20" r="1.5"/><circle cx="13" cy="34" r="1.2"/><circle cx="18" cy="48" r="1.2"/>`,
  wheel: `<circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="10"/><circle cx="32" cy="32" r="3"/><path d="M32 16v32M16 32h32M20.7 20.7l22.6 22.6M43.3 20.7L20.7 43.3"/><path d="M32 8v3M32 53v3M8 32h3M53 32h3"/>`,
  scale: `<path d="M32 12v40M14 52h36"/><path d="M14 24h36"/><path d="M14 24L8 36h12zM50 24l-6 12h12z"/><circle cx="32" cy="12" r="2"/>`,
  eye: `<path d="M32 12v10"/><circle cx="32" cy="26" r="5"/><path d="M32 31v10M24 34h16M32 41l-8 10M32 41l8 10"/>`,
  crescent: `<path d="M44 16a14 14 0 1 1-16 24 11 11 0 1 0 16-24z"/><path d="M14 52C22 32 36 20 50 18c-6 8-10 14-12 22"/><path d="M15 50l6 4"/><circle cx="42" cy="44" r="4"/>`,
  wave: `<path d="M12 24h12l-2 8a4 4 0 0 1-8 0z"/><path d="M40 24h12l-2 8a4 4 0 0 1-8 0z"/><path d="M20 36c4 8 8-4 12 2s8 6 12 0-4-8-12-2"/><path d="M32 12l4 4-4 4-4-4z"/>`,
  diamond: `<path d="M20 24c-4-8-2-14 4-14 2 6 2 10 2 12M44 24c4-8 2-14-4-14-2 6-2 10-2 12"/><path d="M32 22l9 14-11-6-11 6z"/><circle cx="17" cy="44" r="4"/><circle cx="47" cy="44" r="4"/><path d="M21 44h22"/>`,
  bolt: `<rect x="24" y="26" width="16" height="28"/><path d="M22 26h20M24 20h4v6M30 20h4v6M36 20h4v6"/><path d="M44 10l-8 12 6 2-8 12"/><circle cx="19" cy="42" r="1.6"/><circle cx="45" cy="46" r="1.6"/>`,
  bell: `<path d="M14 22l24 12-2 8-24-12z"/><rect x="38" y="32" width="10" height="18" rx="2"/><path d="M20 44v8M18 52h4"/><path d="M32 10v5M22 11l1 4M44 12l-2 4"/>`,
  globe: `<path d="M32 14c-8 4-12 12-12 20s4 16 12 20c8-4 12-12 12-20s-4-16-12-20z"/><ellipse cx="32" cy="34" rx="7" ry="20"/><circle cx="32" cy="34" r="4"/><circle cx="12" cy="14" r="2.5"/><path d="M50 12a3 3 0 1 0 0 6 2.4 2.4 0 1 1 0-6z"/><circle cx="14" cy="54" r="2.5"/><path d="M46 54l4-4 4 4-4 4z"/>`
};
const CARD_SYM_ORDER = ['sun','moon','star','leaf','crown','pillar','heart','arrow','flame','lantern','wheel','scale','eye','crescent','wave','diamond','bolt','bell','globe'];

function sparklePath(cx, cy, r) {
  return `M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r} Z`;
}
function cardNameLinesFor(card) {
  const nm = cardName(card).trim();
  if (lang === 'ko') {
    if (nm.length <= 5) return [nm];
    if (nm.indexOf(' ') > 0) {
      const i = nm.indexOf(' ');
      return [nm.slice(0, i), nm.slice(i + 1)];
    }
    const mid = Math.ceil(nm.length / 2);
    return [nm.slice(0, mid), nm.slice(mid)];
  }
  const words = nm.split(' ');
  if (nm.length <= 11 || words.length === 1) return [nm];
  let best = 0;
  for (let i = 1; i < words.length; i++) {
    if (Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length) <
        Math.abs(words.slice(0, best).join(' ').length - words.slice(best).join(' ').length)) best = i;
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}
/* v2.9 — 타로 앞면: 빈티지 라이더-웨이트풍 실물 일러스트(tarot/major-00..21.webp)를
   기존 골드 프레임 안에 넣는다. 역방향이면 일러스트만 rotate(180) — 이름·번호는 읽히게 둔다. */
function tarotFrontSvg(card, rev) {
  const lines = cardNameLinesFor(card);
  const nameFont = lang === 'ko'
    ? (lines.length === 1 ? (cardName(card).length >= 5 ? 9.4 : 10.6) : 8.6)
    : (lines.length === 1 ? (lines[0].length > 10 ? 8.4 : 9.4) : 8.2);
  const nameFontFamily = lang === 'ko' ? "Hahmlet, Georgia, 'Noto Serif KR', serif" : "Georgia, 'Times New Roman', serif";
  const tstroke = 'paint-order="stroke" stroke="#081120" stroke-width="2.4" stroke-linejoin="round"';
  const nameSvg = lines.length === 1
    ? `<text x="60" y="171" text-anchor="middle" font-family="${nameFontFamily}" font-size="${nameFont}" font-weight="700" letter-spacing="${lang === 'ko' ? 0.8 : 0.4}" fill="#f6e2ae" ${tstroke}>${escapeHtml(lines[0])}</text>`
    : `<text x="60" y="163.5" text-anchor="middle" font-family="${nameFontFamily}" font-size="${nameFont}" font-weight="700" letter-spacing="${lang === 'ko' ? 0.8 : 0.4}" fill="#f6e2ae" ${tstroke}>${escapeHtml(lines[0])}</text>` +
      `<text x="60" y="173" text-anchor="middle" font-family="${nameFontFamily}" font-size="${nameFont}" font-weight="700" letter-spacing="${lang === 'ko' ? 0.8 : 0.4}" fill="#f6e2ae" ${tstroke}>${escapeHtml(lines[1])}</text>`;
  const numeral = card.num === '0' ? '0' : card.num;
  const rot = rev ? ' transform="rotate(180 60 90)"' : '';
  const clipId = 'tcimg-' + card.id + (rev ? 'r' : 'u');
  const src = 'assets/cards/tarot/major-' + v28Pad2(card.id) + '.webp';
  return `<svg viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(cardName(card))}${rev ? ' ' + (lang === 'ko' ? '역방향' : 'Reversed') : ''}" preserveAspectRatio="xMidYMid meet">
  <defs><clipPath id="${clipId}"><rect x="5" y="5" width="110" height="170" rx="6"/></clipPath></defs>
  <rect x="0" y="0" width="120" height="180" rx="10" fill="#0c1930"/>
  <g clip-path="url(#${clipId})">
    <g${rot}><image href="${src}" x="5" y="5" width="110" height="170" preserveAspectRatio="xMidYMid slice"/></g>
  </g>
  <rect x="2.2" y="2.2" width="115.6" height="175.6" rx="9" fill="none" stroke="#e1c17e" stroke-width="1.6"/>
  <rect x="5" y="5" width="110" height="170" rx="6" fill="none" stroke="#e1c17e" stroke-opacity="0.85" stroke-width="0.9"/>
  <g fill="#e1c17e" opacity="0.9">
    <path d="${sparklePath(11.5, 11.5, 2.2)}"/><path d="${sparklePath(108.5, 11.5, 2.2)}"/>
    <path d="${sparklePath(11.5, 168.5, 2.2)}"/><path d="${sparklePath(108.5, 168.5, 2.2)}"/>
  </g>
  <rect x="6" y="6" width="21" height="13" rx="3.2" fill="#081120" fill-opacity="0.82"/>
  <text x="16.5" y="15.6" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="8.8" font-weight="700" letter-spacing="0.6" fill="#f0d79e">${numeral}</text>
  ${nameSvg}
</svg>`;
}
function tarotBackSvg() {
  let petals = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * 45) * Math.PI / 180;
    const x1 = 60 + Math.cos(a) * 10, y1 = 90 + Math.sin(a) * 10;
    const x2 = 60 + Math.cos(a) * 26, y2 = 90 + Math.sin(a) * 26;
    petals += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
  }
  let dots = '';
  for (let i = 0; i < 8; i++) {
    const a = ((i * 45) + 22.5) * Math.PI / 180;
    dots += `<circle cx="${(60 + Math.cos(a) * 30).toFixed(1)}" cy="${(90 + Math.sin(a) * 30).toFixed(1)}" r="1.1"/>`;
  }
  return `<svg viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
  <rect x="0" y="0" width="120" height="180" rx="10" fill="#0c1a30"/>
  <rect x="0" y="0" width="120" height="180" rx="10" fill="#1a3055" opacity="0.5"/>
  <circle cx="60" cy="90" r="46" fill="#e1c17e" opacity="0.05"/>
  <rect x="3" y="3" width="114" height="174" rx="9" fill="none" stroke="#e1c17e" stroke-width="1.5"/>
  <rect x="8.5" y="8.5" width="103" height="163" rx="5.5" fill="none" stroke="#e1c17e" stroke-opacity="0.6" stroke-width="0.75"/>
  <g fill="none" stroke="#e1c17e" stroke-width="0.9" stroke-opacity="0.85">
    <path d="M16 30a14 14 0 0 1 14-14"/><path d="M104 30a14 14 0 0 0-14-14"/>
    <path d="M16 150a14 14 0 0 0 14 14"/><path d="M104 150a14 14 0 0 1-14 14"/>
    <path d="M16 18l3 4M104 18l-3 4M16 162l3-4M104 162l-3-4"/>
  </g>
  <g fill="#e1c17e">
    <path d="${sparklePath(60, 20, 3.2)}"/><path d="${sparklePath(60, 160, 3.2)}"/>
    <circle cx="48" cy="20" r="0.9"/><circle cx="72" cy="20" r="0.9"/>
    <circle cx="48" cy="160" r="0.9"/><circle cx="72" cy="160" r="0.9"/>
  </g>
  <g stroke="#e1c17e" fill="none">
    <circle cx="60" cy="90" r="34" stroke-width="1" stroke-opacity="0.9"/>
    <circle cx="60" cy="90" r="30" stroke-width="0.6" stroke-opacity="0.45" stroke-dasharray="1.6 2.6"/>
    <rect x="40" y="70" width="40" height="40" stroke-width="1" stroke-opacity="0.8"/>
    <rect x="40" y="70" width="40" height="40" stroke-width="0.7" stroke-opacity="0.55" transform="rotate(45 60 90)"/>
    <rect x="45" y="75" width="30" height="30" stroke-width="0.7" stroke-opacity="0.5"/>
    <g stroke-width="0.8" stroke-opacity="0.7">${petals}</g>
    <g fill="#e1c17e" stroke="none" opacity="0.85">${dots}</g>
    <circle cx="60" cy="90" r="5.5" fill="#0c1a30" stroke-width="1" stroke-opacity="0.9"/>
    <circle cx="60" cy="90" r="2" fill="#e1c17e" stroke="none"/>
  </g>
</svg>`;
}
function miniCardHtml(card, rev, extraClass) {
  return `<div class="mini-card ${extraClass || ''}">${tarotFrontSvg(card, rev)}</div>`;
}


/* ============================================================
   FateLens v2.4 — 재물 영역 「부동산 · 경매 · 공매 궁합」
   전통 사주 오행(토·금·화·목·수) · 신강/신약 · 용신 · 세운(2026~2030) · 별자리 원소로
   부동산 유형별 적합도(일반매매 / 경매·공매 / 분양·재개발 / 임대수익)와
   입찰·계약·매도 유리 시기, 피할 함정, 연도별 타이밍을 상징적으로 산출한다.
   ※ 문화적 해석이며 투자 권유·수익 보장이 아니다. 허위 정보·영업비밀 기준을 쓰지 않는다.
   ============================================================ */

function withJosa(word, kind) {
  // Korean particle helper for user names / type names (en returns the word as-is)
  if (typeof lang !== 'undefined' && lang !== 'ko') return String(word);
  const w = String(word == null ? '' : word).trim();
  if (!w) return w;
  const code = w.charCodeAt(w.length - 1);
  const hasBatchim = code >= 0xAC00 && code <= 0xD7A3 && ((code - 0xAC00) % 28) > 0;
  const map = { topic: hasBatchim ? '은' : '는', subj: hasBatchim ? '이' : '가', obj: hasBatchim ? '을' : '를' };
  return w + (map[kind] || '');
}

const REALTY_TYPES = [
  { key: 'deal', nameKey: 'realty.type.deal', els: ['earth', 'metal'], gods: ['정재', '정관'], zodiac: { earth: 7, metal: 5, water: 2 } },
  { key: 'auction', nameKey: 'realty.type.auction', els: ['metal', 'water'], gods: ['편재', '정관', '편관'], zodiac: { metal: 8, water: 4, fire: 3, earth: 2 } },
  { key: 'presale', nameKey: 'realty.type.presale', els: ['wood', 'fire'], gods: ['식신', '상관', '편재'], zodiac: { wood: 8, fire: 7, metal: 2 } },
  { key: 'rental', nameKey: 'realty.type.rental', els: ['earth', 'water'], gods: ['정재', '식신'], zodiac: { water: 8, earth: 6, metal: 2 } }
];

function computeRealtyCompat(saju, zodiac) {
  const els = saju.elCount;
  const yong = saju.yongEl;
  const dmEl = STEM_EL[saju.dayStem];
  const strong = saju.strengthKey === 'strong';
  const weak = saju.strengthKey === 'weak';
  const sw = saju.sewoon;
  const zEl = zodiac.elKey;
  const types = REALTY_TYPES.map(t => {
    let sc = 46;
    t.els.forEach(e => {
      sc += Math.min(els[e] || 0, 4) * 4;
      if (e === yong) sc += 9;
      if (e === dmEl) sc += 4;
    });
    if (strong) sc += (t.key === 'auction' || t.key === 'presale') ? 6 : 2;
    else if (weak) sc += (t.key === 'deal' || t.key === 'rental') ? 6 : -2;
    else sc += 2;
    sc += (t.zodiac[zEl] || 0);
    sc += sw.filter(s => t.gods.includes(s.gs) || s.elGood).length * 2;
    if (t.key === 'auction' || t.key === 'presale') sc -= sw.filter(s => s.clash).length * 2;
    sc = Math.max(38, Math.min(96, Math.round(sc)));
    return { key: t.key, nameKey: t.nameKey, score: sc, t };
  });
  const order = REALTY_TYPES.map(t => t.key);
  const sorted = [...types].sort((a, b) => b.score - a.score || order.indexOf(a.key) - order.indexOf(b.key));
  const best = sorted[0], worst = sorted[sorted.length - 1];
  const overall = Math.round(types.reduce((s, t) => s + t.score, 0) / types.length);
  const bestSw = [...sw].sort((a, b) => b.score - a.score)[0];
  const lowSw = [...sw].sort((a, b) => a.score - b.score)[0];
  const clashYears = sw.filter(s => s.clash).map(s => s.yr);
  const now = new Date();
  const monthly = computeMonthly(saju, now.getFullYear(), now.getMonth() + 1);
  const pickMo = (gods, useElGood) => {
    let list = monthly.filter(m => gods.includes(m.gs) || (useElGood && m.elGood)).sort((a, b) => b.score - a.score).slice(0, 2);
    if (!list.length) list = [...monthly].sort((a, b) => b.score - a.score).slice(0, 2);
    return list.sort((a, b) => a.mo - b.mo);
  };
  return {
    els, yong, dmEl, strong, weak, zEl, types, sorted, best, worst, overall, bestSw, lowSw, clashYears,
    bidMos: pickMo(['편재', '정관', '편인'], true),
    contractMos: pickMo(['정재', '정관', '정인'], false),
    sellMos: pickMo(['편재', '정재', '상관'], true)
  };
}

function realtyTypeSentence(tObj, rc, saju, zodiac) {
  const nm = L(S[tObj.nameKey]);
  const zName = L(zodiac.name);
  if (tObj.key === 'deal') {
    if (tObj.score >= 78) return T(`실거주·갈아타기처럼 조건을 꼼꼼히 따지는 거래에 강한 구조입니다. 원국의 토·금 기운과 ${zName}(${L(zodiac.el)})의 현실 감각이 맞물려 시세·등기·세금을 차분히 비교할 수 있습니다.`, `A strong structure for careful buy-and-sell deals such as moving home. Earth and metal energy in your chart plus ${zName} (${L(zodiac.el)}) give steady judgement on prices, registry and taxes.`);
    if (tObj.score >= 64) return T(`일반 매매는 무난한 편입니다. 계약 전 시세·등기·세금을 숫자로 대조하고 서두르지 않으면 실수를 줄일 수 있습니다.`, `Regular sale and purchase is fair. Compare price, registry and tax with numbers and avoid hurrying to cut mistakes.`);
    return T(`일반 매매 적합도는 낮은 편입니다. 충동 매매보다 조건을 세 번 비교하고 현금 여유를 먼저 확인하세요.`, `Regular sale and purchase fits least. Compare terms three times rather than buying on impulse, and check cash reserves first.`);
  }
  if (tObj.key === 'auction') {
    if (tObj.score >= 78) return T(`경매·공매에서 강점이 드는 구조입니다. 금·수 기운이 결단·정산·자금 회수 판단을 도와 권리분석과 입찰가 계산을 차분히 할 수 있습니다.`, `A strong structure for auctions and public sales. Metal and water energy support decisive settling and recovery, so you can work through title analysis and bid maths calmly.`);
    if (tObj.score >= 64) return T(`경매·공매는 무난하나 입찰가 계산과 권리분석을 문서로 확인하며 움직이는 게 안전합니다.`, `Auctions and public sales are fair, but verifying bid maths and title analysis on paper is safer.`);
    return T(`경매·공매는 주의가 필요한 유형입니다.${rc.clashYears.length ? ` 일지 충이 겹치는 해(${rc.clashYears.join(', ')})에는 명도·배당·일정 변동이 커질 수 있어 무리한 입찰은 피하세요.` : ' 권리분석과 명도 비용을 넉넉히 잡고 한도 이내에서만 입찰하세요.'}`, `Auctions and public sales need caution.${rc.clashYears.length ? ` In day-clash years (${rc.clashYears.join(', ')}) eviction, distribution and timing can shift more — avoid aggressive bids.` : ' Budget title analysis and eviction costs generously and bid only within your limit.'}`);
  }
  if (tObj.key === 'presale') {
    if (tObj.score >= 78) return T(`분양·재개발에서 성장 기운이 잘 맞습니다. 목·화 기운이 확장과 기획을 밀어 주어 공개된 사업 절차를 차분히 따라갈 수 있습니다.`, `Growth energy fits presale and redevelopment well. Wood and fire energy push expansion and planning so you can follow public project steps calmly.`);
    if (tObj.score >= 64) return T(`분양·재개발은 무난한 편이나 일정·분양가 변수는 공개된 자료로 반드시 확인하세요.`, `Presale and redevelopment are fair, but check schedule and price variables against public information.`);
    return T(`분양·재개발은 주의가 필요한 유형입니다. 사업 일정과 분양가 변동을 감안해 자금 계획을 넉넉히 잡으세요.`, `Presale and redevelopment need caution. Leave generous room in your cash plan for schedule and price changes.`);
  }
  if (tObj.score >= 78) return T(`임대 수익 운용에 강점이 있습니다. 토·수 기운과 ${rc.strong ? '신강' : (rc.weak ? '신약' : '중화')} 구조가 꾸준한 현금 흐름 관리에 잘 맞습니다.`, `A strong fit for rental income. Earth and water energy with a ${rc.strong ? 'strong' : (rc.weak ? 'weak' : 'balanced')} chart suit steady cash-flow management.`);
  if (tObj.score >= 64) return T(`임대 수익은 무난한 편입니다. 공실·금리 변동을 견딜 비상금을 먼저 두세요.`, `Rental income is fair. Put aside reserves to ride out vacancy and rate swings first.`);
  return T(`임대 수익은 주의가 필요한 유형입니다. 수익률보다 현금 흐름과 공실 리스크를 먼저 따져 보세요.`, `Rental income needs caution. Weigh cash flow and vacancy risk before yield.`);
}

function realtyPitfalls(rc) {
  const out = [];
  if (rc.clashYears.length) out.push(T(`일지 충이 겹치는 해(${rc.clashYears.join(', ')}) — 입찰·계약 일정에 변동이 생기기 쉬우니 한 달 여유를 두고 움직이세요.`, `Day-clash years (${rc.clashYears.join(', ')}) easily shift bid and contract schedules — leave a month of margin.`));
  if ((rc.els.water || 0) <= 1 || rc.worst.key === 'rental') out.push(T('현금 흐름 — 공실·금리 변동을 견딜 수 있도록 6개월 이상 비상금을 떼어 두고 입찰가를 계산하세요.', 'Cash flow — set aside six months of reserves for vacancy or rate swings before you set a bid price.'));
  if ((rc.els.metal || 0) <= 1) out.push(T('문서·권리분석 — 등기부 변동(근저당·가압류·유치권 등)을 전문가와 대조하고 서류 원본을 직접 확인하세요.', 'Documents & title — check registry changes (mortgages, seizures, liens) with a professional and verify original documents yourself.'));
  if (rc.worst.key === 'auction' || rc.clashYears.length >= 2) out.push(T('감정가 과열 — 감정가와 시세·권리·명도 비용을 합친 실제 원가를 숫자로 다시 계산하고, 한도를 넘는 입찰은 피하세요.', 'Overheated appraisals — recalculate the real cost including market price, rights and eviction cost; skip bids above your limit.'));
  if (rc.best.key === 'auction' || rc.worst.key === 'deal') out.push(T('명도·점유 이전 — 점유자·대항력·배당요구 종기일을 확인하고 명도 기간을 일정에 넣으세요.', 'Eviction & possession — check occupants, opposing rights and the distribution deadline, and put the eviction period on your timeline.'));
  if (out.length < 3) out.push(T('분양·재개발 일정 — 사업시행인가·분양가·조합 일정처럼 공개된 절차를 확인하고 진행 상황을 주기적으로 대조하세요.', 'Presale · redevelopment schedule — follow public steps such as project approval, presale price and committee dates, and check progress regularly.'));
  if (out.length < 3) out.push(T('확증 편향 — 사고 싶은 마음이 커질수록 불리한 조건을 먼저 적어 보세요. 결정 전 하루 이상 쉬어가는 것도 방법입니다.', 'Confirmation bias — the more you want it, the more you should write down the unfavourable terms first; sleep on it a day before deciding.'));
  return out.slice(0, 4);
}

function realtyTeaser(rc, zodiac) {
  const bestN = L(S[rc.best.nameKey]), worstN = L(S[rc.worst.nameKey]);
  const zName = L(zodiac.name), zEl = L(zodiac.el);
  const yongName = L(EL_META[rc.yong].name);
  return T(
    `종합 <b>${rc.overall}점</b> — 강점은 「${bestN}」(${rc.best.score}점), 주의는 「${worstN}」(${rc.worst.score}점)입니다. 원국 용신 ${yongName}과 ${zName}(${zEl}) 기운을 기준으로 보면 ${bestN}에 힘이 실리는 구조예요.`,
    `Overall <b>${rc.overall}</b> — strongest is “${bestN}” (${rc.best.score}) and caution is “${worstN}” (${rc.worst.score}). With yong element ${yongName} and ${zName} (${zEl}), the chart leans toward ${bestN}.`
  );
}

function realtyDetailHtml(d, rc) {
  const bestN = L(S[rc.best.nameKey]), worstN = L(S[rc.worst.nameKey]);
  const typeDetails = rc.types.map(t => `<div class="realty-type-detail">
      <div class="rtd-head"><strong>${escapeHtml(L(S[t.nameKey]))}</strong><span>${t.score}${T('점', '')}${t.key === rc.best.key ? ` · ${T('강점', 'Strongest')}` : (t.key === rc.worst.key ? ` · ${T('주의', 'Caution')}` : '')}</span></div>
      <p>${escapeHtml(realtyTypeSentence(t, rc, d.saju, d.zodiac))}</p>
    </div>`).join('');
  const moTxt = list => (list && list.length) ? list.map(m => `${monthMoLabel(m.mo)}(${m.score}${T('점', '')})`).join(' · ') : T('두드러진 달 없음', 'none standout');
  const timingHtml = `
    <p><b>${T('입찰', 'Bidding')}</b> — ${T(`${rc.bestSw.yr}년(${rc.bestSw.score}점) · ${moTxt(rc.bidMos)}. ${bestN}에 힘이 실리는 해이니 권리분석·감정가·명도 비용을 숫자로 다시 확인한 뒤 움직이세요.`, `${rc.bestSw.yr} (${rc.bestSw.score}) · ${moTxt(rc.bidMos)}. Energy gathers in ${bestN} — re-check title analysis, appraisal and eviction cost in numbers before moving.`)}</p>
    <p><b>${T('계약', 'Contract')}</b> — ${T(`${moTxt(rc.contractMos)}. 계약·정산 달에 맞춰 조건을 문서로 확정하고, ${rc.lowSw.yr}년(${rc.lowSw.score}점)처럼 점수가 낮은 해에는 큰 계약을 한 박자 늦추세요.`, `${moTxt(rc.contractMos)}. Lock terms in writing in these contract and settlement months, and delay big contracts one beat in low-score years such as ${rc.lowSw.yr} (${rc.lowSw.score}).`)}</p>
    <p><b>${T('매도', 'Selling')}</b> — ${T(`${moTxt(rc.sellMos)} · ${rc.bestSw.yr}년(${rc.bestSw.score}점). ${withJosa(bestN, 'subj')} 강점인 만큼 ${worstN} 쪽 물건은 먼저 정리하고 강점 유형은 기회 달에 매도를 검토하세요.`, `${moTxt(rc.sellMos)} · ${rc.bestSw.yr} (${rc.bestSw.score}). With ${bestN} strongest, tidy ${worstN} holdings first and consider selling strong-type assets in the opportunity months.`)}</p>`;
  const pitfalls = realtyPitfalls(rc).map(p => `<li>${escapeHtml(p)}</li>`).join('');
  const yearly = d.saju.sewoon.map(sw => {
    let cls = '', text;
    if (sw.clash) {
      cls = 'warn';
      text = T(`일지 충 — 일정·명도·계약 변동이 생기기 쉬워 ${bestN} 실행은 한 달 여유를 두고, ${withJosa(worstN, 'topic')} 보류하세요.`, `Day clash — schedules, eviction and contracts can shift; leave a month of margin for ${bestN} and hold ${worstN}.`);
    } else if (sw.score >= 76) {
      cls = 'good';
      text = T(`확장기 — ${bestN} 중심으로 입찰·계약·매도를 몰아넣기 좋은 해입니다.${sw.elGood ? ' 용신 기운이 들어 회수에 유리합니다.' : ''}`, `Expansion — a good year to concentrate bids, contracts and sales on ${bestN}.${sw.elGood ? ' Yong energy enters — favourable for recovery.' : ''}`);
    } else if (sw.score < 56) {
      cls = 'warn';
      text = T(`조정기 — 큰 입찰·확장은 보류하고 현금을 지키세요. ${withJosa(worstN, 'topic')} 특히 주의가 필요한 해입니다.`, `Adjustment — hold big bids and expansion and protect cash. ${worstN} needs extra caution this year.`);
    } else {
      text = T(`안정기 — ${bestN} 중심으로 소액 검증하고 계약 조건을 다지는 해입니다.`, `Steady — test ${bestN} in small size and firm up contract terms.`);
    }
    return `<div class="realty-year ${cls}"><b>${sw.yr} ${STEMS[sw.ys]}${BR[sw.yb]}</b><span>${sw.score}${T('점', '')} · ${escapeHtml(godName(sw.gs))} — ${escapeHtml(text)}</span></div>`;
  }).join('');
  return `<div class="realty-detail">
    <div class="realty-sec">
      <h5>${T('유형별 상세 해설', 'Type-by-type detail')}</h5>
      ${typeDetails}
    </div>
    <div class="realty-sec">
      <h5>${T('입찰 · 계약 · 매도에 유리한 시기', 'Favourable timing for bidding, contracts and sales')}</h5>
      ${timingHtml}
    </div>
    <div class="realty-sec">
      <h5>${T('피할 함정', 'Pitfalls to avoid')}</h5>
      <ul>${pitfalls}</ul>
    </div>
    <div class="realty-sec">
      <h5>${T('2026~2030 연도별 실전 타이밍', '2026–2030 year-by-year timing')}</h5>
      <div class="realty-year-list">${yearly}</div>
    </div>
  </div>`;
}

function realtyCompatHtml(d) {
  const rc = computeRealtyCompat(d.saju, d.zodiac);
  const full = (typeof isUnlocked === 'function') ? isUnlocked('saju') : (ownerUnlocked || paidActive);
  const bestN = L(S[rc.best.nameKey]), worstN = L(S[rc.worst.nameKey]);
  const rows = rc.types.map(t => {
    const cls = t.key === rc.best.key ? 'top' : (t.key === rc.worst.key ? 'low' : '');
    return `<div class="realty-score-row ${cls}"><span class="rs-name">${escapeHtml(L(S[t.nameKey]))}</span><span class="rs-track"><span class="rs-fill" style="width:${t.score}%"></span></span><span class="rs-val">${t.score}</span></div>`;
  }).join('');
  let bodyHtml;
  if (full) {
    bodyHtml = `<div class="realty-top"><span class="realty-score">${rc.overall}<small>/100</small></span><span class="realty-tags"><span class="realty-tag strong">${escapeHtml(T('강점', 'Strongest'))} · ${escapeHtml(bestN)}</span><span class="realty-tag caution">${escapeHtml(T('주의', 'Caution'))} · ${escapeHtml(worstN)}</span></span></div>
      <p class="realty-teaser">${realtyTeaser(rc, d.zodiac)}</p>
      <div class="realty-scores">${rows}</div>
      ${realtyDetailHtml(d, rc)}`;
  } else {
    const preview = realtyDetailHtml(d, rc);
    bodyHtml = `<div class="realty-top"><span class="realty-score">${rc.overall}<small>/100</small></span><span class="realty-tags"><span class="realty-tag strong">${escapeHtml(T('강점', 'Strongest'))} · ${escapeHtml(bestN)}</span><span class="realty-tag caution">${escapeHtml(T('주의', 'Caution'))} · ${escapeHtml(worstN)}</span></span></div>
      <p class="realty-teaser">${realtyTeaser(rc, d.zodiac)}</p>
      <div class="realty-scores">${rows}</div>
      <div class="paywall-box realty-lock" data-realty-lock="1">
        <div class="paywall-blur" aria-hidden="true">${preview}</div>
        <div class="paywall-overlay">
          <h4>${escapeHtml(T('부동산 · 경매 · 공매 상세 해설', 'Property · auction · public-sale detail'))}</h4>
          <p>${escapeHtml(T('유형별 상세 해설 · 입찰·계약·매도 유리 시기 · 피할 함정 · 2026~2030 연도별 타이밍', 'Type-by-type detail · favourable timing for bids, contracts and sales · pitfalls · 2026–2030 timing'))}</p>
          <button type="button" class="paywall-btn" data-open-paywall>${escapeHtml(T('유료 리포트에서 전체 보기', 'Open in the paid report'))}</button>
          <p class="paywall-rate">${escapeHtml(T('단건 1,900원 · 결제 즉시 열림', '₩1,900 once · unlocks instantly'))}</p>
        </div>
      </div>`;
  }
  return `<div class="realty-box" data-realty="1">
    <div class="realty-head">
      <h4>🏠 ${escapeHtml(L(S['realty.title']))}${full ? `<span class="realty-paid-tag">${ownerUnlocked ? escapeHtml(T('오너 공개', 'Owner view')) : escapeHtml(T('유료 열람', 'Paid view'))}</span>` : ''}</h4>
      <span class="realty-small">${escapeHtml(L(S['realty.small']))}</span>
    </div>
    ${bodyHtml}
    <p class="realty-disclaimer">${escapeHtml(L(S['realty.disclaimer']))}</p>
    <div class="realty-hub"><a class="hub-link-btn" href="https://zlbu.kr/" target="_blank" rel="noopener">${T('즐부허브 추천경매·강의 보기 →', 'See curated auctions &amp; classes on Zlbu Hub →')}</a></div>
  </div>`;
}


/* ============================================================
   FateLens v2.4 — 궁합 탭 (two-person compatibility)
   본인 & 상대방 이름·생년월일·성별·관계 유형(연인/부부/동업/가족) →
   사주 오행 상생상극 · 일지 합충 · 별자리 원소 · 관계 유형 케미
   무료: 종합 점수 + 4축 + 핵심 3줄(재물·관계·주의점)
   유료/오너: 상세 궁합 해석 + 2026~2030 연도별 실전 타이밍
   ============================================================ */

let compatRel = 'lover';
let compatGender = { a: 'M', b: 'M' };
let compatLast = null;
let compatInited = false;

const COMPAT_RELS = ['lover', 'spouse', 'partner', 'family'];
const COMPAT_GEN = { wood: 'fire', fire: 'earth', earth: 'metal', metal: 'water', water: 'wood' };
const COMPAT_CTRL = { wood: 'earth', earth: 'water', water: 'fire', fire: 'metal', metal: 'wood' };
const COMPAT_BR_COMBINE = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
const COMPAT_BR_HALF = [[1, 9], [2, 6], [8, 0], [11, 3]];
const COMPAT_BR_PUNISH = [[2, 5], [1, 10], [0, 3]];

function compatPairKind(a, b) {
  if (a === b) return 'same';
  if (COMPAT_GEN[a] === b) return 'genAB';
  if (COMPAT_GEN[b] === a) return 'genBA';
  if (COMPAT_CTRL[a] === b) return 'ctrlAB';
  if (COMPAT_CTRL[b] === a) return 'ctrlBA';
  return 'other';
}
function compatBranchKind(a, b) {
  if (a === b) return { key: 'same', delta: 5 };
  if (((a - b + 12) % 12) === 6) return { key: 'clash', delta: -12 };
  if (COMPAT_BR_COMBINE.some(([x, y]) => (a === x && b === y) || (a === y && b === x))) return { key: 'combine', delta: 12 };
  if (COMPAT_BR_HALF.some(([x, y]) => (a === x && b === y) || (a === y && b === x))) return { key: 'half', delta: 8 };
  if (COMPAT_BR_PUNISH.some(([x, y]) => (a === x && b === y) || (a === y && b === x))) return { key: 'punish', delta: -5 };
  return { key: 'none', delta: 0 };
}
function compatElShort(e) { return L(EL_META[e].short); }
function compatElName(e) { return L(EL_META[e].name); }
function compatRelLabel(rel) { return L(S['compat.rel.' + rel]); }
function compatStrengthKey(s) { return s.strengthKey; }
function compatStrengthLabel(s) { return L(STRENGTH_LABEL[s.strengthKey]); }
function compatCounts(counts) {
  return Object.entries(counts).sort((x, y) => y[1] - x[1]).map(([e, v]) => `${compatElShort(e)} ${v}`).join(' · ');
}
function compatGrade(overall) {
  if (overall >= 85) return { ko: '천생 궁합', en: 'Exceptional match' };
  if (overall >= 72) return { ko: '잘 맞는 궁합', en: 'Good match' };
  if (overall >= 60) return { ko: '무난한 궁합', en: 'Steady match' };
  return { ko: '노력이 필요한 궁합', en: 'Needs care' };
}

function computeCompat(a, b, rel) {
  const sajuA = calcSaju(a.dateStr, 'unknown', a.gender);
  const sajuB = calcSaju(b.dateStr, 'unknown', b.gender);
  const zA = getZodiac(sajuA.m, sajuA.d), zB = getZodiac(sajuB.m, sajuB.d);
  const elA = STEM_EL[sajuA.dayStem], elB = STEM_EL[sajuB.dayStem];
  const kind = compatPairKind(elA, elB);

  let elScore = 60;
  if (kind === 'genAB' || kind === 'genBA') elScore += 10;
  else if (kind === 'same') elScore += 5;
  else elScore -= 8;
  const entriesA = Object.entries(sajuA.elCount).sort((x, y) => y[1] - x[1]);
  const entriesB = Object.entries(sajuB.elCount).sort((x, y) => y[1] - x[1]);
  const domA = entriesA[0][0], domB = entriesB[0][0];
  const topA = entriesA.slice(0, 2).map(x => x[0]);
  const topB = entriesB.slice(0, 2).map(x => x[0]);
  const aYongInB = sajuB.elCount[sajuA.yongEl] || 0;
  const bYongInA = sajuA.elCount[sajuB.yongEl] || 0;
  if (aYongInB >= 1) elScore += 8;
  if (bYongInA >= 1) elScore += 8;
  const overlap = topA.filter(e => topB.includes(e)).length;
  elScore += overlap * 2;
  elScore = Math.max(38, Math.min(96, Math.round(elScore)));

  const br = compatBranchKind(sajuA.dayBr, sajuB.dayBr);
  const brScore = Math.max(38, Math.min(96, 62 + br.delta));

  const zKind = compatPairKind(zA.elKey, zB.elKey);
  const zScore = Math.max(38, Math.min(96, 62 + (zKind === 'same' ? 6 : ((zKind === 'genAB' || zKind === 'genBA') ? 10 : -6))));

  let fit = 62;
  if (rel === 'partner') {
    if (kind === 'genAB' || kind === 'genBA') fit += 10; else if (kind === 'same') fit += 2; else fit -= 8;
    if (br.key === 'combine') fit += 6; else if (br.key === 'half') fit += 4; else if (br.key === 'clash') fit -= 8;
    if (zKind === 'genAB' || zKind === 'genBA') fit += 4;
  } else if (rel === 'lover') {
    if (br.key === 'combine') fit += 12; else if (br.key === 'half') fit += 8; else if (br.key === 'clash') fit -= 10; else if (br.key === 'same') fit += 4;
    if (kind === 'genAB' || kind === 'genBA') fit += 7; else if (kind === 'ctrlAB' || kind === 'ctrlBA') fit -= 5;
    if (zKind === 'genAB' || zKind === 'genBA') fit += 6; else if (zKind === 'same') fit += 4;
  } else if (rel === 'spouse') {
    if (kind === 'genAB' || kind === 'genBA') fit += 8; else if (kind === 'same') fit += 5; else fit -= 6;
    if (br.key === 'combine') fit += 10; else if (br.key === 'half') fit += 6; else if (br.key === 'clash') fit -= 8;
    if (zKind === 'genAB' || zKind === 'genBA') fit += 5; else if (zKind === 'ctrlAB' || zKind === 'ctrlBA') fit -= 4;
  } else {
    if (kind === 'genAB' || kind === 'genBA') fit += 6; else if (kind === 'same') fit += 6; else fit -= 4;
    if (br.key === 'combine') fit += 6; else if (br.key === 'half') fit += 4; else if (br.key === 'clash') fit -= 6;
    if (zKind === 'same') fit += 5; else if (zKind === 'genAB' || zKind === 'genBA') fit += 4;
  }
  fit = Math.max(40, Math.min(96, Math.round(fit)));
  const overall = Math.max(35, Math.min(97, Math.round(elScore * 0.35 + brScore * 0.30 + zScore * 0.20 + fit * 0.15)));
  return { sajuA, sajuB, zA, zB, elA, elB, kind, domA, domB, topA, topB, aYongInB, bYongInA, elScore, br, brScore, zKind, zScore, fit, overall, rel };
}

/* ---------- core 3 lines (free) ---------- */
function compatWealthLine(cc, nA, nB, rel) {
  const eA = compatElShort(cc.elA), eB = compatElShort(cc.elB);
  let core;
  if (cc.kind === 'genAB') core = T(`${nA}의 ${eA} 기운이 ${nB}의 ${eB}를 생(生)해 주는 구조 — ${withJosa(nA, 'subj')} 기회를 열고 ${withJosa(nB, 'subj')} 현실로 정리하는 역할 분담이 수입에 유리합니다.`, `${nA}’s ${eA} generates ${nB}’s ${eB} — ${nA} opens opportunities while ${nB} turns them into reality, a split that suits income.`);
  else if (cc.kind === 'genBA') core = T(`${nB}의 ${eB} 기운이 ${nA}의 ${eA}를 생(生)해 주는 구조 — ${withJosa(nB, 'subj')} 기회를 열고 ${withJosa(nA, 'subj')} 현실로 정리하는 역할 분담이 수입에 유리합니다.`, `${nB}’s ${eB} generates ${nA}’s ${eA} — ${nB} opens opportunities while ${nA} turns them into reality, a split that suits income.`);
  else if (cc.kind === 'same') core = T(`두 사람 모두 ${eA} 기운 — 버는 방식과 소비 기준이 비슷해 공동 재정은 빠르지만, 한쪽으로 쏠리지 않게 적립 비율을 정해 두세요.`, `Both share ${eA} energy — earning and spending habits are alike, so shared finances move fast, but fix a savings ratio so neither side carries the load alone.`);
  else if (cc.kind === 'ctrlAB') core = T(`${nA}의 ${eA}가 ${nB}의 ${eB}를 귀(克)하는 구조 — 재정 결정에서 ${nA}의 속도가 앞서므로 큰 지출은 합의 창구를 하나 두는 게 좋습니다.`, `${nA}’s ${eA} controls ${nB}’s ${eB} — ${nA} moves faster on money decisions, so set one joint approval point for big spending.`);
  else core = T(`${nB}의 ${eB}가 ${nA}의 ${eA}를 귀(克)하는 구조 — 재정 결정에서 ${nB}의 속도가 앞서므로 큰 지출은 합의 창구를 하나 두는 게 좋습니다.`, `${nB}’s ${eB} controls ${nA}’s ${eA} — ${nB} moves faster on money decisions, so set one joint approval point for big spending.`);
  const sA = cc.sajuA.strengthKey, sB = cc.sajuB.strengthKey;
  let extra;
  if (sA === 'strong' && sB !== 'strong') extra = T(` 원국은 ${withJosa(nA, 'subj')} 신강하고 ${withJosa(nB, 'subj')} ${compatStrengthLabel(cc.sajuB)}이어서 ${withJosa(nA, 'subj')} 판을 키우고 ${withJosa(nB, 'subj')} 수비를 맡는 구도가 안정적입니다.`, ` ${nA} is strong and ${nB} is ${compatStrengthLabel(cc.sajuB)}, so ${nA} pushing and ${nB} guarding is the steadier split.`);
  else if (sB === 'strong' && sA !== 'strong') extra = T(` 원국은 ${withJosa(nB, 'subj')} 신강하고 ${withJosa(nA, 'subj')} ${compatStrengthLabel(cc.sajuA)}이어서 ${withJosa(nB, 'subj')} 판을 키우고 ${withJosa(nA, 'subj')} 수비를 맡는 구도가 안정적입니다.`, ` ${nB} is strong and ${nA} is ${compatStrengthLabel(cc.sajuA)}, so ${nB} pushing and ${nA} guarding is the steadier split.`);
  else extra = T(` 두 원국이 비슷한 강약이어서 큰 결정은 서로 한 번씩 되물으며 속도를 맞추는 게 좋습니다.`, ` Your charts have similar strength, so check big decisions with each other once before moving.`);
  const tail = rel === 'partner'
    ? T(' 동업이라면 역할·지분·정산 주기를 계약서로 먼저 못 박으세요.', ' For business partners, write roles, equity and settlement cycles into the contract first.')
    : rel === 'spouse'
      ? T(' 부부라면 공동 지출 기준과 큰 지출의 합의선을 정해 두세요.', ' For a married couple, fix a shared-spending budget and a threshold for big purchases.')
      : rel === 'family'
        ? T(' 가족이라면 생활비·자산 명의와 역할을 분명히 해 두세요.', ' In a family, make the roles and ownership of living costs and assets explicit.')
        : T(' 연인이라면 데이트·여행 비용의 비율을 미리 이야기해 두면 서운함이 줄어요.', ' For a couple, agreeing the split for dates and trips in advance reduces hurt feelings.');
  return core + extra + tail;
}

function compatRelationLine(cc, nA, nB) {
  const br = cc.br.key;
  const bA = lang === 'ko' ? `${BR[cc.sajuA.dayBr]}(${BR_KR[cc.sajuA.dayBr]})` : BR[cc.sajuA.dayBr];
  const bB = lang === 'ko' ? `${BR[cc.sajuB.dayBr]}(${BR_KR[cc.sajuB.dayBr]})` : BR[cc.sajuB.dayBr];
  let bt;
  if (br === 'combine') bt = T(`일지 ${bA}–${bB}가 육합(六合) — 끌림과 생활 호흡이 맞는 결입니다. 함께 있을 때 서로의 페이스가 편해집니다.`, `Day branches ${bA}–${bB} form a six-combination — attraction and daily rhythm align, and each feels at ease in the other’s pace.`);
  else if (br === 'half') bt = T(`일지 ${bA}–${bB}가 반합(半合) — 자연스럽게 같은 방향으로 모이는 결입니다. 공동 목표가 있을 때 힘이 배가 됩니다.`, `Day branches ${bA}–${bB} form a half-combination — you naturally move in the same direction, and a shared goal doubles the force.`);
  else if (br === 'same') bt = T(`일지가 같은 ${bA} — 리듬과 고집이 비슷한 결입니다. 서로의 빈칸을 알기에 편하지만 고집이 겹칠 때는 한 박자 쉬어가세요.`, `Same day branch ${bA} — similar rhythm and stubbornness; you know each other’s gaps, but pause a beat when wills collide.`);
  else if (br === 'clash') bt = T(`일지 ${bA}–${bB}는 충(冲) — 생활 리듬과 습관의 차이가 큰 결입니다. 다름을 인정하고 규칙을 정하면 오히려 서로를 보완합니다.`, `Day branches ${bA}–${bB} clash — daily rhythms and habits differ widely; accept the difference and set rules, and you complement each other.`);
  else if (br === 'punish') bt = T(`일지 ${bA}–${bB}는 형(刑) — 서로의 예민한 부분을 건드리기 쉬운 결입니다. 말투와 경계를 분명히 하세요.`, `Day branches ${bA}–${bB} form a punishment — you easily touch each other’s sore spots; keep tone and boundaries clear.`);
  else bt = T(`일지 ${bA}–${bB}는 특이한 합·충이 없는 결 — 무난하고 안정적이며 관계는 쌓는 만큼 깊어집니다.`, `Day branches ${bA}–${bB} show no notable clash or combination — steady and stable; the bond deepens as it builds.`);
  const zA = `${L(cc.zA.name)}(${L(cc.zA.el)})`, zB = `${L(cc.zB.name)}(${L(cc.zB.el)})`;
  let zt;
  if (cc.zKind === 'same') zt = T(`별자리 ${zA} × ${zB} — 같은 원소로 공감대가 빠르게 형성됩니다.`, `Zodiac ${zA} × ${zB} — the same element builds rapport quickly.`);
  else if (cc.zKind === 'genAB' || cc.zKind === 'genBA') zt = T(`별자리 ${zA} × ${zB} — 원소가 서로를 보완해 대화가 자연스럽게 이어집니다.`, `Zodiac ${zA} × ${zB} — the elements support each other, so conversation flows naturally.`);
  else zt = T(`별자리 ${zA} × ${zB} — 원소가 서로 긴장 관계라 표현 방식의 차이를 이해하려는 노력이 필요합니다.`, `Zodiac ${zA} × ${zB} — the elements are in tension, so effort to understand different ways of expressing is needed.`);
  return bt + ' ' + zt;
}

function compatCautionLine(cc, nA, nB, rel) {
  const scores = [
    { k: 'element', v: cc.elScore },
    { k: 'branch', v: cc.brScore },
    { k: 'zodiac', v: cc.zScore },
    { k: 'type', v: cc.fit }
  ].sort((x, y) => x.v - y.v);
  const worst = scores[0].k;
  let core;
  if (worst === 'element') core = T('오행 상생상극이 가장 약한 축 — 의사 결정 속도가 다를 때 감정이 상하기 쉬우니 결론보다 배경을 먼저 설명하세요.', 'The five-element flow is the weakest axis — when decision speeds differ feelings bruise easily, so explain the background before the conclusion.');
  else if (worst === 'branch') {
    if (cc.br.key === 'clash') core = T('일지 충이 가장 약한 축 — 약속·시간·생활 습관에서 마찰이 나기 쉬워요. 큰 돈·중요한 일정은 문자나 문서로 남기세요.', 'The day-branch clash is the weakest axis — friction over promises, time and habits is likely; put big money and key schedules in writing.');
    else if (cc.br.key === 'punish') core = T('일지 형이 가장 약한 축 — 서로의 선을 넘기 쉬운 결이니 말투와 경계를 분명히 하세요.', 'The day-branch punishment is the weakest axis — you cross lines easily, so keep tone and boundaries clear.');
    else core = T('일지 관계가 가장 약한 축 — 생활 리듬 차이를 규칙으로 정하면 오히려 보완이 됩니다.', 'The day-branch axis is the weakest — setting rules for different daily rhythms turns it into balance.');
  } else if (worst === 'zodiac') core = T('별자리 원소가 가장 약한 축 — 기대하는 표현 방식이 달라 오해가 생기기 쉬워요. 좋아하는 표현(말·시간·선물)을 직접 물어보세요.', 'Zodiac elements are the weakest axis — differing expectations of expression cause misunderstandings; ask directly what kind of care each prefers.');
  else core = T('관계 유형에 따른 기대치가 가장 약한 축 — 서로 역할과 기대를 말로 확인하지 않으면 서운함이 쌓이기 쉬워요.', 'Expectations from the relationship type are the weakest axis — unspoken roles pile up hurt feelings, so check expectations out loud.');
  const tail = rel === 'partner'
    ? T(' 동업이면 감정보다 계약서·정산 주기·의사결정 규칙을 먼저 문서화하세요.', ' For business partners, document contracts, settlement cycles and decision rules before feelings.')
    : rel === 'spouse'
      ? T(' 부부라면 생활비 비율과 큰 지출 기준선을 정해 두세요.', ' For a married couple, set the living-cost split and a threshold for big spending.')
      : rel === 'family'
        ? T(' 가족이라면 역할과 경계를 분명히 하면 서운함이 줄어듭니다.', ' In a family, clear roles and boundaries reduce hurt feelings.')
        : T(' 연인이라면 연락 빈도·약속 시간의 기대치를 솔직히 맞춰 보세요.', ' For a couple, be honest about expectations on reply frequency and punctuality.');
  return core + tail;
}

/* ---------- detailed reading (paid / owner) ---------- */
function compatDetailSections(cc, nA, nB, rel) {
  const sA = cc.sajuA, sB = cc.sajuB;
  const eA = compatElShort(cc.elA), eB = compatElShort(cc.elB);
  const dmA = L(DAY_MASTER_INFO[sA.dayStem].name), dmB = L(DAY_MASTER_INFO[sB.dayStem].name);
  const yA = compatElName(sA.yongEl), yB = compatElName(sB.yongEl);

  /* 1. 오행 상생상극 상세 */
  let relTxt;
  if (cc.kind === 'genAB') relTxt = T(`일간 기준으로 ${nA}의 ${eA}가 ${nB}의 ${eB}를 생(生)해 주는 상생 관계입니다. ${withJosa(nA, 'subj')} 먼저 기회를 만들고 ${withJosa(nB, 'subj')} 그것을 현실로 정리할 때 흐름이 매끄럽습니다.`, `By day master, ${nA}’s ${eA} generates ${nB}’s ${eB} — a supportive flow. It moves smoothly when ${nA} opens the opportunity and ${nB} grounds it in reality.`);
  else if (cc.kind === 'genBA') relTxt = T(`일간 기준으로 ${nB}의 ${eB}가 ${nA}의 ${eA}를 생(生)해 주는 상생 관계입니다. ${withJosa(nB, 'subj')} 먼저 기회를 만들고 ${withJosa(nA, 'subj')} 그것을 현실로 정리할 때 흐름이 매끄럽습니다.`, `By day master, ${nB}’s ${eB} generates ${nA}’s ${eA} — a supportive flow. It moves smoothly when ${nB} opens the opportunity and ${nA} grounds it in reality.`);
  else if (cc.kind === 'same') relTxt = T(`두 사람의 일간이 모두 ${eA} 기운입니다. 비슷한 방식으로 생각하고 움직여 합이 빠르지만, 같은 약점도 겹칠 수 있어 한쪽이 다른 시각을 일부러 챙겨 주면 좋습니다.`, `Both day masters share ${eA} energy. You think and move alike, so alignment is quick — but the same weak spots overlap, so one side should deliberately bring in a different view.`);
  else if (cc.kind === 'ctrlAB') relTxt = T(`일간 기준으로 ${nA}의 ${eA}가 ${nB}의 ${eB}를 귀(克)하는 상극 관계입니다. ${withJosa(nA, 'subj')} 주도권을 잡기 쉬우므로 ${nB}의 속도와 의견을 일부러 확인하는 습관이 균형을 만듭니다.`, `By day master, ${nA}’s ${eA} controls ${nB}’s ${eB}. ${nA} tends to take the lead, so deliberately checking ${nB}’s pace and opinion restores balance.`);
  else relTxt = T(`일간 기준으로 ${nB}의 ${eB}가 ${nA}의 ${eA}를 귀(克)하는 상극 관계입니다. ${withJosa(nB, 'subj')} 주도권을 잡기 쉬우므로 ${nA}의 속도와 의견을 일부러 확인하는 습관이 균형을 만듭니다.`, `By day master, ${nB}’s ${eB} controls ${nA}’s ${eA}. ${nB} tends to take the lead, so deliberately checking ${nA}’s pace and opinion restores balance.`);
  const yongTxt = T(`${nA}의 용신은 ${yA}이고 그 기운이 ${nB} 원국에 ${cc.aYongInB}개 들어 있습니다. ${nB}의 용신은 ${yB}이고 ${nA} 원국에 ${cc.bYongInA}개 있습니다. ${cc.aYongInB >= 1 ? `${nA}에게 ${withJosa(nB, 'topic')} 부족한 기운을 채워 주는 사람입니다.` : `${nA}에게 ${withJosa(nB, 'topic')} 용신을 직접 채워 주진 않으니 ${withJosa(nA, 'subj')} ${yA} 활동·색·방향을 스스로 챙기면 좋습니다.`} ${cc.bYongInA >= 1 ? `${nB}에게 ${withJosa(nA, 'topic')} 부족한 기운을 채워 주는 사람입니다.` : `${nB}에게 ${withJosa(nA, 'topic')} 용신을 직접 채워 주진 않으니 ${withJosa(nB, 'subj')} ${yB} 활동·색·방향을 스스로 챙기면 좋습니다.`}`, `${nA}’s yong element is ${yA}, and ${nB}’s chart holds ${cc.aYongInB} of it; ${nB}’s yong element is ${yB}, and ${nA}’s chart holds ${cc.bYongInA}. ${cc.aYongInB >= 1 ? `${nB} fills what ${nA} lacks.` : `${nB} does not directly supply ${nA}’s yong, so ${nA} should keep up ${yA} activities, colours and directions.`} ${cc.bYongInA >= 1 ? `${nA} fills what ${nB} lacks.` : `${nA} does not directly supply ${nB}’s yong, so ${nB} should keep up ${yB} activities, colours and directions.`}`);
  const element = `<p>${escapeHtml(`${nA}: ${T('일간', 'Day master')} ${dmA} · ${T('원국 오행', 'natal elements')} ${compatCounts(sA.elCount)} · ${compatStrengthLabel(sA)} · ${T('용신', 'Yong element')} ${yA}`)}</p>
    <p>${escapeHtml(`${nB}: ${T('일간', 'Day master')} ${dmB} · ${T('원국 오행', 'natal elements')} ${compatCounts(sB.elCount)} · ${compatStrengthLabel(sB)} · ${T('용신', 'Yong element')} ${yB}`)}</p>
    <p>${escapeHtml(relTxt)}</p>
    <p>${escapeHtml(yongTxt)}</p>`;

  /* 2. 일지 합충 상세 */
  const bA = lang === 'ko' ? `${BR[sA.dayBr]}(${BR_KR[sA.dayBr]})` : BR[sA.dayBr];
  const bB = lang === 'ko' ? `${BR[sB.dayBr]}(${BR_KR[sB.dayBr]})` : BR[sB.dayBr];
  const brDetail = {
    combine: T(`일지가 육합(六合)입니다. 끌림과 생활 궁합이 좋은 결로, 함께 계획을 세우면 속도가 나고 한 사람이 지칠 때 다른 사람이 채워 줍니다. 다만 두 사람 다 참는 쪽으로 기울지 않게 불편한 말은 일주일에 한 번은 꺼내 놓으세요.`, `The day branches form a six-combination: strong attraction and everyday harmony. Plans move fast together and one fills in when the other tires — but do not let both only endure; air one uncomfortable point a week.`),
    half: T(`일지가 반합(半合)입니다. 자연스럽게 같은 방향으로 모이는 결로, 공동 목표(여행·저축·사업)를 하나 정해 두면 관계가 오래 안정됩니다.`, `The day branches form a half-combination: you naturally gather in the same direction. Set one shared goal — a trip, savings, a project — and the bond stays steady for long.`),
    same: T(`일지가 같은 ${bA}입니다. 서로의 빈칸을 알기에 편하지만 고집이 겹치면 길게 다툽니다. 의견이 갈리면 한 번씩 양보 순서를 정하세요.`, `Same day branch ${bA}. You understand each other’s gaps, but overlapping stubbornness makes long arguments. When views split, take turns yielding.`),
    clash: T(`일지가 충(冲)입니다. 수면·청소·지출 같은 생활 습관이 다를 수 있어요. 규칙을 정하면 오히려 서로를 보완하는 결이니, 다름을 고치려 하기보다 역할을 나누세요.`, `The day branches clash: habits like sleep, tidiness and spending may differ. With rules you complement each other — divide roles rather than trying to fix the difference.`),
    punish: T(`일지가 형(刑)입니다. 서로의 예민한 지점을 모르고 건드리기 쉬워요. 말투와 경계를 미리 합의해 두면 마찰이 크게 줄어듭니다.`, `The day branches form a punishment: you easily touch sore spots unknowingly. Agree on tone and boundaries beforehand and friction drops sharply.`),
    none: T(`일지에 특이한 합·충이 없습니다. 강한 끌림도 강한 충돌도 없어 관계는 쌓는 만큼 깊어집니다. 작은 약속을 꾸준히 지키는 것이 가장 좋은 처방입니다.`, `No notable combination or clash: neither strong pull nor strong clash, so the bond deepens as it is built. Keeping small promises steadily is the best remedy.`)
  }[cc.br.key];
  const branch = `<p>${escapeHtml(T(`${nA}의 일지 ${bA} · ${nB}의 일지 ${bB}.`, `${nA}: day branch ${bA} · ${nB}: day branch ${bB}.`))}</p><p>${escapeHtml(brDetail)}</p>`;

  /* 3. 별자리 원소 케미 */
  const zDetail = cc.zKind === 'same'
    ? T(`같은 원소 — 비슷한 방식으로 세상을 읽어 말이 통합니다. 장점뿐 아니라 맹점도 겹치니 그 부분은 서로 다른 사람에게서 보완하세요.`, `Same element — you read the world alike and understand each other quickly. Strengths and blind spots overlap, so bring in other people for what both miss.`)
    : (cc.zKind === 'genAB' || cc.zKind === 'genBA'
      ? T(`상생 원소 — 한쪽이 아이디어를 내면 다른 쪽이 현실로 옮기는 흐름이 자연스럽습니다.`, `Generating elements — one brings ideas and the other moves them into reality naturally.`)
      : T(`상극 원소 — 서로의 방식이 달라 긴장이 생기지만, 그 긴장이 균형을 잡아 주기도 합니다. 상대의 속도를 존중하세요.`, `Opposing elements — different styles create tension, but that tension also brings balance. Respect each other’s pace.`));
  const zodiac = `<p>${escapeHtml(`${nA}: ${L(cc.zA.name)} · ${L(cc.zA.el)} · ${L(cc.zA.ruler)} — ${L(cc.zA.trait)}`)}</p>
    <p>${escapeHtml(`${nB}: ${L(cc.zB.name)} · ${L(cc.zB.el)} · ${L(cc.zB.ruler)} — ${L(cc.zB.trait)}`)}</p>
    <p>${escapeHtml(zDetail)}</p>`;

  /* 4. 관계 유형 맞춤 조언 */
  const typeBullets = {
    lover: [
      T('약속 시간·연락 빈도처럼 서로 다른 기대치를 한 번에 맞춰 두기', 'Agree on expectations like punctuality and reply frequency in one go'),
      T('큰 지출·여행은 예산 상한을 미리 정해 부담을 한쪽에 몰지 않기', 'Set a budget ceiling for big spending and trips so the load does not fall on one side'),
      T('다툼이 길어지면 결론보다 서운함을 먼저 말하고 한 박자 쉬기', 'When an argument drags, say the hurt before the conclusion and pause a beat')
    ],
    spouse: [
      T('생활비 비율·적립·큰 지출 기준선을 숫자로 정해 두기', 'Fix the living-cost split, savings and a threshold for big spending in numbers'),
      T('일·육아·집안일 역할을 주기적으로 점검하기', 'Review roles for work, childcare and housework regularly'),
      T('감정이 올라오면 문자로 남기고 24시간 뒤 다시 이야기하기', 'When feelings rise, write it down and talk again 24 hours later')
    ],
    partner: [
      T('역할·지분·정산 주기·의사결정 규칙을 계약서로 먼저 문서화하기', 'Document roles, equity, settlement cycles and decision rules in the contract first'),
      T('한 명이 출구를 결정할 때는 반대 의견을 기록으로 남기기', 'When one side decides an exit, record the opposing view in writing'),
      T('사업 자금과 생활 자금을 계좌부터 분리하기', 'Separate business money from living money at the account level first')
    ],
    family: [
      T('역할과 경계를 분명히 하고 서운한 일은 바로 말하기', 'Make roles and boundaries clear and say hurt feelings right away'),
      T('생활비·자산 명의를 정리해 두기', 'Sort out ownership of living costs and assets'),
      T('모두가 지친 시기에는 함께 쉬는 시간을 먼저 잡기', 'When everyone is worn out, schedule rest together first')
    ]
  }[rel];
  const typeAdvice = `<ul>${typeBullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`;

  /* 5. 재물 · 역할 분담 */
  const sALab = compatStrengthLabel(sA), sBLab = compatStrengthLabel(sB);
  let roleTxt;
  if (sA === 'strong' && sB !== 'strong') roleTxt = T(`${withJosa(nA, 'topic')} 신강으로 기회를 만들고 밀어붙이는 역할, ${withJosa(nB, 'topic')} ${sBLab}으로 수비와 회수·정산을 맡는 역할이 어울립니다. 큰 투자·지출은 ${withJosa(nB, 'subj')} 기준선을, 판 키우기는 ${withJosa(nA, 'subj')} 맡아 보세요.`, `${nA} is strong — opening and pushing opportunities; ${nB} is ${sBLab} — guarding, collecting and settling. Let ${nB} set the limit on big spending and ${nA} expand the field.`);
  else if (sB === 'strong' && sA !== 'strong') roleTxt = T(`${withJosa(nB, 'topic')} 신강으로 기회를 만들고 밀어붙이는 역할, ${withJosa(nA, 'topic')} ${sALab}으로 수비와 회수·정산을 맡는 역할이 어울립니다. 큰 투자·지출은 ${withJosa(nA, 'subj')} 기준선을, 판 키우기는 ${withJosa(nB, 'subj')} 맡아 보세요.`, `${nB} is strong — opening and pushing opportunities; ${nA} is ${sALab} — guarding, collecting and settling. Let ${nA} set the limit on big spending and ${nB} expand the field.`);
  else roleTxt = T(`두 사람의 강약이 비슷해(${sALab} · ${sBLab}) 역할을 번갈아 맡는 게 좋습니다. 분기마다 재정 담당을 바꾸거나, 수입·지출표를 함께 보는 시간을 정해 두세요.`, `Both charts have similar strength (${sALab} · ${sBLab}), so rotate roles. Swap who manages money each quarter or set a time to review income and spending together.`);
  const moneyTxt = T(`${rel === 'partner' ? '동업이라면 ' : ''}수입이 들어오는 경로와 지출이 새는 지점을 한 장에 적어 보세요. ${cc.kind === 'genAB' || cc.kind === 'genBA' ? '상생 구조는 한쪽이 벌고 다른 쪽이 지키는 분업이 잘 맞습니다.' : (cc.kind === 'same' ? '같은 오행은 소비 성향도 비슷해 함께 쓰면 빠르게 새므로 적립 비율을 먼저 정하세요.' : '상극 구조는 큰 지출에서 속도가 다르므로 합의선을 하나 두세요.')}`, `${rel === 'partner' ? 'For business partners, ' : ''}write on one page where income comes in and where spending leaks. ${cc.kind === 'genAB' || cc.kind === 'genBA' ? 'With a generating flow, one earning and the other keeping fits well.' : (cc.kind === 'same' ? 'With the same element your spending habits are alike, so set a savings ratio first.' : 'With a controlling flow your speeds differ on big spending, so set one approval threshold.')}`);
  const money = `<p>${escapeHtml(roleTxt)}</p><p>${escapeHtml(moneyTxt)}</p>`;

  /* 6. 소통 · 갈등 패턴 */
  const zA = L(cc.zA.name), zB = L(cc.zB.name);
  const talkTxt = T(`${zA}는 ${L(cc.zA.trait).split('.')[0]} ${zB}는 ${L(cc.zB.trait).split('.')[0]} — 갈등이 생기면 결론을 서두르지 말고, 각자 무엇을 서운해했는지 한 가지씩만 말해 보세요. ${cc.br.key === 'clash' ? '일지 충이 있어 감정 충돌이 커질 수 있으니 중요한 대화는 얼굴을 보고, 30분을 넘기지 말고 끊으세요.' : cc.br.key === 'combine' || cc.br.key === 'half' ? '일지 합이 있어 대화를 길게 끌지 않아도 금방 풀리는 편입니다.' : '평소에 작은 이야기를 자주 나누면 큰 갈등을 미리 줄일 수 있습니다.'}`, `${zA} is ${L(cc.zA.trait).split('.')[0]} ${zB} is ${L(cc.zB.trait).split('.')[0]} — when conflict comes, do not rush to a conclusion; each say one thing that hurt. ${cc.br.key === 'clash' ? 'With a day-branch clash, talk face to face and cap tense talks at 30 minutes.' : (cc.br.key === 'combine' || cc.br.key === 'half') ? 'With a day-branch combination, tension usually eases quickly.' : 'Sharing small talk often prevents big conflicts.'}`);
  const talk = `<p>${escapeHtml(talkTxt)}</p>`;

  /* 7. 연도별 실전 타이밍 2026~2030 */
  const yearsHtml = sA.sewoon.map((swA, i) => {
    const swB = sB.sewoon[i];
    const avg = Math.round((swA.score + swB.score) / 2);
    const clashA = swA.clash, clashB = swB.clash;
    let cls = '', txt;
    if (clashA || clashB) {
      cls = 'warn';
      const who = clashA && clashB ? T('두 사람 모두', 'both of you') : (clashA ? nA : nB);
      txt = T(`${who}의 일지 충이 겹칩니다. 이사·큰 지출·중요한 계약은 한 달 여유를 두고, 감정 충돌이 커지기 쉬운 시기입니다.`, `${who} meet a day-branch clash. Leave a month of margin on moves, big spending and key contracts; emotions flare more easily.`);
    } else if (avg >= 76) {
      cls = 'good';
      txt = T(`두 사람 모두 흐름이 좋은 확장기(${avg}점) — 함께하는 계획·동거·공동 프로젝트·계약에 힘을 주기 좋은 해입니다.`, `Both flow well — an expansion year (${avg}). A good year to push shared plans, moving in, joint projects or contracts.`);
    } else if (avg < 56) {
      cls = 'warn';
      txt = T(`조정기(${avg}점) — 큰 결정은 미루고 현금과 생활 리듬을 지키는 해입니다.`, `Adjustment year (${avg}) — defer big decisions and protect cash and daily rhythm.`);
    } else {
      txt = T(`무난한 해(${avg}점) — 중요한 결정보다 관계와 생활 기반을 다지는 해입니다.${(swA.elGood || swB.elGood) ? ' 용신 기운이 들어 회복에 유리합니다.' : ''}`, `A steady year (${avg}) — build the relationship and daily base rather than make big decisions.${(swA.elGood || swB.elGood) ? ' Yong energy enters — favourable for recovery.' : ''}`);
    }
    return `<div class="compat-year ${cls}"><b>${swA.yr}</b><span>${escapeHtml(`${swA.score} / ${swB.score} · ${txt}`)}</span></div>`;
  }).join('');

  return [
    { key: 'element', title: L(S['compat.detail.element']), html: element },
    { key: 'branch', title: L(S['compat.detail.branch']), html: branch },
    { key: 'zodiac', title: L(S['compat.detail.zodiac']), html: zodiac },
    { key: 'type', title: L(S['compat.detail.type']), html: typeAdvice },
    { key: 'money', title: L(S['compat.detail.money']), html: money },
    { key: 'talk', title: L(S['compat.detail.talk']), html: talk },
    { key: 'years', title: L(S['compat.detail.years']), html: `<div class="compat-year-list">${yearsHtml}</div><p style="margin:6px 0 0;font-size:11px;color:var(--paper-muted);">${escapeHtml(L(S['compat.years.note']))}</p>` }
  ];
}

/* ---------- date selects ---------- */
function populateCompatSelects() {
  ['a', 'b'].forEach(which => {
    const ySel = $('cp-' + which + '-year'), mSel = $('cp-' + which + '-month');
    if (!ySel || !mSel) return;
    if (!ySel.options.length) {
      for (let y = 2026; y >= 1940; y--) { const o = document.createElement('option'); o.value = String(y); o.textContent = yearLabel(y); ySel.appendChild(o); }
    }
    if (!mSel.options.length) {
      for (let m = 1; m <= 12; m++) { const o = document.createElement('option'); o.value = String(m); o.textContent = monthLabel(m); mSel.appendChild(o); }
    }
    if (!ySel.dataset.init) {
      ySel.value = which === 'a' ? '1990' : '1992';
      mSel.value = which === 'a' ? '5' : '8';
      ySel.dataset.init = '1';
    }
    syncCompatDays(which, which === 'a' ? 14 : 20);
  });
}
function relabelCompatSelects() {
  ['a', 'b'].forEach(which => {
    const ySel = $('cp-' + which + '-year'), mSel = $('cp-' + which + '-month'), dSel = $('cp-' + which + '-day');
    if (!ySel) return;
    Array.from(ySel.options).forEach(o => { o.textContent = yearLabel(o.value); });
    Array.from(mSel.options).forEach(o => { o.textContent = monthLabel(Number(o.value)); });
    if (dSel) { const keep = dSel.value; Array.from(dSel.options).forEach(o => { o.textContent = dayLabel(Number(o.value)); }); dSel.value = keep; }
  });
}
function syncCompatDays(which, keepDay) {
  const ySel = $('cp-' + which + '-year'), mSel = $('cp-' + which + '-month'), dSel = $('cp-' + which + '-day');
  if (!ySel || !dSel) return;
  const y = Number(ySel.value) || 1990, m = Number(mSel.value) || 1;
  const maxDay = new Date(y, m, 0).getDate();
  const prev = keepDay || Number(dSel.value) || 1;
  dSel.innerHTML = '';
  for (let d = 1; d <= maxDay; d++) { const o = document.createElement('option'); o.value = String(d); o.textContent = dayLabel(d); dSel.appendChild(o); }
  dSel.value = String(Math.min(prev, maxDay));
}
function getCompatDate(which) {
  const y = $('cp-' + which + '-year') ? $('cp-' + which + '-year').value : '';
  const m = $('cp-' + which + '-month') ? $('cp-' + which + '-month').value : '';
  const d = $('cp-' + which + '-day') ? $('cp-' + which + '-day').value : '';
  if (!y || !m || !d) return null;
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
function readCompatProfile() {
  const dateA = getCompatDate('a'), dateB = getCompatDate('b');
  if (!dateA || !dateB || !/^\d{4}-\d{2}-\d{2}$/.test(dateA) || !/^\d{4}-\d{2}-\d{2}$/.test(dateB)) return null;
  return {
    a: { name: ($('cp-a-name').value || '').trim(), dateStr: dateA, gender: compatGender.a },
    b: { name: ($('cp-b-name').value || '').trim(), dateStr: dateB, gender: compatGender.b },
    rel: COMPAT_RELS.includes(compatRel) ? compatRel : 'lover'
  };
}
function fillCompatInputs(p) {
  if (!p) return;
  if (p.a) { $('cp-a-name').value = p.a.name || ''; setCompatSelect('a', p.a.dateStr); if (p.a.gender) setCompatGender('a', p.a.gender); }
  if (p.b) { $('cp-b-name').value = p.b.name || ''; setCompatSelect('b', p.b.dateStr); if (p.b.gender) setCompatGender('b', p.b.gender); }
  if (p.rel && COMPAT_RELS.includes(p.rel)) { compatRel = p.rel; document.querySelectorAll('[data-cp-rel]').forEach(b => b.classList.toggle('selected', b.dataset.cpRel === p.rel)); }
}
function setCompatSelect(which, dateStr) {
  if (!dateStr) return;
  const [y, m, d] = dateStr.split('-').map(Number);
  const ySel = $('cp-' + which + '-year'), mSel = $('cp-' + which + '-month');
  if (!ySel) return;
  ySel.value = String(y); mSel.value = String(m); syncCompatDays(which, d);
}
function setCompatGender(which, g) {
  compatGender[which] = g === 'F' ? 'F' : 'M';
  document.querySelectorAll(`.cp-gender[data-cp-gender="${which}"]`).forEach(b => b.classList.toggle('selected', b.dataset.val === compatGender[which]));
}

/* ---------- render ---------- */
function renderCompat(profile) {
  const wrap = $('compat-result');
  if (!wrap) return;
  const p = profile || readCompatProfile();
  if (!p) return;
  compatLast = p;
  try { localStorage.setItem('last_compat', JSON.stringify({ a: p.a, b: p.b, rel: p.rel })); } catch (_) {}
  const cc = computeCompat(p.a, p.b, p.rel);
  const nA = p.a.name || T('본인', 'You');
  const nB = p.b.name || T('상대방', 'Partner');
  const relLabel = compatRelLabel(p.rel);
  const grade = compatGrade(cc.overall);
  const full = (typeof isUnlocked === 'function') ? isUnlocked('compat') : (ownerUnlocked || paidActive);
  const detail = compatDetailSections(cc, nA, nB, p.rel);

  const axisHtml = (label, val) => `<div class="compat-axis-row"><div class="ca-head"><span>${escapeHtml(label)}</span><span class="ca-val">${val}</span></div><div class="ca-track"><span class="ca-fill" style="display:block;width:${val}%"></span></div></div>`;
  const axes = axisHtml(L(S['compat.axis.element']), cc.elScore) + axisHtml(L(S['compat.axis.branch']), cc.brScore) + axisHtml(L(S['compat.axis.zodiac']), cc.zScore) + axisHtml(L(S['compat.axis.type']), cc.fit);
  const keys = `
    <div class="compat-keys">
      <div class="compat-key key-wealth"><span class="ck-label">${escapeHtml(L(S['compat.key.wealth']))}</span><p>${escapeHtml(compatWealthLine(cc, nA, nB, p.rel))}</p></div>
      <div class="compat-key key-relation"><span class="ck-label">${escapeHtml(L(S['compat.key.relation']))}</span><p>${escapeHtml(compatRelationLine(cc, nA, nB))}</p></div>
      <div class="compat-key key-caution"><span class="ck-label">${escapeHtml(L(S['compat.key.caution']))}</span><p>${escapeHtml(compatCautionLine(cc, nA, nB, p.rel))}</p></div>
    </div>`;

  let paidHtml;
  if (full) {
    const sections = detail.map(sec => `<div class="compat-detail-sec" data-csec="${sec.key}"><h4>${escapeHtml(sec.title)}</h4>${sec.html}</div>`).join('');
    paidHtml = `<div class="compat-detail" id="compat-detail">
        <h3 class="section-title" style="font-size:17px;margin:14px 0 2px;">${escapeHtml(L(S['compat.paidTitle']))} <span class="realty-paid-tag">${ownerUnlocked ? escapeHtml(T('오너 공개', 'Owner view')) : escapeHtml(T('유료 열람', 'Paid view'))}</span></h3>
        ${sections}
      </div>`;
  } else {
    const previewPs = detail.slice(0, 3).map(sec => `<p><strong>${escapeHtml(sec.title)}</strong> — ${escapeHtml(stripTags(sec.html).slice(0, 58))}…</p>`).join('');
    paidHtml = `<div class="paywall-box compat-paywall" id="compat-paywall">
        <div class="paywall-blur" aria-hidden="true">${previewPs}<p><strong>${escapeHtml(detail[6] ? detail[6].title : '')}</strong> — ${escapeHtml(stripTags(detail[6] ? detail[6].html : '').slice(0, 58))}…</p></div>
        <div class="paywall-overlay">
          <h4>${escapeHtml(T('상세 궁합 해석 열기', 'Open the detailed compatibility reading'))}</h4>
          <p>${escapeHtml(L(S['compat.paywallDesc']))}</p>
          <div class="paywall-price">${PRICING[lang].single}</div>
          <label class="agree-row" for="agree-privacy-compat"><input type="checkbox" id="agree-privacy-compat"><span>${escapeHtml(L(S['compat.consent']))}</span></label>
          <button type="button" class="paywall-btn" id="btn-compat-unlock">${escapeHtml(L(S['compat.unlockBtn']))}</button>
          <p class="paywall-rate">${escapeHtml(L(S['compat.unlockPrice']))}</p>
        </div>
      </div>
      <div class="save-msg" id="compat-save-msg" role="status" aria-live="polite"></div>
      <p class="compat-free-note">${escapeHtml(L(S['compat.freeNote']))}</p>
      <div class="compat-owner-entry">
        <button type="button" class="owner-link" id="compat-owner-open">${escapeHtml(L(S['owner.open']))}</button>
        <form class="owner-form hidden" id="compat-owner-form" autocomplete="off">
          <input id="compat-owner-input" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${escapeHtml(L(S['owner.ph']))}" aria-label="${escapeHtml(L(S['owner.aria']))}">
          <button type="submit" class="owner-submit">${escapeHtml(L(S['owner.confirm']))}</button>
          <span class="owner-msg" id="compat-owner-msg" role="status" aria-live="polite"></span>
        </form>
      </div>`;
  }

  wrap.innerHTML = `<div class="compat-result-sheet" id="compat-sheet">
    <div class="compat-hero">
      <span class="ch-badge">${escapeHtml(relLabel)} · ${escapeHtml(L(grade))}</span>
      <h3>${escapeHtml(nA)} × ${escapeHtml(nB)}</h3>
      <div class="ch-names">${escapeHtml(`${p.a.dateStr} · ${p.b.dateStr}`)}</div>
      <div class="compat-score-wrap">
        <div class="compat-score-ring">
          <span class="cs-num">${cc.overall}</span>
          <span class="cs-lbl">${escapeHtml(L(S['compat.scoreLabel']))}</span>
        </div>
        <div class="compat-axes">${axes}</div>
      </div>
    </div>
    <h3 class="section-title" style="font-size:16px;margin:0 0 8px;">${escapeHtml(L(S['compat.summaryTitle']))}</h3>
    ${keys}
    ${paidHtml}
    <div class="compat-disclaimer">${escapeHtml(L(S['compat.disclaimer']))}</div>
  </div>`;

  bindCompatResultEvents();
  // keep the tab visible
  if (currentMode === 'compat') {
    const sheet = $('compat-sheet');
    if (sheet && !(profile && profile._noScroll)) setTimeout(() => { try { sheet.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (_) {} }, 40);
  }
}

function bindCompatResultEvents() {
  const btn = $('btn-compat-unlock');
  if (btn) btn.addEventListener('click', (e) => handlePay('single', e));
  const open = $('compat-owner-open');
  const form = $('compat-owner-form');
  if (open && form) {
    open.addEventListener('click', () => {
      form.classList.toggle('hidden');
      if (!form.classList.contains('hidden')) { const inp = $('compat-owner-input'); if (inp) inp.focus(); }
    });
  }
  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const inp = $('compat-owner-input');
      const msg = $('compat-owner-msg');
      const ok = await tryOwnerUnlock(inp ? inp.value : '');
      if (ok) {
        if (msg) msg.textContent = '';
        toast(Sget('owner.unlocked'));
        if (compatLast) renderCompat(compatLast);
        refreshReportIfShowing();
      } else if (msg) {
        msg.textContent = L(S['owner.wrong']);
      }
    });
  }
}

function refreshCompatIfShowing() {
  if (currentMode === 'compat' && compatLast) renderCompat(Object.assign({}, compatLast, { _noScroll: true }));
}
function restoreCompatAfterPaid() {
  let p = null;
  try { p = JSON.parse(localStorage.getItem('last_compat') || 'null'); } catch (_) {}
  if (!p || !p.a || !p.b || !p.a.dateStr || !p.b.dateStr) return false;
  setMode('compat');
  fillCompatInputs(p);
  renderCompat(Object.assign({}, p, { _noScroll: true }));
  return true;
}

function initCompatTab() {
  if (compatInited) return;
  compatInited = true;
  populateCompatSelects();
  ['a', 'b'].forEach(which => {
    const ySel = $('cp-' + which + '-year'), mSel = $('cp-' + which + '-month'), dSel = $('cp-' + which + '-day');
    if (ySel) ySel.addEventListener('change', () => { syncCompatDays(which); });
    if (mSel) mSel.addEventListener('change', () => { syncCompatDays(which); });
    if (dSel) dSel.addEventListener('change', () => {});
  });
  document.querySelectorAll('.cp-gender').forEach(btn => {
    btn.addEventListener('click', () => setCompatGender(btn.dataset.cpGender, btn.dataset.val));
  });
  document.querySelectorAll('[data-cp-rel]').forEach(btn => {
    btn.addEventListener('click', () => {
      compatRel = btn.dataset.cpRel;
      document.querySelectorAll('[data-cp-rel]').forEach(b => b.classList.toggle('selected', b === btn));
    });
  });
  const view = $('btn-compat-view');
  if (view) view.addEventListener('click', () => {
    const err = $('compat-err');
    const p = readCompatProfile();
    if (!p) {
      if (err) { err.textContent = L(S['compat.err.date']); err.style.display = 'block'; }
      return;
    }
    if (err) err.style.display = 'none';
    renderCompat(p);
  });
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('last_compat') || 'null'); } catch (_) {}
  if (saved) fillCompatInputs(saved);
}


/* ============================================================
   FateLens v2.4 — 타로 · 점괘카드 독립 탭 (no birth data needed)
   ① 오늘의 1장 점괘카드(원카드) ② 3장 스프레드(과거·현재·미래)
   기존 22종 프리미엄 3D 플립 카드 재사용 · 즉시 해석 표시
   ============================================================ */

let taroInited = false;
let taroSub = 'one';
let taroOne = null;
let taroOneRevealed = false;
let taroThreeDeck = [];
let taroThreePicked = [];

function todayOracle() {
  const now = new Date();
  const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
  const idx = hashStr(`taro-one-${y}-${m}-${d}`) % 22;
  const rev = (hashStr(`taro-one-rev-${y}-${m}-${d}`) % 100) < 30;
  return { card: TAROT[idx], rev };
}
function randomOracle(avoid) {
  for (let tries = 0; tries < 6; tries++) {
    const idx = Math.floor(Math.random() * 22);
    const rev = Math.random() < 0.30;
    const cand = { card: TAROT[idx], rev };
    if (!avoid || cand.card.id !== avoid.card.id) return cand;
  }
  return { card: TAROT[(avoid ? avoid.card.id + 1 : 0) % 22], rev: Math.random() < 0.30 };
}
function taroMoodLine(pick) {
  if (pick.rev) return L(S['tarot.one.mood.rev']);
  const mood = pick.card.mood;
  if (mood >= 2) return L(S['tarot.one.mood.hi']);
  if (mood === 1) return L(S['tarot.one.mood.mid']);
  if (mood === 0) return L(S['tarot.one.mood.flat']);
  return L(S['tarot.one.mood.low']);
}
function taroDateLabel() {
  const now = new Date();
  return `${L(S['tarot.datePrefix'])} · ${dateLabelOf(now.getFullYear(), now.getMonth() + 1, now.getDate())}`;
}

function renderTaroOneVisual() {
  if (!taroOne) taroOne = todayOracle();
  const back = $('taro-one-back'), front = $('taro-one-front');
  if (back) back.innerHTML = tarotBackSvg();
  if (front) front.innerHTML = tarotFrontSvg(taroOne.card, taroOne.rev);
  const dateEl = $('taro-one-date');
  if (dateEl) dateEl.textContent = taroDateLabel();
  const cardBtn = $('taro-one-card');
  if (cardBtn) cardBtn.classList.toggle('flipped', taroOneRevealed);
  const prompt = $('taro-one-prompt');
  if (prompt) prompt.classList.toggle('hidden', taroOneRevealed);
}
function renderTaroOneResult() {
  const el = $('taro-one-result');
  if (!el || !taroOne) return;
  el.classList.remove('hidden');
  const p = taroOne;
  el.innerHTML = `<div class="taro-card-result" id="taro-one-card-result">
    <div class="tcr-head">
      <div class="tcr-card">${tarotFrontSvg(p.card, p.rev)}</div>
      <div>
        <div class="tcr-role">${escapeHtml(L(S['tarot.one.title']))} · ${escapeHtml(p.rev ? L(S['s2.rev']) : L(S['s2.up']))}</div>
        <div class="tcr-name">${escapeHtml(cardName(p.card))}</div>
        <div class="tcr-orient">${lang === 'ko' ? `${escapeHtml(p.card.ko.en)} · No.${p.card.num}` : `No.${p.card.num}`}</div>
      </div>
    </div>
    <p class="tcr-text">${escapeHtml(p.rev ? L(p.card.rev) : L(p.card.up))}</p>
    <div class="tcr-line">${escapeHtml(L(S['tarot.one.line']))}: ${escapeHtml(taroMoodLine(p))}</div>
  </div>`;
}
function revealTaroOne() {
  if (!taroOne) taroOne = todayOracle();
  renderTaroOneVisual();
  const cardBtn = $('taro-one-card');
  if (cardBtn) cardBtn.classList.add('flipped');
  taroOneRevealed = true;
  const prompt = $('taro-one-prompt');
  if (prompt) prompt.classList.add('hidden');
  renderTaroOneResult();
}
function drawTaroOneAgain() {
  taroOne = randomOracle(taroOne);
  const cardBtn = $('taro-one-card');
  if (cardBtn) {
    cardBtn.classList.remove('flipped');
    // force reflow so the flip animation replays
    void cardBtn.offsetWidth;
  }
  renderTaroOneVisual();
  requestAnimationFrame(() => {
    if (cardBtn) cardBtn.classList.add('flipped');
    taroOneRevealed = true;
    const prompt = $('taro-one-prompt');
    if (prompt) prompt.classList.add('hidden');
    renderTaroOneResult();
  });
}

/* ---------- 3-card spread (past · present · future) ---------- */
function shuffleTaroThree() {
  taroThreeDeck = TAROT.map(c => ({ card: c, rev: Math.random() < 0.30 }));
  for (let i = taroThreeDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [taroThreeDeck[i], taroThreeDeck[j]] = [taroThreeDeck[j], taroThreeDeck[i]];
  }
  taroThreePicked = [];
  renderTaroThreeDeck();
  renderTaroThreeSlots();
  const res = $('taro-three-result');
  if (res) { res.classList.add('hidden'); res.innerHTML = ''; }
}
function renderTaroThreeSlots() {
  const roles = ['tarot.three.slot0', 'tarot.three.slot1', 'tarot.three.slot2'];
  for (let i = 0; i < 3; i++) {
    const el = $('tslot-' + i), p = taroThreePicked[i];
    if (!el) continue;
    if (!p) {
      el.classList.remove('filled');
      el.innerHTML = `<span class="slot-label">${escapeHtml(L(S[roles[i]]))}</span><span class="slot-orient">${escapeHtml(L(S['tarot.three.pick']))}</span>`;
    } else {
      el.classList.add('filled');
      el.innerHTML = `<span class="slot-label">${escapeHtml(L(S[roles[i]]))}</span><div class="slot-tc">${tarotFrontSvg(p.card, p.rev)}</div><span class="slot-card-name">${escapeHtml(cardName(p.card))}</span><span class="slot-orient">${p.rev ? escapeHtml(L(S['s2.rev'])) : escapeHtml(L(S['s2.up']))}</span>`;
    }
  }
  const st = $('taro-three-status');
  if (st) st.textContent = Sget('tarot.three.deck', { n: taroThreePicked.length });
}
function renderTaroThreeDeck() {
  const wrap = $('taro-three-deck');
  if (!wrap) return;
  wrap.innerHTML = '';
  taroThreeDeck.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tarot-card';
    btn.dataset.idx = String(idx);
    btn.setAttribute('aria-label', `${idx + 1} / ${taroThreeDeck.length}`);
    const isPicked = taroThreePicked.some(p => p.card.id === item.card.id);
    if (isPicked) btn.classList.add('flipped', 'glow', 'picked');
    btn.innerHTML = `<div class="tc"><div class="tc-inner">
      <div class="tc-face tc-back">${tarotBackSvg()}</div>
      <div class="tc-face tc-front">${tarotFrontSvg(item.card, item.rev)}</div>
    </div></div><span class="tarot-num">${idx + 1}</span>`;
    btn.addEventListener('click', () => {
      if (taroThreePicked.length >= 3 || btn.classList.contains('picked')) return;
      btn.classList.add('flipped', 'glow', 'picked');
      taroThreePicked.push(item);
      renderTaroThreeSlots();
      if (taroThreePicked.length === 3) renderTaroThreeResult();
    });
    wrap.appendChild(btn);
  });
}
function renderTaroThreeResult() {
  const el = $('taro-three-result');
  if (!el || taroThreePicked.length !== 3) return;
  const roles = ['tarot.three.slot0', 'tarot.three.slot1', 'tarot.three.slot2'];
  const cards = taroThreePicked.map((p, i) => `<div class="taro-card-result" data-tposition="${i}">
      <div class="tcr-head">
        <div class="tcr-card">${tarotFrontSvg(p.card, p.rev)}</div>
        <div>
          <div class="tcr-role">${escapeHtml(L(S[roles[i]]))} · ${escapeHtml(p.rev ? L(S['s2.rev']) : L(S['s2.up']))}</div>
          <div class="tcr-name">${escapeHtml(cardName(p.card))}</div>
          <div class="tcr-orient">${lang === 'ko' ? `${escapeHtml(p.card.ko.en)} · No.${p.card.num}` : `No.${p.card.num}`}</div>
        </div>
      </div>
      <p class="tcr-text">${escapeHtml(p.rev ? L(p.card.rev) : L(p.card.up))}</p>
    </div>`).join('');
  el.classList.remove('hidden');
  el.innerHTML = `<h3 class="section-title" style="font-size:16px;margin:0 0 8px;">${escapeHtml(L(S['tarot.three.head']))}</h3>
    <div class="taro-three-list">${cards}</div>
    <div class="taro-three-synergy"><strong>${escapeHtml(L(S['tarot.three.synergy']))}</strong> — ${tarotSynergy(taroThreePicked)}</div>`;
}

function setTarotSub(key) {
  taroSub = key === 'three' ? 'three' : 'one';
  const one = $('taro-one'), three = $('taro-three');
  if (one) one.classList.toggle('hidden', taroSub !== 'one');
  if (three) three.classList.toggle('hidden', taroSub !== 'three');
  document.querySelectorAll('.tarot-subtab').forEach(btn => {
    const on = btn.dataset.tsub === taroSub;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
  });
}
function refreshTarotHome() {
  if (!taroInited) return;
  renderTaroOneVisual();
  if (taroOneRevealed) renderTaroOneResult();
  renderTaroThreeDeck();
  renderTaroThreeSlots();
  if (taroThreePicked.length === 3) renderTaroThreeResult();
}

function initTarotHome() {
  if (taroInited) { refreshTarotHome(); if (typeof initDeckSeg === 'function') initDeckSeg(); return; }
  taroInited = true;
  if (!taroThreeDeck.length) shuffleTaroThree();
  renderTaroOneVisual();
  const cardBtn = $('taro-one-card');
  if (cardBtn) cardBtn.addEventListener('click', () => { if (!taroOneRevealed) revealTaroOne(); });
  const drawBtn = $('btn-taro-one');
  if (drawBtn) drawBtn.addEventListener('click', () => revealTaroOne());
  const againBtn = $('btn-taro-one-again');
  if (againBtn) againBtn.addEventListener('click', drawTaroOneAgain);
  document.querySelectorAll('.tarot-subtab').forEach(btn => {
    btn.addEventListener('click', () => setTarotSub(btn.dataset.tsub));
  });
  const shuf = $('btn-taro-three-shuffle');
  if (shuf) shuf.addEventListener('click', shuffleTaroThree);
  setTarotSub(taroSub);
  if (typeof initDeckSeg === 'function') initDeckSeg();
}



/* ============================================================
   FateLens v2.8 — 타로·화투·트럼프 탭: 3단 세그먼트 + 화투점
   · 화투: 오늘의 짝점(2장) / 재물·인연·일·주의(4장)
   · 한지 크림·인주·송록·금박 미니멀 전통 기하 SVG 카드 (저작권 안전)
   ============================================================ */

const HW_PAL = { paper: '#fffdf8', ink: '#241f18', soft: '#5f5748', verm: '#c14a3a', vdeep: '#9e3528', vsoft: '#d98b7c', pine: '#184239', pinem: '#2c7a5c', sage: '#7d9b84', indigo: '#2c6a94', indeep: '#1f4e6e', gold: '#b88b3a', goldd: '#7c5b20', goldl: '#e3c888', plum: '#7a4a63', moon: '#f6e3a8' };
const HW_BASE = { gwang: 4, yeol: 3, tti: 2, pi: 1 };
const HW_COMBO_GLOSS = { samgwang: 'samgwang', sagwang: 'samgwang', bisamgwang: 'samgwang', ogwang: 'samgwang', gwang_pair: 'gwangcard', godori: 'godori', hongdan: 'hongdan', cheongdan: 'cheongdan', chodan: 'chodan', yeol7_double: 'yeolkkeut', gukjin_gongsan: null, bikwang_odong: null, winter_spring_bridge: null, same_month_pair: 'samedal', same_month_four: 'samedal' };
const HW = { sub: 'pair', pair: null, four: null, wired: false };
let deckSeg = 'tarot';

/* ---------- deck segment (타로 | 화투점 | 트럼프) ---------- */
function setDeckSeg(seg) {
  deckSeg = seg === 'hwatu' ? 'hwatu' : (seg === 'trump' ? 'trump' : 'tarot');
  ['tarot', 'hwatu', 'trump'].forEach(function (k) {
    const p = $('deck-' + k); if (p) p.classList.toggle('hidden', k !== deckSeg);
  });
  document.querySelectorAll('.deck-seg-btn').forEach(function (b) {
    const on = b.getAttribute('data-deck') === deckSeg;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  if (deckSeg === 'hwatu') hwatuEnter();
  else if (deckSeg === 'trump' && typeof trumpEnter === 'function') trumpEnter();
}
function initDeckSeg() {
  document.querySelectorAll('.deck-seg-btn').forEach(function (b) {
    if (b._deckWired) return; b._deckWired = true;
    b.addEventListener('click', function () { setDeckSeg(b.getAttribute('data-deck')); });
  });
  setDeckSeg(deckSeg);
}

/* ---------- hwatu card SVG (한지·먹·인주·송록·금박, 순수 기하) ---------- */
function hwBlossom(cx, cy, r, col, center) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = (-90 + i * 72) * Math.PI / 180;
    s += '<circle cx="' + (cx + Math.cos(a) * r).toFixed(1) + '" cy="' + (cy + Math.sin(a) * r).toFixed(1) + '" r="' + (r * 0.62).toFixed(1) + '" fill="' + col + '"/>';
  }
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.34).toFixed(1) + '" fill="' + (center || HW_PAL.goldl) + '"/>';
  return s;
}
const HW_MOTIF = {
  1: function (C) { /* 소나무 · 학 · 해 */
    return '<circle cx="94" cy="50" r="9" fill="' + C.moon + '" stroke="' + C.gold + '" stroke-width="1"/>' +
      '<path d="M40 134V66" stroke="' + C.pine + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M40 72l-14 12M40 72l14 12M40 86l-17 13M40 86l17 13M40 101l-19 14M40 101l19 14M40 116l-20 12M40 116l20 12" stroke="' + C.pinem + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      '<path d="M70 46c6-5 12-5 16-1M70 54c6-5 12-5 16-1" stroke="' + C.soft + '" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
  },
  2: function (C) { /* 매화 · 꾀꼬리 */
    return '<path d="M28 122L58 86 74 70 96 60" stroke="' + C.ink + '" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M58 86L46 70M74 70L86 84" stroke="' + C.ink + '" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      hwBlossom(62, 76, 7.5, C.plum) + hwBlossom(88, 60, 6, C.verm) + hwBlossom(46, 68, 5, C.plum) +
      '<circle cx="98" cy="96" r="3" fill="' + C.ink + '"/><path d="M95 99l-6 5" stroke="' + C.ink + '" stroke-width="1.6" stroke-linecap="round"/>';
  },
  3: function (C) { /* 벚꽃 · 장막 */
    return '<rect x="26" y="126" width="68" height="5" rx="1.5" fill="' + C.gold + '" opacity="0.85"/>' +
      hwBlossom(52, 78, 13, C.vsoft, C.gold) + hwBlossom(80, 96, 9, C.vsoft, C.gold) + hwBlossom(78, 62, 6, C.vsoft, C.gold) +
      '<path d="M30 44l-6 10M100 74l6 6" stroke="' + C.plum + '" stroke-width="1.2" stroke-linecap="round"/>';
  },
  4: function (C) { /* 등나무 · 두견새 */
    return '<path d="M24 46c14 8 30 16 46 26 8 5 16 7 24 6" stroke="' + C.pine + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M44 60c-1 12 0 22 2 30M60 70c-1 14 0 26 2 34M76 78c-1 10 0 20 2 26" stroke="' + C.plum + '" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="44" cy="64" r="3.4" fill="' + C.plum + '"/><circle cx="42" cy="76" r="3.4" fill="' + C.plum + '"/><circle cx="45" cy="88" r="3.4" fill="' + C.plum + '"/>' +
      '<circle cx="60" cy="74" r="3.4" fill="' + C.plum + '"/><circle cx="58" cy="88" r="3.4" fill="' + C.plum + '"/><circle cx="61" cy="102" r="3.4" fill="' + C.plum + '"/>' +
      '<circle cx="76" cy="82" r="3.4" fill="' + C.plum + '"/><circle cx="75" cy="94" r="3.4" fill="' + C.plum + '"/><circle cx="78" cy="104" r="3.4" fill="' + C.plum + '"/>' +
      '<path d="M92 44l5 8M92 52l5-8M86 70l-5 7M86 77l-5-7" stroke="' + C.ink + '" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
  },
  5: function (C) { /* 제비붓꽃 · 지그재그 다리 */
    return '<path d="M40 106L32 62 40 94 46 56 50 96 58 68" stroke="' + C.indigo + '" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M66 70c4 4 8 4 12 0s8-4 12 0" stroke="' + C.plum + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M24 120h72l-8 10H32z" fill="none" stroke="' + C.goldd + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M40 130v10M60 130v10M80 130v10" stroke="' + C.goldd + '" stroke-width="1.3"/>';
  },
  6: function (C) { /* 모란 · 나비 */
    return '<circle cx="60" cy="86" r="22" fill="' + C.verm + '" opacity="0.92"/><circle cx="60" cy="86" r="13" fill="' + C.vsoft + '"/><circle cx="60" cy="86" r="5" fill="' + C.goldl + '"/>' +
      '<path d="M60 64a22 22 0 0 1 0 44M60 64a22 22 0 0 0 0 44M38 86a22 22 0 0 1 44 0" fill="none" stroke="' + C.goldl + '" stroke-width="0.9" opacity="0.75"/>' +
      '<path d="M22 54c6-8 14-8 14 0 0-8 8-8 14 0-4 6-12 8-14 4-2 4-10 2-14-4z" fill="' + C.plum + '" opacity="0.85"/>' +
      '<path d="M70 122c4-6 10-6 10 0 0-6 6-6 10 0-3 5-8 6-10 3-2 3-7 2-10-3z" fill="' + C.plum + '" opacity="0.85"/>';
  },
  7: function (C) { /* 홍싸리 · 멧돼지 */
    return '<path d="M60 112V76M60 92L40 72M60 96L82 74" stroke="' + C.pine + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="40" cy="68" r="3" fill="' + C.verm + '"/><circle cx="34" cy="80" r="3" fill="' + C.verm + '"/><circle cx="48" cy="58" r="3" fill="' + C.verm + '"/>' +
      '<circle cx="82" cy="68" r="3" fill="' + C.verm + '"/><circle cx="90" cy="80" r="3" fill="' + C.verm + '"/><circle cx="74" cy="60" r="3" fill="' + C.verm + '"/>' +
      '<circle cx="60" cy="70" r="3" fill="' + C.verm + '"/>' +
      '<path d="M34 122c10-14 30-16 46-8 6 3 8 8 8 12" stroke="' + C.ink + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M36 122l-4 4" stroke="' + C.ink + '" stroke-width="1.6" stroke-linecap="round"/>';
  },
  8: function (C) { /* 보름달 · 억새 · 기러기 */
    return '<circle cx="62" cy="80" r="30" fill="' + C.moon + '" opacity="0.45"/><circle cx="62" cy="80" r="21" fill="' + C.moon + '" stroke="' + C.gold + '" stroke-width="1.4"/>' +
      '<path d="M26 128l8-16M38 128l6-14M50 128l5-12M70 128l-3-12M82 128l-4-14M94 128l-6-16" stroke="' + C.pinem + '" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M86 44l4 5 4-5M96 54l4 5 4-5M78 56l3 4 3-4" stroke="' + C.soft + '" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
  },
  9: function (C) { /* 국화 · 술잔 */
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const a = i * 30 * Math.PI / 180;
      rays += '<path d="M' + (60 + Math.cos(a) * 14).toFixed(1) + ' ' + (82 + Math.sin(a) * 14).toFixed(1) + 'L' + (60 + Math.cos(a) * 26).toFixed(1) + ' ' + (82 + Math.sin(a) * 26).toFixed(1) + '" stroke="' + C.gold + '" stroke-width="2" stroke-linecap="round"/>';
    }
    return '<circle cx="60" cy="82" r="15" fill="none" stroke="' + C.goldd + '" stroke-width="2"/><circle cx="60" cy="82" r="8" fill="' + C.goldl + '" stroke="' + C.goldd + '" stroke-width="1.2"/>' + rays +
      '<rect x="62" y="116" width="18" height="12" rx="1.5" fill="' + C.paper + '" stroke="' + C.goldd + '" stroke-width="1.6"/><path d="M66 122h10" stroke="' + C.goldd + '" stroke-width="1.2"/>';
  },
  10: function (C) { /* 단풍 · 사슴 */
    return '<path d="M56 48l8 16 12-8-4 16 14 2-14 8 8 12-16-4-4 14-6-14-16 4 8-12-14-8 14-2-4-16 12 8z" fill="' + C.verm + '" opacity="0.92"/>' +
      '<path d="M70 118l4-14 6 4 4-6 6 4 8-2" stroke="' + C.ink + '" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="78" cy="110" r="3" fill="' + C.ink + '"/>';
  },
  11: function (C) { /* 오동잎 · 봉황 */
    return '<ellipse cx="44" cy="72" rx="11" ry="22" fill="' + C.goldl + '" stroke="' + C.gold + '" stroke-width="1.3" transform="rotate(-24 44 72)"/>' +
      '<ellipse cx="60" cy="64" rx="12" ry="26" fill="' + C.goldl + '" stroke="' + C.gold + '" stroke-width="1.3"/>' +
      '<ellipse cx="76" cy="72" rx="11" ry="22" fill="' + C.goldl + '" stroke="' + C.gold + '" stroke-width="1.3" transform="rotate(24 76 72)"/>' +
      '<path d="M52 90c4 6 12 6 16 0M44 100l16 10M76 100l-12 10" stroke="' + C.plum + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M50 112l-4 14M60 114v14M70 112l4 14" stroke="' + C.verm + '" stroke-width="1.6" stroke-linecap="round"/>';
  },
  12: function (C) { /* 버드나무 · 비 · 제비 */
    return '<path d="M22 44c8 18 10 40 8 62M32 42c8 20 10 42 8 64M42 42c6 18 8 34 6 48" stroke="' + C.indigo + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M60 40l-5 10M72 44l-5 10M84 40l-5 10M62 60l-5 10M76 64l-5 10M90 58l-5 10M96 78l-5 10" stroke="' + C.indigo + '" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M68 110a20 20 0 0 1 40 0z" fill="none" stroke="' + C.indeep + '" stroke-width="2"/><path d="M88 110v28" stroke="' + C.indeep + '" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M70 132l6 5 6-5" stroke="' + C.ink + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  }
};
function hwatuCardSvg(card, label) {
  const C = HW_PAL;
  const m = card.month, rank = card.rank, sub = card.subtype || '';
  const motif = (HW_MOTIF[m] || HW_MOTIF[1])(C);
  const ribbonCol = sub === 'hongdan' ? C.verm : sub === 'cheongdan' ? C.indigo : sub === 'chodan' ? C.vsoft : sub === 'bitti' ? C.sage : null;
  let rankArt = '';
  if (rank === 'gwang') {
    rankArt = '<rect x="86" y="146" width="24" height="24" rx="4" fill="' + C.vdeep + '"/>' +
      '<text x="98" y="163.5" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#fffdf8">光</text>';
  } else if (rank === 'yeol') {
    rankArt = '<circle cx="98" cy="158" r="10" fill="none" stroke="' + C.verm + '" stroke-width="1.8"/>' +
      '<circle cx="95" cy="156" r="1.7" fill="' + C.verm + '"/><circle cx="101" cy="156" r="1.7" fill="' + C.verm + '"/>';
  } else if (rank === 'tti') {
    rankArt = '<rect x="10" y="142" width="7" height="28" rx="2" fill="' + ribbonCol + '"/>' +
      ((sub === 'hongdan' || sub === 'cheongdan') ? '<path d="M12 148h3M12 152h3" stroke="#fffdf8" stroke-width="0.9"/>' : '') +
      (sub === 'bitti' ? '<path d="M13.5 146v20" stroke="#fffdf8" stroke-width="0.8" stroke-dasharray="2 2"/>' : '');
  } else if (rank === 'pi') {
    rankArt = card.double_pi
      ? '<ellipse cx="92" cy="159" rx="4" ry="8" fill="' + C.sage + '"/><ellipse cx="102" cy="159" rx="4" ry="8" fill="' + C.sage + '"/><circle cx="97" cy="147" r="2" fill="' + C.goldd + '"/>'
      : '<ellipse cx="98" cy="159" rx="4" ry="8" fill="' + C.sage + '"/>';
  }
  const gold = rank === 'gwang';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180" class="hw-svg" role="img" aria-label="' + escapeHtml(label || '') + '">' +
    '<rect x="1" y="1" width="118" height="178" rx="9" fill="' + C.paper + '"/>' +
    '<rect x="1" y="1" width="118" height="178" rx="9" fill="none" stroke="' + (gold ? C.gold : '#dfd4bc') + '" stroke-width="' + (gold ? 2.2 : 1.2) + '"/>' +
    '<rect x="5" y="5" width="110" height="170" rx="6" fill="none" stroke="' + (gold ? C.goldd : C.gold) + '" stroke-width="0.6" opacity="0.75"/>' +
    '<rect x="10" y="10" width="22" height="22" rx="4" fill="' + C.verm + '"/>' +
    '<text x="21" y="26.5" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#fffdf8">' + m + '</text>' +
    motif + rankArt + '</svg>';
}
function hwatuBackSvg() {
  let lines = '';
  for (let i = 0; i < 7; i++) lines += '<path d="M' + (6 + i * 18) + ' 6L6 ' + (6 + i * 26) + '" stroke="#e3c888" stroke-width="0.7" opacity="0.22"/>';
  for (let i = 0; i < 7; i++) lines += '<path d="M' + (114 - i * 18) + ' 174L114 ' + (174 - i * 26) + '" stroke="#e3c888" stroke-width="0.7" opacity="0.22"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180" class="hw-svg" aria-hidden="true">' +
    '<rect x="1" y="1" width="118" height="178" rx="9" fill="#9e3528"/>' + lines +
    '<rect x="5" y="5" width="110" height="170" rx="6" fill="none" stroke="#e3c888" stroke-width="0.8" opacity="0.8"/>' +
    '<circle cx="60" cy="90" r="19" fill="none" stroke="#e3c888" stroke-width="1.4"/>' +
    '<path d="M60 76l7 14-7 14-7-14z" fill="none" stroke="#e3c888" stroke-width="1.4"/></svg>';
}

/* ---------- v2.9 실물 카드 에셋 (정통 수퍼 화투 12장) + 등급 배지 ---------- */
function hwatuMonthImg(month) { return 'assets/cards/hwatu/month-' + v28Pad2(month) + '.webp'; }
function hwatuRankBadge(card) {
  const label = hwRankShort(card.rank);
  let sub = '';
  if (card.double_pi) sub = '<span class="hw-rtag hw-rtag-sub">' + escapeHtml(v28T('쌍피', 'Double')) + '</span>';
  return '<span class="hw-rtag hw-rtag-' + card.rank + '">' + escapeHtml(label) + '</span>' + sub;
}
/* 카드 앞면 = 해당 월 실물 화투 이미지 + 광/열끗/띠/피 배지 */
function hwatuFrontHtml(db, c) {
  return '<div class="hw-photo-wrap">' +
    '<img class="hw-photo" src="' + hwatuMonthImg(c.month) + '" alt="' + escapeHtml(hwCardLabel(db, c)) + '" width="400" height="600" loading="eager" decoding="async">' +
    hwatuRankBadge(c) + '</div>';
}

/* ---------- hwatu names / tones ---------- */
function hwRankShort(rank) { return v28T({ gwang: '광', yeol: '열끗', tti: '띠', pi: '피' }[rank] || rank, { gwang: 'Gwang', yeol: 'Yeol', tti: 'Tti', pi: 'Pi' }[rank] || rank); }
function hwRankGloss(rank) { return rank === 'gwang' ? 'gwangcard' : rank === 'yeol' ? 'yeolkkeut' : rank === 'tti' ? 'ttiband' : 'picard'; }
function hwCardLabel(db, card) {
  const m = db.months[card.month - 1];
  return v28T(m.name_kr + ' ' + hwRankShort(card.rank) + (card.double_pi ? ' (쌍피)' : ''), m.name_en + ' — ' + hwRankShort(card.rank) + (card.double_pi ? ' (double-pi)' : ''));
}
function hwCardCap(db, card) { return v28T(card.month + '월 · ' + hwRankShort(card.rank), mEn(card.month) + ' · ' + hwRankShort(card.rank)); }
function mEn(m) { return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]; }

/* ---------- combos / score ---------- */
function hwatuCombos(db, cards, spreadId) {
  const ids = cards.map(c => c.id), months = cards.map(c => c.month), ranks = cards.map(c => c.rank);
  const cnt = r => ranks.filter(x => x === r).length;
  const out = [];
  (db.combos || []).forEach(function (cb) {
    if (spreadId && (cb.applies_to || []).indexOf(spreadId) < 0) return;
    const c = cb.condition || {};
    let hit = false;
    if (c.type === 'same_month_equality') hit = cards.length >= (c.min_cards || 2) && months.every(m => m === months[0]);
    else if (c.type === 'rank_count') { const n = cnt(c.rank); hit = c.exact != null ? n === c.exact : (c.min != null ? n >= c.min : false); }
    else if (c.type === 'card_set') {
      const all = (c.card_ids || []).every(id => ids.indexOf(id) >= 0);
      hit = c.match === 'all_and_month' ? (all && (c.month_any || []).some(mm => months.indexOf(mm) >= 0)) : all;
    }
    else if (c.type === 'season_mix') hit = (c.season_groups || []).every(g => g.some(mm => months.indexOf(mm) >= 0));
    if (hit) out.push(cb);
  });
  const has = id => out.some(x => x.id === id);
  const res = out.filter(function (cb) {
    if (cb.id === 'gwang_pair' && (has('samgwang') || has('bisamgwang') || has('sagwang') || has('ogwang'))) return false;
    if (cb.id === 'same_month_pair' && has('same_month_four')) return false;
    return true;
  });
  res.sort((a, b) => (a.priority || 99) - (b.priority || 99));
  return res;
}
function hwatuBase(card) { return (HW_BASE[card.rank] || 0) + (card.double_pi ? 1 : 0); }
function hwatuGrade(db, score) {
  const gs = db.spreads.lucky_4.scoring.grades;
  for (let i = 0; i < gs.length; i++) if (score >= gs[i].min) return gs[i];
  return gs[gs.length - 1];
}
function hwatuComboBadges(combos) {
  if (!combos.length) return '';
  return '<div class="hw-combo-row">' + combos.map(function (cb) {
    const g = HW_COMBO_GLOSS[cb.id];
    return '<span class="hw-badge cat-' + (cb.category || 'reading') + '">' + escapeHtml(v28F(cb, 'name')) + (g ? v28Q(g) : '') + (cb.fortune_bonus ? '<b>+' + cb.fortune_bonus + '</b>' : '') + '</span>';
  }).join('') + '</div>';
}
function hwToneRank(card) { return card.double_pi && card.rank === 'pi' ? 'ssangpi' : card.rank; }
function hwToneText(rankKey, field) {
  /* field: wealth | relationship | career | caution */
  if (field === 'wealth') {
    return { gwang: v28T('크게 열림', 'opens wide'), yeol: v28T('사람·기회를 통해', 'through people and chances'), tti: v28T('약속·문서로 이어짐', 'via promises and papers'), pi: v28T('조용히, 서두르지 않기', 'quietly, do not rush'), ssangpi: v28T('작은 복이 두 배', 'small luck doubled') }[rankKey] || '';
  }
  if (field === 'caution') {
    if (rankKey === 'gwang') return v28T('큰 기회일수록 조건을 확인하세요.', 'The bigger the opening, the more you must check the terms.');
    if (rankKey === 'pi' || rankKey === 'ssangpi') return v28T('서두르지 않으면 탈이 없습니다.', 'Nothing goes wrong if you do not rush.');
    return '';
  }
  return { gwang: v28T('크게 열리는 결', 'a wide-open tone'), yeol: v28T('사람을 통해 움직이는 결', 'moves through people'), tti: v28T('약속·문서로 이어지는 결', 'carries into promises and papers'), pi: v28T('조용히 쌓는 결', 'a quiet, gathering tone'), ssangpi: v28T('작은 복이 두 배', 'small luck, doubled') }[rankKey] || '';
}

/* ---------- enter / draw ---------- */
function hwatuEnter() {
  if (!V28.db.hwatu) {
    v28LoadInto('hwatu', 'hw-pair-stage', function () { hwatuRenderAll(); });
    const st4 = $('hw-four-stage'); if (st4 && !V28.db.hwatu) st4.innerHTML = '<div class="fs-loading">' + escapeHtml(L(S['v28.loading'])) + '</div>';
    return;
  }
  hwatuRenderAll();
}
function hwatuWire() {
  if (HW.wired) return; HW.wired = true;
  const wire = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
  wire('btn-hw-pair-draw', function () { hwatuDraw('pair', false); });
  wire('btn-hw-pair-again', function () { hwatuDraw('pair', true); });
  wire('btn-hw-four-draw', function () { hwatuDraw('four', false); });
  wire('btn-hw-four-again', function () { hwatuDraw('four', true); });
  wire('hw-pair-stage', function () { if (!HW.pair || !HW.pair.revealed) hwatuDraw('pair', false); });
  wire('hw-four-stage', function () { if (!HW.four || !HW.four.revealed) hwatuDraw('four', false); });
  document.querySelectorAll('[data-hwsub]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      HW.sub = btn.getAttribute('data-hwsub') === 'four' ? 'four' : 'pair';
      const p = $('hw-pair'), f = $('hw-four');
      if (p) p.classList.toggle('hidden', HW.sub !== 'pair');
      if (f) f.classList.toggle('hidden', HW.sub !== 'four');
      document.querySelectorAll('[data-hwsub]').forEach(function (b) {
        const on = b.getAttribute('data-hwsub') === HW.sub;
        b.classList.toggle('active', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    });
  });
}
function hwatuDraw(spread, again) {
  const db = V28.db.hwatu; if (!db) { hwatuEnter(); return; }
  hwatuWire();
  const n = spread === 'four' ? 4 : 2;
  const seed = again ? v28RandSeed() : v28TodaySeed();
  const cards = v28Shuffle(db.cards, seed).slice(0, n);
  HW[spread] = { cards: cards, revealed: false, again: !!again };
  hwatuRenderSpread(spread);
  setTimeout(function () {
    if (HW[spread] && HW[spread].cards === cards) { HW[spread].revealed = true; hwatuRenderSpread(spread); }
  }, 90);
}
function hwatuRenderAll() {
  hwatuWire();
  hwatuRenderSpread('pair');
  hwatuRenderSpread('four');
}
function hwatuRerender() { if (V28.db.hwatu) hwatuRenderAll(); }

function hwatuRenderSpread(spread) {
  const db = V28.db.hwatu; if (!db) return;
  const stage = $(spread === 'four' ? 'hw-four-stage' : 'hw-pair-stage');
  const resEl = $(spread === 'four' ? 'hw-four-result' : 'hw-pair-result');
  if (!stage || !resEl) return;
  const n = spread === 'four' ? 4 : 2;
  const st = HW[spread];
  if (!st) {
    let backs = '';
    for (let i = 0; i < n; i++) backs += '<div class="hw-card hw-backonly"><div class="hw-inner"><div class="hw-face hw-back">' + hwatuBackSvg() + '</div><div class="hw-face hw-front"></div></div></div>';
    stage.innerHTML = backs + '<p class="hw-tap-prompt">' + escapeHtml(v28T(n === 4 ? '카드를 누르면 오늘의 4장이 펼쳐집니다' : '카드를 누르면 오늘의 짝점이 열립니다', 'Tap a card to draw today’s ' + n + ' cards')) + '</p>';
    stage.classList.add('is-empty');
    resEl.innerHTML = '';
    resEl.classList.add('hidden');
    return;
  }
  stage.classList.remove('is-empty');
  let cardsHtml = '';
  st.cards.forEach(function (c) {
    cardsHtml += '<div class="hw-card' + (st.revealed ? ' flipped' : '') + '" data-rank="' + c.rank + '"><div class="hw-inner">' +
      '<div class="hw-face hw-back">' + hwatuBackSvg() + '</div>' +
      '<div class="hw-face hw-front">' + hwatuFrontHtml(db, c) + '</div>' +
      '</div>' +
      (st.revealed ? '<div class="hw-cardmeta"><span class="hw-cap">' + escapeHtml(hwCardCap(db, c)) + '</span>' +
        '<p class="hw-mean" data-card-id="' + escapeHtml(c.id) + '">' + escapeHtml(v28F(c, 'short_meaning')) + '</p></div>' : '') + '</div>';
  });
  stage.innerHTML = cardsHtml;
  if (!st.revealed) { resEl.classList.add('hidden'); resEl.innerHTML = ''; return; }
  resEl.classList.remove('hidden');
  resEl.innerHTML = spread === 'four' ? hwatuFourResultHtml(db, st) : hwatuPairResultHtml(db, st);
}

/* ---------- pair result ---------- */
const HW_SEASON = m => m <= 3 ? 0 : m <= 6 ? 1 : m <= 9 ? 2 : 3;
function hwatuPairHeadline(db, c1, c2) {
  const m1 = db.months[c1.month - 1], m2 = db.months[c2.month - 1];
  const k1 = v28O(m1.folk_keyword), k2 = v28O(m2.folk_keyword);
  if (c1.month === c2.month) return v28T('‘' + k1 + '’ 하나가 두 배로 선명한 하루', 'One theme, doubled: “' + k1 + '”');
  return v28T('오늘의 화두는 ‘' + k1 + '’, 이어지는 결은 ‘' + k2 + '’', 'Theme: “' + k1 + '” — tone: “' + k2 + '”');
}
function hwatuPairSeason(c1, c2) {
  const s1 = HW_SEASON(c1.month), s2 = HW_SEASON(c2.month);
  if (s1 === s2) return v28T('같은 계절의 결 — 한 방향으로 모입니다.', 'Same season — one steady direction.');
  if (s2 === (s1 + 1) % 4) return v28T('다음 계절로 흐름이 열립니다.', 'The flow opens into the next season.');
  return v28T('앞 계절로 돌아가는 흐름 — 되돌아보고 점검하세요.', 'The flow turns back a season — review and check.');
}
function hwatuPairResultHtml(db, st) {
  const cards = st.cards, c1 = cards[0], c2 = cards[1];
  const m1 = db.months[c1.month - 1], m2 = db.months[c2.month - 1];
  const combos = hwatuCombos(db, cards, 'daily_pair');
  let score = cards.reduce((s, c) => s + hwatuBase(c), 0);
  combos.forEach(cb => { score += (cb.fortune_bonus || 0); });
  const mood = score >= 10 ? 3 : score >= 7 ? 2 : score >= 4 ? 1 : 0;
  const ms = db.spreads.daily_pair.mood_scale[mood];
  const moodLabel = v28F(ms, 'label');
  const moodLine = v28O(ms);
  const locked = !isUnlocked('hwatu');

  const cardLines = cards.map(function (c) {
    const m = db.months[c.month - 1];
    return '<div class="hw-cl"><span class="hw-cl-tag">' + escapeHtml(v28T(m.month + '월 ' + m.name_kr + ' · ', mEn(m.month) + ' ' + m.name_en + ' · ') + hwRankShort(c.rank)) + v28Q(hwRankGloss(c.rank)) + '</span>' +
      '<p>' + escapeHtml(v28F(c, 'short_meaning')) + '</p></div>';
  }).join('');

  /* detail (paid) */
  const monthBlocks = [m1, m2].map(function (m) {
    return '<div class="hw-mblock"><h5>' + escapeHtml(v28T(m.month + '월 ' + m.name_kr + ' — ', mEn(m.month) + ' ' + m.name_en + ' — ') + v28O(m.folk_keyword)) + '</h5>' +
      '<p><b>' + escapeHtml(v28T('재물', 'Wealth')) + '</b> ' + escapeHtml(v28O(m.wealth)) + '</p>' +
      '<p><b>' + escapeHtml(v28T('인연', 'Bond')) + '</b> ' + escapeHtml(v28O(m.relationship)) + '</p>' +
      '<p><b>' + escapeHtml(v28T('일', 'Work')) + '</b> ' + escapeHtml(v28O(m.career)) + '</p>' +
      '<p><b>' + escapeHtml(v28T('주의', 'Caution')) + '</b> ' + escapeHtml(v28O(m.caution)) + '</p></div>';
  }).join('');
  const comboReads = combos.map(function (cb) {
    return '<div class="hw-combo-read"><b>' + escapeHtml(v28F(cb, 'name')) + (cb.fortune_bonus ? ' +' + cb.fortune_bonus : '') + '</b><p>' + escapeHtml(v28F(cb, 'reading')) + '</p></div>';
  }).join('');
  const bestCard = cards.slice().sort((a, b) => hwatuBase(b) - hwatuBase(a))[0];
  const lucky = v28O(db.months[bestCard.month - 1].lucky_note);

  let detailHtml = '';
  if (!locked) {
    detailHtml = '<div class="hw-detail" id="hw-pair-detail">' + v28DetailHead(v28T('상세 풀이', 'Detailed reading'), 'hwatu') +
      monthBlocks + (comboReads ? '<div class="hw-combo-reads"><h5>' + escapeHtml(v28T('조합 풀이', 'Combination readings')) + '</h5>' + comboReads + '</div>' : '') +
      '<p class="hw-lucky"><b>' + escapeHtml(v28T('오늘의 한마디', 'Line for today')) + '</b> ' + escapeHtml(lucky) + '</p></div>';
  } else {
    const prev = [v28T('재물 — ', 'Wealth — ') + v28O(m1.wealth), v28T('인연 — ', 'Bond — ') + v28O(m2.relationship), v28T('일 — ', 'Work — ') + v28O(m1.career), v28T('주의 — ', 'Caution — ') + v28O(m2.caution)];
    detailHtml = v28PaywallHtml('hwatu', 'hwatu-pair', {
      head: v28T('상세 화투 풀이 열기', 'Open the detailed hwatu reading'),
      desc: v28T('두 달의 재물·인연·일·주의 전체 풀이와 조합 해설, 오늘의 한마디가 열립니다.', 'Opens both months’ wealth, bond, work and caution lines, the combination readings and today’s line.'),
      preview: prev.map(p => p.slice(0, 62) + '…'),
      btn: v28T('상세 풀이 보기', 'Open the detailed reading')
    });
  }

  v28SetShare('hwatu-pair', v28T('FateLens 화투점 · 오늘의 짝점', 'FateLens Hwatu · Today’s pair'),
    v28T('🀄 FateLens 화투점 — 오늘의 짝점\n', '🀄 FateLens Hwatu — today’s pair\n') +
    hwCardLabel(db, c1) + ' + ' + hwCardLabel(db, c2) + ' · ' + moodLabel + ' ' + score + v28T('점', ' pts') + '\n' + hwatuPairHeadline(db, c1, c2), 'tarot');

  return '<div class="hw-result-in" id="hw-pair-res">' +
    '<div class="hw-hero">' +
      '<div class="hw-hero-top"><span class="hw-grade mood-' + mood + '">' + escapeHtml(moodLabel) + '</span><span class="hw-score">' + score + escapeHtml(v28T('점', ' pts')) + '</span></div>' +
      '<p class="hw-headline">' + escapeHtml(hwatuPairHeadline(db, c1, c2)) + '</p>' +
      '<p class="hw-mood">' + escapeHtml(moodLine) + '</p>' +
      '<p class="hw-season">' + escapeHtml(hwatuPairSeason(c1, c2)) + '</p>' +
    '</div>' +
    hwatuComboBadges(combos) +
    '<div class="hw-cardlines">' + cardLines + '</div>' +
    detailHtml +
    v28WisdomBlock('hwatu', 'hwatu_pair', 'general') +
    v28ShareBtn('hwatu-pair') +
  '</div>';
}

/* ---------- 4-card result ---------- */
function hwatuFourResultHtml(db, st) {
  const cards = st.cards;
  const combos = hwatuCombos(db, cards, 'lucky_4');
  let score = cards.reduce((s, c) => s + hwatuBase(c), 0);
  combos.forEach(cb => { score += (cb.fortune_bonus || 0); });
  const g = hwatuGrade(db, score);
  const gradeLabel = lang === 'ko' ? g.grade : (g.grade_en || g.grade);
  const mood = g.mood;
  const ms = db.spreads.daily_pair.mood_scale[mood] || db.spreads.daily_pair.mood_scale[0];
  const positions = db.spreads.lucky_4.positions;
  const locked = !isUnlocked('hwatu');

  const seatsFree = cards.map(function (c, i) {
    const pos = positions[i];
    return '<div class="hw-seat"><span class="hw-seat-l">' + escapeHtml(v28F(pos, 'label')) + '</span>' +
      '<span class="hw-seat-c">' + escapeHtml(v28T(c.month + '월 ', mEn(c.month) + ' ') + hwRankShort(c.rank)) + v28Q(hwRankGloss(c.rank)) + '</span>' +
      '<p>' + escapeHtml(v28F(c, 'short_meaning')) + '</p></div>';
  }).join('');

  const seatsFull = cards.map(function (c, i) {
    const pos = positions[i];
    const m = db.months[c.month - 1];
    const field = pos.month_field; /* wealth | relationship | career | caution */
    const rk = hwToneRank(c);
    const line = v28O(m[field] || {});
    const tone = hwToneText(rk, field);
    return '<div class="hw-seat hw-seat-full"><span class="hw-seat-l">' + escapeHtml(v28F(pos, 'label')) + '</span>' +
      '<span class="hw-seat-c">' + escapeHtml(v28T(m.month + '월 ' + m.name_kr + ' · ', mEn(m.month) + ' ' + m.name_en + ' · ') + hwRankShort(c.rank)) + '</span>' +
      '<p>' + (field === 'caution' ? escapeHtml(line) + (tone ? ' ' + escapeHtml(tone) : '') : (tone ? '<b class="hw-tone">' + escapeHtml(tone) + '</b> ' : '') + escapeHtml(line)) + '</p></div>';
  }).join('');

  const comboReads = combos.map(function (cb) {
    return '<div class="hw-combo-read"><b>' + escapeHtml(v28F(cb, 'name')) + (cb.fortune_bonus ? ' +' + cb.fortune_bonus : '') + '</b><p>' + escapeHtml(v28F(cb, 'reading')) + '</p></div>';
  }).join('');
  const bestCard = cards.slice().sort((a, b) => hwatuBase(b) - hwatuBase(a))[0];
  const lucky = v28O(db.months[bestCard.month - 1].lucky_note);

  let detailHtml = '';
  if (!locked) {
    detailHtml = '<div class="hw-detail" id="hw-four-detail">' + v28DetailHead(v28T('4장 전체 해석', 'Full four-card reading'), 'hwatu') +
      '<div class="hw-seats hw-seats-full">' + seatsFull + '</div>' +
      (comboReads ? '<div class="hw-combo-reads"><h5>' + escapeHtml(v28T('조합 풀이', 'Combination readings')) + '</h5>' + comboReads + '</div>' : '') +
      '<p class="hw-lucky"><b>' + escapeHtml(v28T('오늘의 한마디', 'Line for today')) + '</b> ' + escapeHtml(lucky) + '</p></div>';
  } else {
    const prev = cards.map(function (c, i) {
      const m = db.months[c.month - 1]; const pos = positions[i];
      return v28F(pos, 'label') + ' — ' + v28O(m[pos.month_field] || {}).slice(0, 46) + '…';
    });
    detailHtml = v28PaywallHtml('hwatu', 'hwatu-four', {
      head: v28T('4장 전체 해석 열기', 'Open the full four-card reading'),
      desc: v28T('네 자리(재물·인연·일·주의)의 전체 풀이와 조합 해설, 오늘의 한마디가 열립니다.', 'Opens the full lines for all four seats (wealth, bond, work, caution), the combination readings and today’s line.'),
      preview: prev,
      btn: v28T('4장 전체 해석 보기', 'Open the full reading')
    });
  }

  v28SetShare('hwatu-four', v28T('FateLens 화투점 · 4장 펼침', 'FateLens Hwatu · 4-card spread'),
    v28T('🀄 FateLens 화투점 — 재물·인연·일·주의 4장\n', '🀄 FateLens Hwatu — wealth · bond · work · caution\n') +
    cards.map(c => hwCardLabel(db, c)).join(' / ') + '\n' + gradeLabel + ' ' + score + v28T('점', ' pts') +
    (combos.length ? ' · ' + combos.map(cb => v28F(cb, 'name')).join(', ') : ''), 'tarot');

  return '<div class="hw-result-in" id="hw-four-res">' +
    '<div class="hw-hero">' +
      '<div class="hw-hero-top"><span class="hw-grade mood-' + mood + '">' + escapeHtml(gradeLabel) + '</span><span class="hw-score">' + score + escapeHtml(v28T('점', ' pts')) + '</span></div>' +
      '<p class="hw-mood">' + escapeHtml(v28O(ms)) + '</p>' +
    '</div>' +
    hwatuComboBadges(combos) +
    '<div class="hw-seats">' + seatsFree + '</div>' +
    detailHtml +
    v28WisdomBlock('hwatu', 'hwatu_four', hwatuFourTopic(cards)) +
    v28ShareBtn('hwatu-four') +
  '</div>';
}
function hwatuFourTopic(cards) {
  const map = ['wealth', 'love', 'work', 'general'];
  let best = 0, bestV = -1;
  cards.forEach(function (c, i) { const v = hwatuBase(c); if (v > bestV) { bestV = v; best = i; } });
  return map[best] || 'general';
}


/* ============================================================
   FateLens v2.8 — 트럼프(카르토맨시) 카드점
   · 오늘의 1장 / 재물·인연·일·주의 4장 펼침
   · ♥♦♣♠ 클래식 카드 + 빨강·검정 비율 + 같은 숫자 짝 조합 + [?] 용어
   ============================================================ */

const TR_RED = '#c0392b', TR_BLK = '#1f2421';
const TR = { sub: 'one', one: null, four: null, wired: false };
const CARTO_GLOSS = { wish_card_hearts_9: 'sowoncard', ace_spades_turning: 'spadea', all_red: 'colorman', all_black: 'colorman', red_majority: 'colorman', black_majority: 'colorman', color_balance: 'colorman' };
const TR_COURT = { J: 'Jack', Q: 'Queen', K: 'King' };

/* ---------- v2.9 트럼프 52장 — 실물 클래식 카드 ----------
   1) J/Q/K 12장 + 스페이드 A: 수퍼에서 파는 클래식 인물 카드(양면 대칭) 실제 이미지 + 좌상·우하 인덱스
   2) 2~10 · A♥/A♦/A♣: 정통 수퍼 카드 문양 배열(빨강 #c81e1e / 검정 #111111) 깔끔한 흰 카드 */
var TR_PIP = {
  hearts: 'M0 7.5C-9.5 -0.5 -9.5 -9.5 -3 -9.5C-0.8 -9.5 0 -7.6 0 -6.4C0 -7.6 0.8 -9.5 3 -9.5C9.5 -9.5 9.5 -0.5 0 7.5Z',
  diamonds: 'M0 -10.5L8 0L0 10.5L-8 0Z',
  spades: 'M0 -10.5C6.5 -4.2 10 -0.2 10 3.6C10 7.4 5.4 8.6 2.6 5.8L3.4 10.4H-3.4L-2.6 5.8C-5.4 8.6 -10 7.4 -10 3.6C-10 -0.2 -6.5 -4.2 0 -10.5Z',
  clubs: 'M0 -10.5a4.1 4.1 0 0 1 3.5 6.2 4.1 4.1 0 1 1 -7 0A4.1 4.1 0 0 1 0 -10.5zM-1.6 3.2L-4 10.4H4L1.6 3.2Z'
};
var TR_PIP_LAYOUT = {
  '2': [[60, 46, 0], [60, 134, 1]],
  '3': [[60, 46, 0], [60, 90, 0], [60, 134, 1]],
  '4': [[40, 46, 0], [80, 46, 0], [40, 134, 1], [80, 134, 1]],
  '5': [[40, 46, 0], [80, 46, 0], [60, 90, 0], [40, 134, 1], [80, 134, 1]],
  '6': [[40, 46, 0], [80, 46, 0], [40, 90, 0], [80, 90, 0], [40, 134, 1], [80, 134, 1]],
  '7': [[40, 46, 0], [80, 46, 0], [60, 68, 0], [40, 90, 0], [80, 90, 0], [40, 134, 1], [80, 134, 1]],
  '8': [[40, 46, 0], [80, 46, 0], [40, 75, 0], [80, 75, 0], [40, 105, 1], [80, 105, 1], [40, 134, 1], [80, 134, 1]],
  '9': [[40, 46, 0], [80, 46, 0], [40, 75, 0], [80, 75, 0], [60, 90, 0], [40, 105, 1], [80, 105, 1], [40, 134, 1], [80, 134, 1]],
  '10': [[40, 46, 0], [80, 46, 0], [40, 68, 0], [80, 68, 0], [40, 90, 0], [80, 90, 0], [40, 112, 1], [80, 112, 1], [40, 134, 1], [80, 134, 1]]
};
function trumpAssetPath(card) {
  if (card.suit === 'spades' && card.rank === 'A') return 'assets/cards/trump/spades-A.webp';
  if (card.is_court) return 'assets/cards/trump/' + card.suit + '-' + card.rank + '.webp';
  return '';
}
function trumpIndexSvg(card, col, chip) {
  const pip = TR_PIP[card.suit] || TR_PIP.spades;
  const rank = String(card.rank);
  const fs = rank.length > 1 ? 13.5 : 16;
  return (chip ? '<rect x="2" y="2" width="22" height="32" rx="4" fill="#ffffff" fill-opacity="0.93"/>' : '') +
    '<text x="13" y="20" text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" font-size="' + fs + '" font-weight="700" fill="' + col + '">' + escapeHtml(rank) + '</text>' +
    '<g transform="translate(13,27.5) scale(0.5)" fill="' + col + '"><path d="' + pip + '"/></g>';
}
function trumpCardSvg(card, label) {
  const red = card.color === 'red';
  const col = red ? '#c81e1e' : '#111111';
  const rank = String(card.rank), suit = card.suit;
  const img = trumpAssetPath(card);
  const aria = escapeHtml(label || '');
  if (img) {
    /* 클래식 인물 카드 · 스페이드 A — 실제 이미지 + 좌상·우하 인덱스 */
    const cid = 'trclip-' + suit + '-' + rank;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180" class="tr-svg" role="img" aria-label="' + aria + '">' +
      '<defs><clipPath id="' + cid + '"><rect x="1" y="1" width="118" height="178" rx="10"/></clipPath></defs>' +
      '<rect x="1" y="1" width="118" height="178" rx="10" fill="#ffffff"/>' +
      '<g clip-path="url(#' + cid + ')"><image href="' + img + '" x="1" y="1" width="118" height="178" preserveAspectRatio="xMidYMid slice"/></g>' +
      '<rect x="1" y="1" width="118" height="178" rx="10" fill="none" stroke="#cfc8b6" stroke-width="1.4"/>' +
      '<g>' + trumpIndexSvg(card, col, true) + '</g>' +
      '<g transform="rotate(180 60 90)">' + trumpIndexSvg(card, col, true) + '</g>' +
      '</svg>';
  }
  /* 숫자 카드 2~10 · A♥/A♦/A♣ — 정통 문양 배열 */
  const pip = TR_PIP[suit] || TR_PIP.spades;
  let body = '';
  if (rank === 'A') {
    body = '<g transform="translate(60,92) scale(3.1)" fill="' + col + '"><path d="' + pip + '"/></g>';
  } else {
    const lay = TR_PIP_LAYOUT[rank] || TR_PIP_LAYOUT['2'];
    body = lay.map(function (p) {
      const rot = p[2] ? ' rotate(180)' : '';
      return '<g transform="translate(' + p[0] + ',' + p[1] + ')' + rot + ' scale(0.95)" fill="' + col + '"><path d="' + pip + '"/></g>';
    }).join('');
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180" class="tr-svg" role="img" aria-label="' + aria + '">' +
    '<rect x="1" y="1" width="118" height="178" rx="10" fill="#ffffff" stroke="#cfc8b6" stroke-width="1.4"/>' +
    '<rect x="5" y="5" width="110" height="170" rx="7" fill="none" stroke="#e8e2d2" stroke-width="0.7"/>' +
    body +
    '<g>' + trumpIndexSvg(card, col, false) + '</g>' +
    '<g transform="rotate(180 60 90)">' + trumpIndexSvg(card, col, false) + '</g>' +
    '</svg>';
}
function trumpBackSvg() {
  let lines = '';
  for (let i = 0; i < 6; i++) lines += '<path d="M' + (6 + i * 20) + ' 6L6 ' + (6 + i * 28) + '" stroke="#e3c888" stroke-width="0.7" opacity="0.2"/>';
  for (let i = 0; i < 6; i++) lines += '<path d="M' + (114 - i * 20) + ' 174L114 ' + (174 - i * 28) + '" stroke="#e3c888" stroke-width="0.7" opacity="0.2"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180" class="tr-svg" aria-hidden="true">' +
    '<rect x="1" y="1" width="118" height="178" rx="10" fill="#1c2a44"/>' + lines +
    '<rect x="5" y="5" width="110" height="170" rx="7" fill="none" stroke="#e3c888" stroke-width="0.8" opacity="0.85"/>' +
    '<circle cx="60" cy="90" r="20" fill="none" stroke="#e3c888" stroke-width="1.4"/>' +
    '<path d="M60 75l8 15-8 15-8-15z" fill="none" stroke="#e3c888" stroke-width="1.4"/></svg>';
}

/* ---------- combo evaluation (from cartomancy combos[].condition) ---------- */
function trumpComboFires(cb, cards) {
  const c = cb.condition || {};
  const ids = cards.map(x => x.id), ranks = cards.map(x => x.rank), suits = cards.map(x => x.suit), colors = cards.map(x => x.color);
  const reds = colors.filter(x => x === 'red').length, blacks = colors.length - reds;
  const cntRank = r => ranks.filter(x => x === r).length;
  const rankMap = {}; ranks.forEach(r => { rankMap[r] = (rankMap[r] || 0) + 1; });
  const suitMap = {}; suits.forEach(s => { suitMap[s] = (suitMap[s] || 0) + 1; });
  const maxRank = Math.max.apply(null, Object.values(rankMap));
  const maxSuit = Math.max.apply(null, Object.values(suitMap));
  switch (c.type) {
    case 'color_all': return cards.length >= (c.min_cards || 2) && colors.every(x => x === c.color);
    case 'color_majority': return c.color === 'red' ? (reds > blacks) : (blacks > reds);
    case 'color_equal': return cards.length >= (c.min_cards || 2) && reds === blacks;
    case 'rank_count': {
      if (c.exact != null) return maxRank === c.exact;
      if (cb.id === 'sevens_pair') return cntRank('7') >= 2;
      if (cb.id === 'tens_pair') return cntRank('10') >= 2;
      return false;
    }
    case 'max_suit_count': return maxSuit === c.exact;
    case 'rank_pair_present': return (c.ranks || []).every(r => ranks.indexOf(r) >= 0);
    case 'same_suit_rank_pair': return suitedRankPair(cards, c.ranks || []);
    case 'suit_pair_present': return (c.suits || []).every(s => suits.indexOf(s) >= 0);
    case 'contains_card': return ids.indexOf(c.card_id) >= 0;
    case 'court_count': return cards.filter(x => x.is_court).length >= c.min;
    default: return false;
  }
}
function suitedRankPair(cards, rk) {
  const suits = Array.from(new Set(cards.map(c => c.suit)));
  return suits.some(s => { const rs = cards.filter(c => c.suit === s).map(c => c.rank); return rk.every(r => rs.indexOf(r) >= 0); });
}
function trumpCombos(db, cards, spreadId) {
  const out = (db.combos || []).filter(cb => (cb.applies_to || []).indexOf(spreadId) >= 0 && trumpComboFires(cb, cards));
  out.sort((a, b) => (a.priority || 99) - (b.priority || 99));
  return out;
}
function trumpGrade(db, score) {
  const gs = db.spreads.cross_4.scoring.grades;
  for (let i = 0; i < gs.length; i++) if (score >= gs[i].min) return gs[i];
  return gs[gs.length - 1];
}
function trumpComboBadges(combos) {
  if (!combos.length) return '';
  return '<div class="hw-combo-row tr-combo-row">' + combos.map(function (cb) {
    const g = CARTO_GLOSS[cb.id];
    return '<span class="hw-badge tr-badge tone-' + (cb.tone || 'neutral') + '">' + escapeHtml(v28F(cb, 'name')) + (g ? v28Q(g) : '') + (cb.fortune_bonus ? '<b>+' + cb.fortune_bonus + '</b>' : '') + '</span>';
  }).join('') + '</div>';
}
function trumpCardName(card) { return v28T(card.name_kr, card.name_en); }

/* ---------- enter / draw ---------- */
function trumpEnter() {
  if (!V28.db.cartomancy) {
    v28LoadInto('cartomancy', 'tr-one-stage', function () { trumpRenderAll(); });
    const s4 = $('tr-four-stage'); if (s4 && !V28.db.cartomancy) s4.innerHTML = '<div class="fs-loading">' + escapeHtml(L(S['v28.loading'])) + '</div>';
    return;
  }
  trumpRenderAll();
}
function trumpWire() {
  if (TR.wired) return; TR.wired = true;
  const wire = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
  wire('btn-tr-one-draw', function () { trumpDraw('one', false); });
  wire('btn-tr-one-again', function () { trumpDraw('one', true); });
  wire('btn-tr-four-draw', function () { trumpDraw('four', false); });
  wire('btn-tr-four-again', function () { trumpDraw('four', true); });
  wire('tr-one-stage', function () { if (!TR.one || !TR.one.revealed) trumpDraw('one', false); });
  wire('tr-four-stage', function () { if (!TR.four || !TR.four.revealed) trumpDraw('four', false); });
  document.querySelectorAll('[data-trsub]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      TR.sub = btn.getAttribute('data-trsub') === 'four' ? 'four' : 'one';
      const p = $('tr-one'), f = $('tr-four');
      if (p) p.classList.toggle('hidden', TR.sub !== 'one');
      if (f) f.classList.toggle('hidden', TR.sub !== 'four');
      document.querySelectorAll('[data-trsub]').forEach(function (b) {
        const on = b.getAttribute('data-trsub') === TR.sub;
        b.classList.toggle('active', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    });
  });
}
function trumpDraw(spread, again) {
  const db = V28.db.cartomancy; if (!db) { trumpEnter(); return; }
  trumpWire();
  const n = spread === 'four' ? 4 : 1;
  const seed = again ? v28RandSeed() : (v28TodaySeed() ^ 0x5bd1e995);
  const cards = v28Shuffle(db.cards, seed).slice(0, n);
  TR[spread] = { cards: cards, revealed: false };
  trumpRenderSpread(spread);
  setTimeout(function () {
    if (TR[spread] && TR[spread].cards === cards) { TR[spread].revealed = true; trumpRenderSpread(spread); }
  }, 90);
}
function trumpRenderAll() { trumpWire(); trumpRenderSpread('one'); trumpRenderSpread('four'); }
function trumpRerender() { if (V28.db.cartomancy) trumpRenderAll(); }

function trumpRenderSpread(spread) {
  const db = V28.db.cartomancy; if (!db) return;
  const stage = $(spread === 'four' ? 'tr-four-stage' : 'tr-one-stage');
  const resEl = $(spread === 'four' ? 'tr-four-result' : 'tr-one-result');
  if (!stage || !resEl) return;
  const n = spread === 'four' ? 4 : 1;
  const st = TR[spread];
  if (!st) {
    let backs = '';
    for (let i = 0; i < n; i++) backs += '<div class="tr-card hw-backonly"><div class="tr-inner"><div class="hw-face hw-back">' + trumpBackSvg() + '</div><div class="hw-face hw-front"></div></div></div>';
    stage.innerHTML = backs + '<p class="hw-tap-prompt">' + escapeHtml(v28T(n === 4 ? '카드를 누르면 오늘의 4장이 펼쳐집니다' : '카드를 누르면 오늘의 1장이 열립니다', 'Tap a card to draw today’s ' + n + ' card' + (n > 1 ? 's' : ''))) + '</p>';
    stage.classList.add('is-empty');
    resEl.innerHTML = ''; resEl.classList.add('hidden');
    return;
  }
  stage.classList.remove('is-empty');
  let html = '';
  st.cards.forEach(function (c) {
    html += '<div class="tr-card' + (st.revealed ? ' flipped' : '') + '"><div class="tr-inner">' +
      '<div class="hw-face hw-back">' + trumpBackSvg() + '</div>' +
      '<div class="hw-face hw-front">' + trumpCardSvg(c, trumpCardName(c)) + '</div>' +
      '</div>' +
      (st.revealed ? '<div class="tr-cardmeta">' + (st.cards.length > 1 ? '<span class="hw-cap">' + escapeHtml(trumpCardName(c)) + '</span>' : '') +
        '<p class="hw-mean" data-card-id="' + escapeHtml(c.id) + '">' + escapeHtml(v28F(c, 'short_meaning')) + '</p></div>' : '') + '</div>';
  });
  stage.innerHTML = html;
  if (!st.revealed) { resEl.classList.add('hidden'); resEl.innerHTML = ''; return; }
  resEl.classList.remove('hidden');
  resEl.innerHTML = spread === 'four' ? trumpFourResultHtml(db, st) : trumpOneResultHtml(db, st);
}

/* ---------- 오늘의 1장 ---------- */
function trumpOneResultHtml(db, st) {
  const card = st.cards[0];
  const suit = db.suits.filter(s => s.key === card.suit)[0] || db.suits[0];
  const rank = db.ranks.filter(r => r.key === card.rank)[0] || { keyword_kr: '', keyword_en: '' };
  const combos = trumpCombos(db, [card], 'daily_1');
  const locked = !isUnlocked('trump');
  const mood = db.spreads.daily_1.mood_hint[card.color];
  const suitFocus = db.spreads.daily_1.suit_focus[card.suit];
  const field = card.suit === 'hearts' ? 'relationship' : card.suit === 'diamonds' ? 'wealth' : card.suit === 'clubs' ? 'career' : 'caution';

  let detailHtml = '';
  if (!locked) {
    detailHtml = '<div class="tr-detail" id="tr-one-detail">' + v28DetailHead(v28T('상세 풀이', 'Detailed reading'), 'trump') +
      '<p class="tr-detail-p">' + escapeHtml(v28F(card, 'detail')) + '</p>' +
      '<div class="tr-kv"><span class="tr-k">' + escapeHtml(v28T('문양', 'Suit')) + '</span><span>' + escapeHtml(v28T(suit.name_kr + ' — ' + suit.domain_kr, suit.name_en + ' — ' + suit.domain_en)) + '</span></div>' +
      '<div class="tr-kv"><span class="tr-k">' + escapeHtml(v28T('숫자', 'Rank')) + '</span><span>' + escapeHtml(rank.name_kr + ' · ' + rank.keyword_kr) + '</span></div>' +
      '<div class="tr-kv"><span class="tr-k">' + escapeHtml(v28T('오늘의 한 줄', 'Line for today')) + '</span><span>' + escapeHtml(v28F(card, field)) + '</span></div>' +
      '<p class="tr-suit-sum">' + escapeHtml(v28F(suit, 'summary')) + '</p>' +
      comboReadsHtml(combos) + '</div>';
  } else {
    detailHtml = v28PaywallHtml('trump', 'trump-one', {
      head: v28T('오늘의 카드 상세 풀이 열기', 'Open the detailed card reading'),
      desc: v28T('카드의 자세한 뜻과 문양·숫자 풀이, 오늘의 한 줄이 열립니다.', 'Opens the full card meaning, the suit and rank reading and today’s line.'),
      preview: [v28F(card, 'detail').slice(0, 62) + '…', v28F(card, field).slice(0, 56) + '…'],
      btn: v28T('상세 풀이 보기', 'Open the detailed reading')
    });
  }

  v28SetShare('trump-one', v28T('FateLens 트럼프 카드점 · 오늘의 1장', 'FateLens Trump card · Today’s single card'),
    v28T('🃏 FateLens 트럼프 카드점 — 오늘의 1장\n', '🃏 FateLens Trump card reading — today’s card\n') +
    trumpCardName(card) + ' — ' + v28F(card, 'short_meaning'), 'tarot');

  return '<div class="tr-result-in" id="tr-one-res">' +
    '<div class="tr-hero">' +
      '<div class="tr-card-big">' + trumpCardSvg(card, trumpCardName(card)) + '</div>' +
      '<div class="tr-hero-info">' +
        '<div class="tr-kicker">' + escapeHtml(v28T('오늘의 1장 · ', 'Today’s card · ') + (card.color === 'red' ? v28T('빨강 ', 'Red ') : v28T('검정 ', 'Black ')) + suit.symbol) + '</div>' +
        '<div class="tr-name">' + escapeHtml(trumpCardName(card)) + '</div>' +
        (lang === 'ko' ? '<div class="tr-en">' + escapeHtml(card.name_en) + '</div>' : '') +
        '<div class="tr-pills"><span class="tr-pill ' + (card.color === 'red' ? 'red' : 'black') + '">' + escapeHtml(v28O(mood)) + '</span></div>' +
      '</div>' +
    '</div>' +
    '<p class="tr-short">' + escapeHtml(v28F(card, 'short_meaning')) + '</p>' +
    '<div class="tr-suitline">' + escapeHtml(v28O(suitFocus)) + '</div>' +
    trumpComboBadges(combos) +
    detailHtml +
    v28WisdomBlock('trump', 'trump_one', card.suit === 'hearts' ? 'love' : card.suit === 'diamonds' ? 'wealth' : card.suit === 'clubs' ? 'work' : 'general') +
    v28ShareBtn('trump-one') +
  '</div>';
}
function comboReadsHtml(combos) {
  if (!combos.length) return '';
  return '<div class="hw-combo-reads"><h5>' + escapeHtml(v28T('조합 풀이', 'Combination readings')) + '</h5>' + combos.map(function (cb) {
    return '<div class="hw-combo-read"><b>' + escapeHtml(v28F(cb, 'name')) + (cb.fortune_bonus ? ' +' + cb.fortune_bonus : '') + '</b><p>' + escapeHtml(v28F(cb, 'reading')) + '</p></div>';
  }).join('') + '</div>';
}

/* ---------- 4장 펼침 ---------- */
function trumpFourResultHtml(db, st) {
  const cards = st.cards;
  const combos = trumpCombos(db, cards, 'cross_4');
  let score = cards.reduce((s, c) => s + (Number(c.rank_weight) || 1), 0);
  combos.forEach(cb => { score += (Number(cb.fortune_bonus) || 0); });
  score = Math.round(score * 10) / 10;
  const g = trumpGrade(db, score);
  const gradeLabel = lang === 'ko' ? g.grade : (g.grade_en || g.grade);
  const reds = cards.filter(c => c.color === 'red').length, blacks = cards.length - reds;
  const locked = !isUnlocked('trump');
  const positions = db.spreads.cross_4.positions;
  const RANKNOTE_HI = v28T('크게 움직이는 자리', 'a large-moving seat');
  const RANKNOTE_LO = v28T('작게, 확인하며', 'small, and check as you go');

  const seatsFree = cards.map(function (c, i) {
    const pos = positions[i];
    return '<div class="tr-seat"><span class="tr-seat-l">' + escapeHtml(v28F(pos, 'label')) + '</span>' +
      '<div class="tr-mini">' + trumpCardSvg(c, trumpCardName(c)) + '</div>' +
      '<span class="tr-seat-c">' + escapeHtml(trumpCardName(c)) + '</span>' +
      '<p>' + escapeHtml(v28F(c, 'short_meaning')) + '</p></div>';
  }).join('');

  const seatsFull = cards.map(function (c, i) {
    const pos = positions[i];
    const fieldKey = lang === 'ko' ? pos.field_kr : pos.field_en;
    const w = Number(c.rank_weight) || 1;
    const note = w >= 1.3 ? RANKNOTE_HI : (w < 1.0 ? RANKNOTE_LO : '');
    const rk = db.ranks.filter(r => r.key === c.rank)[0] || { keyword_kr: '', keyword_en: '' };
    return '<div class="tr-seat tr-seat-full"><span class="tr-seat-l">' + escapeHtml(v28F(pos, 'label')) + '</span>' +
      '<span class="tr-seat-c">' + escapeHtml(trumpCardName(c)) + ' · ' + escapeHtml(v28T(rk.keyword_kr, rk.keyword_en)) + '</span>' +
      '<p>' + escapeHtml(c[fieldKey] || '') + (note ? ' <em class="tr-note">' + escapeHtml(note) + '</em>' : '') + '</p></div>';
  }).join('');

  const scoreNote = v28T(db.spreads.cross_4.scoring.note_kr, db.spreads.cross_4.scoring.note_en);

  let detailHtml = '';
  if (!locked) {
    detailHtml = '<div class="tr-detail" id="tr-four-detail">' + v28DetailHead(v28T('4장 전체 해석', 'Full four-card reading'), 'trump') +
      '<div class="tr-seats tr-seats-full">' + seatsFull + '</div>' +
      comboReadsHtml(combos) +
      '<p class="tr-score-note">' + escapeHtml(scoreNote) + '</p></div>';
  } else {
    const prev = cards.map(function (c, i) {
      const pos = positions[i]; const fk = lang === 'ko' ? pos.field_kr : pos.field_en;
      return v28F(pos, 'label') + ' — ' + String(c[fk] || '').slice(0, 44) + '…';
    });
    detailHtml = v28PaywallHtml('trump', 'trump-four', {
      head: v28T('4장 전체 해석 열기', 'Open the full four-card reading'),
      desc: v28T('네 자리(재물·인연·일·주의)의 전체 해석과 조합 풀이가 열립니다.', 'Opens the full lines for all four seats (wealth, bond, work, caution) and the combination readings.'),
      preview: prev,
      btn: v28T('4장 전체 해석 보기', 'Open the full reading')
    });
  }

  v28SetShare('trump-four', v28T('FateLens 트럼프 카드점 · 4장 펼침', 'FateLens Trump card · 4-card spread'),
    v28T('🃏 FateLens 트럼프 카드점 — 4장 펼침\n', '🃏 FateLens Trump card reading — 4-card spread\n') +
    cards.map(trumpCardName).join(', ') + '\n' + gradeLabel + ' ' + score + v28T('점', ' pts') + ' · ' + v28T('빨강 ', 'red ') + reds + ' · ' + v28T('검정 ', 'black ') + blacks +
    (combos.length ? ' · ' + combos.map(cb => v28F(cb, 'name')).join(', ') : ''), 'tarot');

  return '<div class="tr-result-in" id="tr-four-res">' +
    '<div class="tr4-hero">' +
      '<div class="tr4-top"><span class="hw-grade mood-' + g.mood + '">' + escapeHtml(gradeLabel) + '</span><span class="hw-score">' + score + escapeHtml(v28T('점', ' pts')) + '</span></div>' +
      '<div class="tr-ratio">' +
        '<div class="tr-ratio-bar"><span class="tr-rb-red" style="width:' + Math.round(reds / cards.length * 100) + '%"></span></div>' +
        '<span class="tr-ratio-txt">' + escapeHtml(v28T('빨강 ', 'Red ') + reds) + ' · ' + escapeHtml(v28T('검정 ', 'Black ') + blacks) + '</span>' +
      '</div>' +
    '</div>' +
    trumpComboBadges(combos) +
    '<div class="tr4-cards">' + seatsFree + '</div>' +
    detailHtml +
    v28WisdomBlock('trump', 'trump_four', trumpFourTopic(cards)) +
    v28ShareBtn('trump-four') +
  '</div>';
}
function trumpFourTopic(cards) {
  const map = ['wealth', 'love', 'work', 'general'];
  let best = 0, bestV = -1;
  cards.forEach(function (c, i) { const v = Number(c.rank_weight) || 1; if (v > bestV) { bestV = v; best = i; } });
  return map[best] || 'general';
}


/* ============================================================
   FateLens v2.8 — 「결단·전생」 탭
   · 주역 64괘 동전점: 동전 3개 흔들기 → 6효 괘 → 한 줄 결단(무료) + 상세(유료)
   · 전생 기질 카드 12종 (일간·띠·별자리 오행 → seed)
   · 미니 자가체크: 애착 4문항 · 에니어그램 9문항
   ============================================================ */

const ICH = { q: 'buy', last: null, tossing: false, miniSeg: 'attach', attach: {}, enn: {}, pl: null, wired: false };
const V28_BR_ANIMAL_KO = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
const V28_BR_ANIMAL_EN = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];

function initIchingTab() {
  if (!V28.db.iching) {
    v28LoadInto('iching', 'ich-result', function () { ichingRenderAll(); });
    return;
  }
  ichingRenderAll();
}
function ichingWire() {
  if (ICH.wired) return; ICH.wired = true;
  const btn = $('btn-ich-toss'); if (btn) btn.addEventListener('click', ichTossCoins);
  document.querySelectorAll('[data-ichq]').forEach(function (b) {
    b.addEventListener('click', function () {
      ICH.q = b.getAttribute('data-ichq');
      document.querySelectorAll('[data-ichq]').forEach(function (x) {
        const on = x.getAttribute('data-ichq') === ICH.q;
        x.classList.toggle('active', on); x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (ICH.last) { ICH.last = null; ichingRenderResult(); }
    });
  });
  document.querySelectorAll('[data-miniseg]').forEach(function (b) {
    b.addEventListener('click', function () {
      ICH.miniSeg = b.getAttribute('data-miniseg') === 'enn' ? 'enn' : 'attach';
      document.querySelectorAll('[data-miniseg]').forEach(function (x) {
        const on = x.getAttribute('data-miniseg') === ICH.miniSeg;
        x.classList.toggle('active', on); x.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      ichingRenderMini();
    });
  });
  const mb = $('mini-body');
  if (mb) mb.addEventListener('click', function (e) {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const opt = t.closest('[data-attq]');
    if (opt) { ICH.attach[opt.getAttribute('data-attq')] = opt.getAttribute('data-attt'); ichingRenderMini(); return; }
    const sc = t.closest('[data-ennq]');
    if (sc) { ICH.enn[sc.getAttribute('data-ennq')] = Number(sc.getAttribute('data-ennv')); ichingRenderMini(); return; }
    if (t.closest('[data-minireset]')) { if (ICH.miniSeg === 'attach') ICH.attach = {}; else ICH.enn = {}; ichingRenderMini(); }
  });
  const ts = $('btn-pl-tosaju'); if (ts) ts.addEventListener('click', function () {
    setMode('saju'); setStep(1);
    setTimeout(function () { const el = $('step-1'); if (el) try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (_) {} }, 90);
  });
}
function ichingRenderAll() {
  ichingWire();
  ichingRenderResult();
  ichingRenderPastlife();
  ichingRenderMini();
}
function ichingRerender() { if (V28.db.iching) ichingRenderAll(); }

/* ---------- v2.9: 앤틱 골드/브론즈 3D 주역 동전 3개 (앞면 즐부 · 뒷면 ZLBU) ---------- */
let ICH_COIN_ROT = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];
let ICH_COIN_ANIMS = [null, null, null];

function ichCoinOutText() {
  if (!ICH.faces) return '';
  const front = ICH.faces.filter(function (f) { return f === 'front'; }).length;
  return v28T('앞면 즐부(양) ' + front + ' · 뒷면 ZLBU(음) ' + (3 - front), 'Front (yang) ' + front + ' · Back ZLBU (yin) ' + (3 - front));
}
function ichAnimateCoins() {
  const els = Array.prototype.slice.call(document.querySelectorAll('#ich-coins .ich-coin'));
  if (!els.length) return null;
  const faces = [];
  els.forEach(function (el, i) {
    const st = ICH_COIN_ROT[i] || { x: 0, y: 0 };
    const curFront = ((Math.round(st.y / 180) % 2) + 2) % 2 === 0;
    const wantFront = Math.random() < 0.5;
    const face = wantFront ? 'front' : 'back';
    faces.push(face);
    const spinX = 2 + Math.floor(Math.random() * 2);      /* rotateX 2~3 바퀴 */
    const spinY = 2 + Math.floor(Math.random() * 2);      /* rotateY 2~3 바퀴 */
    const nx = 360 * spinX;
    const ny = st.y + 360 * spinY + ((wantFront === curFront) ? 0 : 180);
    const fx = st.x, fy = st.y;
    const jx = (Math.random() * 10 - 5).toFixed(1);
    const kf = [
      { offset: 0, transform: 'translate(' + jx + 'px,0px) rotateX(' + fx + 'deg) rotateY(' + fy + 'deg) rotateZ(0deg)', easing: 'cubic-bezier(.18,.62,.42,.96)' },
      { offset: 0.3, transform: 'translate(' + (-jx) + 'px,-30px) rotateX(' + (fx + nx * 0.42) + 'deg) rotateY(' + (fy + (ny - fy) * 0.36) + 'deg) rotateZ(120deg)', easing: 'cubic-bezier(.5,.02,.72,.5)' },
      { offset: 0.58, transform: 'translate(0px,5px) rotateX(' + (fx + nx * 0.76) + 'deg) rotateY(' + (fy + (ny - fy) * 0.68) + 'deg) rotateZ(250deg)', easing: 'cubic-bezier(.3,.1,.5,.92)' },
      { offset: 0.84, transform: 'translate(0px,-9px) rotateX(' + (fx + nx * 0.93) + 'deg) rotateY(' + (fy + (ny - fy) * 0.9) + 'deg) rotateZ(340deg)', easing: 'cubic-bezier(.4,.05,.7,.6)' },
      { offset: 0.945, transform: 'translate(0px,0px) scale(1.06,0.94) rotateX(' + nx + 'deg) rotateY(' + ny + 'deg) rotateZ(360deg)', easing: 'cubic-bezier(.3,.1,.5,.95)' },
      { offset: 0.975, transform: 'translate(0px,-2.5px) scale(0.99,1.02) rotateX(' + nx + 'deg) rotateY(' + ny + 'deg) rotateZ(360deg)', easing: 'ease-out' },
      { offset: 1, transform: 'translate(0px,0px) scale(1,1) rotateX(' + nx + 'deg) rotateY(' + ny + 'deg) rotateZ(360deg)' }
    ];
    const finalT = 'rotateX(' + nx + 'deg) rotateY(' + ny + 'deg) rotateZ(0deg)';
    if (ICH_COIN_ANIMS[i]) { try { ICH_COIN_ANIMS[i].cancel(); } catch (_) {} }
    ICH_COIN_ROT[i] = { x: 0, y: face === 'front' ? 0 : 180 };
    if (el.animate) {
      const anim = el.animate(kf, { duration: 1200, delay: i * 25, fill: 'both' });
      ICH_COIN_ANIMS[i] = anim;
      anim.onfinish = function () { el.style.transform = finalT; try { anim.cancel(); } catch (_) {} ICH_COIN_ANIMS[i] = null; };
    } else {
      el.style.transform = finalT;
    }
  });
  return faces;
}

/* ---------- coin toss ---------- */
function ichTossCoins() {
  const db = V28.db.iching; if (!db || ICH.tossing) return;
  ICH.tossing = true;
  const btn = $('btn-ich-toss');
  if (btn) btn.disabled = true;
  const out = $('ich-coin-out');
  if (out) out.textContent = '';
  ICH.faces = ichAnimateCoins();
  setTimeout(function () {
    ICH.tossing = false;
    if (btn) btn.disabled = false;
    if (out && ICH.faces) out.textContent = ichCoinOutText();
    const pool = db.hexagrams.filter(h => h.decision.pair === ICH.q);
    ICH.last = pool[Math.floor(Math.random() * pool.length)] || db.hexagrams[0];
    ichingRenderResult();
  }, 1240);
}
function ichHexSvg(hex) {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 132" class="ich-hex-svg" role="img" aria-label="' + escapeHtml(v28T(hex.name_kr + ' 괘', hex.name_en)) + '">';
  for (let i = 5; i >= 0; i--) {
    const y = 6 + (5 - i) * 20;
    if (hex.bits.charAt(i) === '1') s += '<rect x="20" y="' + y + '" width="80" height="9" rx="2.5" fill="#184239"/>';
    else s += '<rect x="20" y="' + y + '" width="34" height="9" rx="2.5" fill="#184239"/><rect x="66" y="' + y + '" width="34" height="9" rx="2.5" fill="#184239"/>';
  }
  s += '<line x1="10" y1="63.5" x2="110" y2="63.5" stroke="#c9a255" stroke-width="0.9" stroke-dasharray="3 3"/>';
  s += '</svg>';
  return s;
}
function ichTrigramInfo(db, code) { return (db.trigrams || []).filter(t => t.code === code)[0] || null; }
function ichTrigramLine(t) {
  if (!t) return '';
  return v28T(t.name_hanja + ' ' + t.name_kr + ' — ' + t.image_kr + ' · ' + t.virtue_kr + ' · ' + t.family_kr + ' · ' + t.direction_kr + ' · ' + t.element_kr,
    t.name_en + ' — ' + t.image_en + ' · ' + t.virtue_en + ' · ' + t.family_en + ' · ' + t.direction_en + ' · ' + t.element_en);
}
function ichingRenderResult() {
  const db = V28.db.iching; const el = $('ich-result'); if (!db || !el) return;
  const coinOut = $('ich-coin-out');
  if (coinOut && ICH.faces) coinOut.textContent = ichCoinOutText();
  if (!ICH.last) {
    el.innerHTML = '<div class="ich-prompt">' + escapeHtml(L(S['v28.ich.prompt'])) + '</div>';
    return;
  }
  const hex = ICH.last;
  const locked = !isUnlocked('iching');
  const pairDef = (db.decision_pairs || []).filter(p => p.id === hex.decision.pair)[0] || { pair_kr: '', pair_en: '' };
  const legend = db.score_legend[String(hex.score)] || {};
  const upT = ichTrigramInfo(db, hex.upper_trigram_code), loT = ichTrigramInfo(db, hex.lower_trigram_code);
  const kw = (lang === 'ko' ? hex.keywords_kr : hex.keywords_en) || [];
  const decLine = v28T(hex.decision.line_kr, hex.decision.line_en);
  const pick = v28T(hex.decision.pick, hex.decision.pick_en);
  /* v2.9 — 상괘·하괘 조합 뜻 + 쉬운 괘 의미 설명 (상단 KR/EN 단일 연동, 무료 표시) */
  const comboLine = v28T(
    (loT ? loT.image_kr + '(' + loT.name_kr + ')' : '') + ' 위 ' + (upT ? upT.image_kr + '(' + upT.name_kr + ')' : '') + (hex.combo_kr ? ' — ' + hex.combo_kr : ''),
    (upT ? upT.name_en : '') + ' over ' + (loT ? loT.name_en : '') + (hex.combo_en ? ' — ' + hex.combo_en : '')
  );
  const easyLine = v28T(hex.meaning_kr || '', hex.meaning_en || '');

  let detailHtml = '';
  if (!locked) {
    detailHtml = '<div class="ich-detail" id="ich-detail">' + v28DetailHead(v28T('상세 결단 풀이', 'Full decision reading'), 'iching') +
      '<div class="ich-3">' +
        '<div class="ich-3-item"><span class="ich-3-l">' + escapeHtml(v28T('재물', 'Wealth')) + '</span><p>' + escapeHtml(v28F(hex, 'wealth')) + '</p></div>' +
        '<div class="ich-3-item"><span class="ich-3-l">' + escapeHtml(v28T('인연', 'Bond')) + '</span><p>' + escapeHtml(v28F(hex, 'love')) + '</p></div>' +
        '<div class="ich-3-item"><span class="ich-3-l">' + escapeHtml(v28T('주의', 'Caution')) + '</span><p>' + escapeHtml(v28F(hex, 'caution')) + '</p></div>' +
      '</div>' +
      '<div class="ich-tri"><div><b>' + escapeHtml(v28T('상괘', 'Upper trigram')) + '</b> ' + escapeHtml(ichTrigramLine(upT)) + '</div>' +
        '<div><b>' + escapeHtml(v28T('하괘', 'Lower trigram')) + '</b> ' + escapeHtml(ichTrigramLine(loT)) + '</div></div>' +
      '<p class="ich-legend">' + escapeHtml(v28T(legend.kr || '', legend.en || '')) + '</p>' +
      '</div>';
  } else {
    detailHtml = v28PaywallHtml('iching', 'iching', {
      head: v28T('상세 결단 풀이 열기', 'Open the full decision reading'),
      desc: v28T('이 괘의 재물·인연·주의 풀이, 상괘·하괘 해설, 점수 풀이가 열립니다.', 'Opens this hexagram’s wealth, bond and caution lines, the trigram readings and the score meaning.'),
      preview: [v28F(hex, 'wealth').slice(0, 60) + '…', v28F(hex, 'love').slice(0, 60) + '…', v28F(hex, 'caution').slice(0, 60) + '…'],
      btn: v28T('상세 결단 풀이 보기', 'Open the full reading')
    });
  }

  v28SetShare('iching', v28T('FateLens 주역 64괘 · ' + hex.name_kr, 'FateLens I Ching · ' + hex.name_en),
    v28T('☯ FateLens 주역 64괘 — 제' + hex.number + '괘 ' + hex.name_kr + '\n', '☯ FateLens I Ching — No.' + hex.number + ' ' + hex.name_en + '\n') + decLine, 'iching');

  el.innerHTML = '<div class="ich-res-in" id="ich-res-in">' +
    '<div class="ich-hero">' +
      '<div class="ich-hex">' + ichHexSvg(hex) + '</div>' +
      '<div class="ich-hero-info">' +
        '<span class="ich-no">' + escapeHtml(v28T('제' + hex.number + '괘 · ', 'No.' + hex.number + ' · ') + hex.name_hanja) + '</span>' +
        '<h4 class="ich-name">' + escapeHtml(v28T(hex.name_kr, hex.name_en)) + '</h4>' +
        (lang === 'ko' ? '<div class="ich-en">' + escapeHtml(hex.name_en) + '</div>' : '') +
        '<div class="ich-stars"><span class="ich-star" aria-hidden="true">' + v28Stars(hex.score) + '</span><span class="ich-score-l">' + escapeHtml(v28F(hex, 'score_label')) + '</span></div>' +
      '</div>' +
    '</div>' +
    '<div class="ich-decision">' +
      '<span class="ich-q-chip">' + escapeHtml(v28F(pairDef, 'pair')) + '</span>' +
      '<span class="ich-pick">' + escapeHtml(pick) + '</span>' +
      '<p class="ich-line">' + escapeHtml(decLine) + '</p>' +
    '</div>' +
    '<p class="ich-theme">' + escapeHtml(v28F(hex, 'theme')) + '</p>' +
    '<div class="ich-meaning" id="ich-meaning">' +
      '<p class="ich-combo"><b>' + escapeHtml(v28T('괘의 뜻', 'Meaning')) + '</b> ' + escapeHtml(comboLine) + '</p>' +
      '<p class="ich-easy">' + escapeHtml(easyLine) + '</p>' +
    '</div>' +
    '<div class="ich-tri-row"><span>' + escapeHtml(v28T('상괘 ', 'Upper ') + (lang === 'ko' ? upT.name_hanja + upT.name_kr : upT.name_en)) + '</span>' +
      '<span>' + escapeHtml(v28T('하괘 ', 'Lower ') + (lang === 'ko' ? loT.name_hanja + loT.name_kr : loT.name_en)) + '</span>' +
      '<span class="ich-hyo">' + escapeHtml(v28T('효 6줄', '6 lines')) + v28Q('hyo') + '</span></div>' +
    '<div class="ich-kw">' + kw.map(k => '<span class="ich-kwc">' + escapeHtml(k) + '</span>').join('') + '</div>' +
    detailHtml +
    v28WisdomBlock('iching', 'iching', hex.decision.pair === 'buy' ? 'wealth' : hex.decision.pair === 'contact' ? 'love' : 'work') +
    v28ShareBtn('iching') +
  '</div>';
}

/* ---------- 전생 기질 카드 ---------- */
function pastlifeSeedOf(u) {
  if (!u) return 0;
  return ((u.dmElIdx * 7 + u.brElIdx * 5 + u.zodiacElIdx * 3) % 12 + 12) % 12;
}
function ichingRenderPastlife() {
  const db = V28.db.iching; const el = $('pl-result'); if (!db || !el) return;
  const u = v28User();
  const seed = pastlifeSeedOf(u);
  const card = db.pastlife.cards[seed];
  ICH.pl = card;
  const sub = $('pl-sub');
  if (sub) {
    if (u) sub.textContent = v28T('사주 탭 생년월일 ' + u.dateStr + ' 기준 · 일간 ' + EL_META[u.dmEl].ko.short + ' · 띠 ' + V28_BR_ANIMAL_KO[u.yearBr] + ' · ' + u.zodiac.ko.name,
      'Based on the Saju tab birth date ' + u.dateStr + ' · day master ' + EL_META[u.dmEl].en.short + ' · year animal ' + V28_BR_ANIMAL_EN[u.yearBr] + ' · ' + u.zodiac.en.name);
    else sub.textContent = '';
  }
  const locked = !isUnlocked('iching');
  const kw = (lang === 'ko' ? card.keywords_kr : card.keywords_en) || [];
  let detailHtml = '';
  if (!locked) {
    detailHtml = '<div class="pl-detail" id="pl-detail">' +
      '<div class="pl-row"><span>' + escapeHtml(v28T('이야기', 'Story')) + '</span><p>' + escapeHtml(v28F(card, 'story')) + '</p></div>' +
      '<div class="pl-row"><span>' + escapeHtml(v28T('재능', 'Talent')) + '</span><p>' + escapeHtml(v28F(card, 'talent')) + '</p></div>' +
      '<div class="pl-row"><span>' + escapeHtml(v28T('그늘', 'Shadow')) + '</span><p>' + escapeHtml(v28F(card, 'shadow')) + '</p></div>' +
      '<div class="pl-row"><span>' + escapeHtml(v28T('돈', 'Money')) + '</span><p>' + escapeHtml(v28F(card, 'money')) + '</p></div>' +
      '<div class="pl-row"><span>' + escapeHtml(v28T('인연', 'Bond')) + '</span><p>' + escapeHtml(v28F(card, 'love')) + '</p></div>' +
      '<div class="pl-row"><span>' + escapeHtml(v28T('행운의 물건', 'Lucky item')) + '</span><p>' + escapeHtml(v28F(card, 'lucky_item')) + '</p></div>' +
      '</div>';
  } else {
    detailHtml = v28LockNote('iching') +
      '<div class="pl-blur" aria-hidden="true"><p>' + escapeHtml(v28F(card, 'story').slice(0, 70)) + '…</p><p>' + escapeHtml(v28F(card, 'talent').slice(0, 60)) + '…</p></div>';
  }
  v28SetShare('pastlife', v28T('FateLens 전생 기질 카드 · ' + card.name_kr, 'FateLens past-life card · ' + card.name_en),
    '🎴 ' + v28F(card, 'share') + ' — ' + v28T('FateLens 전생 기질 카드', 'FateLens past-life card'), 'iching');
  el.innerHTML = '<div class="pl-card">' +
      '<div class="pl-emoji" aria-hidden="true">' + escapeHtml(card.emoji || '🎴') + '</div>' +
      '<div class="pl-kicker">' + escapeHtml(v28T('전생 기질 카드 ' + (card.index + 1) + ' / 12', 'Past-life temperament card ' + (card.index + 1) + ' / 12')) + '</div>' +
      '<h4 class="pl-name">' + escapeHtml(v28T(card.name_kr, card.name_en)) + (lang === 'ko' ? ' <span class="pl-hanja">' + escapeHtml(card.name_hanja) + '</span>' : '') + '</h4>' +
      (lang === 'ko' ? '<div class="pl-en">' + escapeHtml(card.name_en) + '</div>' : '') +
      '<p class="pl-tagline">' + escapeHtml(v28F(card, 'tagline')) + '</p>' +
      '<div class="pl-kw">' + kw.map(k => '<span class="ich-kwc">' + escapeHtml(k) + '</span>').join('') + '</div>' +
    '</div>' + detailHtml + v28WisdomBlock('iching', 'pastlife', 'general') + v28ShareBtn('pastlife');
}
function sharePastlife() {
  const card = ICH.pl;
  if (!card) return;
  const url = 'https://fate.zlbu.kr/';
  const text = v28F(card, 'share') + ' — FateLens ' + v28T('전생 기질 카드', 'past-life card');
  if (navigator.share) {
    navigator.share({ title: v28T('FateLens 전생 기질 카드', 'FateLens past-life card'), text: text, url: url }).catch(function () {});
    return;
  }
  try {
    navigator.clipboard.writeText(text + ' ' + url).then(function () { toast(v28T('공유 문구를 복사했습니다.', 'Copied the share text.')); });
  } catch (_) { toast(text); }
}

/* ---------- 미니 자가체크 (애착 4문항 · 에니어그램 9문항) ---------- */
function attachResultOf(db) {
  const a = db.attachment;
  const order = [];
  a.questions.forEach(function (q) { const sel = ICH.attach[q.id]; if (sel && order.indexOf(sel) < 0) order.push(sel); });
  if (!order.length) return null;
  const counts = {}; order.forEach(t => { counts[t] = 0; });
  a.questions.forEach(function (q) { const sel = ICH.attach[q.id]; if (sel) counts[sel] = (counts[sel] || 0) + 1; });
  let best = order[0], bestN = -1;
  order.forEach(function (t) { if (counts[t] > bestN) { bestN = counts[t]; best = t; } });
  return a.types.filter(t => t.id === best)[0] || null;
}
function enneagramResultOf(db) {
  const e = db.enneagram;
  const sc = {};
  for (let n = 1; n <= 9; n++) sc[n] = (ICH.enn[n] != null ? ICH.enn[n] : 0);
  let max = 0; for (let n = 1; n <= 9; n++) if (sc[n] > max) max = sc[n];
  if (max <= 0) return { none: true };
  const cands = []; for (let n = 1; n <= 9; n++) if (sc[n] === max) cands.push(n);
  const nb = n => [((n + 7) % 9) + 1, (n % 9) + 1];   /* 왼쪽·오른쪽 날개 (1↔9, 9↔8) */
  let win = cands[0];
  if (cands.length > 1) {
    let bestW = -1;
    cands.forEach(function (c) {
      const ns = nb(c); const w = Math.max(sc[ns[0]], sc[ns[1]]);
      if (w > bestW) { bestW = w; win = c; }
    });
  }
  const ns = nb(win);
  const wing = sc[ns[0]] === sc[ns[1]] ? ns[1] : (sc[ns[0]] > sc[ns[1]] ? ns[0] : ns[1]);
  return { type: e.types.filter(t => t.number === win)[0], wing: wing, wingScore: sc[wing], score: max };
}
function ichingRenderMini() {
  const db = V28.db.iching; const el = $('mini-body'); if (!db || !el) return;
  const locked = !isUnlocked('iching');
  if (ICH.miniSeg === 'attach') {
    const a = db.attachment;
    const answered = a.questions.every(q => ICH.attach[q.id]);
    const resType = answered ? attachResultOf(db) : null;
    let qs = a.questions.map(function (q, i) {
      return '<div class="mini-q"><p class="mini-qt"><span>Q' + (i + 1) + '.</span> ' + escapeHtml(lang === 'ko' ? q.question_kr : q.question_en) + '</p>' +
        '<div class="mini-opts">' + q.options.map(function (o) {
          const on = ICH.attach[q.id] === o.type;
          return '<button type="button" class="mini-opt' + (on ? ' active' : '') + '" data-attq="' + q.id + '" data-attt="' + o.type + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + escapeHtml(lang === 'ko' ? o.text_kr : o.text_en) + '</button>';
        }).join('') + '</div></div>';
    }).join('');
    let resHtml = '';
    if (resType) {
      const detail = locked ? v28LockNote('iching') :
        '<div class="mini-detail">' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('연애', 'Love')) + '</span><p>' + escapeHtml(v28F(resType, 'love')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('일', 'Work')) + '</span><p>' + escapeHtml(v28F(resType, 'work')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('돈', 'Money')) + '</span><p>' + escapeHtml(v28F(resType, 'money')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('강점', 'Strength')) + '</span><p>' + escapeHtml(v28F(resType, 'strength')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('챙길 것', 'Care')) + '</span><p>' + escapeHtml(v28F(resType, 'care')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('잘 맞는 유형', 'Good match')) + '</span><p>' + escapeHtml(v28F(resType, 'match')) + '</p></div>' +
        '</div>';
      v28SetShare('attach', v28T('FateLens 애착유형 미니 체크 · ' + v28F(resType, 'name'), 'FateLens attachment mini-check · ' + v28F(resType, 'name')),
        '💞 ' + v28T('FateLens 애착유형 미니 체크 — ', 'FateLens attachment mini-check — ') + v28F(resType, 'name') + '\n' + v28F(resType, 'tagline'), 'iching');
      resHtml = '<div class="mini-result" id="mini-att-result"><span class="mini-r-kicker">' + escapeHtml(v28T('애착유형 미니 체크 결과', 'Attachment mini-check result')) + '</span>' +
        '<h4>' + escapeHtml(v28F(resType, 'name')) + '</h4><p class="mini-r-tag">' + escapeHtml(v28F(resType, 'tagline')) + '</p>' + detail + v28ShareBtn('attach') + '</div>';
    } else {
      resHtml = '<p class="fs-note">' + escapeHtml(v28T('4문항을 모두 고르면 결과가 열립니다 (' + Object.keys(ICH.attach).filter(k => ICH.attach[k]).length + '/4).', 'Answer all four questions and your result opens (' + Object.keys(ICH.attach).filter(k => ICH.attach[k]).length + '/4).')) + '</p>';
    }
    el.innerHTML = '<p class="mini-disc">' + escapeHtml(lang === 'ko' ? a.disclaimer.ko : a.disclaimer.en) + '</p>' + qs +
      resHtml +
      '<button type="button" class="ghost-btn mini-reset" data-minireset>' + escapeHtml(v28T('다시 하기', 'Start over')) + '</button>';
  } else {
    const e = db.enneagram;
    const answered = e.questions.every(q => ICH.enn[q.number] != null);
    const r = answered ? enneagramResultOf(db) : null;
    let qs = e.questions.map(function (q) {
      const cur = ICH.enn[q.number];
      return '<div class="mini-q enn-q"><p class="mini-qt"><span>' + q.number + '.</span> ' + escapeHtml(lang === 'ko' ? q.statement_kr : q.statement_en) + '</p>' +
        '<div class="mini-opts enn-opts">' + e.scale.map(function (s) {
          const on = cur === s.value;
          return '<button type="button" class="mini-opt' + (on ? ' active' : '') + '" data-ennq="' + q.number + '" data-ennv="' + s.value + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + escapeHtml(lang === 'ko' ? s.label_kr : s.label_en) + '</button>';
        }).join('') + '</div></div>';
    }).join('');
    let resHtml = '';
    if (r && r.none) {
      resHtml = '<p class="fs-note">' + escapeHtml(v28T('점수가 모두 0이면 유형을 정할 수 없어요 — ‘조금 그렇다’ 이상을 골라 보세요.', 'All zeroes cannot pick a type — choose “a little” or more on the statements that fit.')) + '</p>';
    } else if (r && r.type) {
      const t = r.type;
      const detail = locked ? v28LockNote('iching') :
        '<div class="mini-detail">' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('연애', 'Love')) + '</span><p>' + escapeHtml(v28F(t, 'love')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('일', 'Work')) + '</span><p>' + escapeHtml(v28F(t, 'work')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('돈', 'Money')) + '</span><p>' + escapeHtml(v28F(t, 'money')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('강점', 'Strength')) + '</span><p>' + escapeHtml(v28F(t, 'strength')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('함정', 'Trap')) + '</span><p>' + escapeHtml(v28F(t, 'trap')) + '</p></div>' +
          '<div class="pl-row"><span>' + escapeHtml(v28T('성장', 'Growth')) + '</span><p>' + escapeHtml(v28F(t, 'growth')) + '</p></div>' +
        '</div>';
      v28SetShare('enn', v28T('FateLens 에니어그램 미니 체크 · ' + t.number + 'w' + r.wing + ' ' + v28F(t, 'name'), 'FateLens Enneagram mini-check · ' + t.number + 'w' + r.wing + ' ' + v28F(t, 'name')),
        '🧭 ' + v28T('FateLens 에니어그램 미니 체크 — ', 'FateLens Enneagram mini-check — ') + t.number + 'w' + r.wing + ' ' + v28F(t, 'name') + '\n' + v28F(t, 'core'), 'iching');
      resHtml = '<div class="mini-result" id="mini-enn-result"><span class="mini-r-kicker">' + escapeHtml(v28T('에니어그램 미니 체크 결과', 'Enneagram mini-check result')) + '</span>' +
        '<h4>' + t.number + 'w' + r.wing + ' · ' + escapeHtml(v28F(t, 'name')) + ' <small>' + escapeHtml(v28F(t, 'alias')) + '</small></h4>' +
        '<p class="mini-r-tag">' + escapeHtml(v28F(t, 'core')) + '</p>' + detail + v28ShareBtn('enn') + '</div>';
    } else {
      resHtml = '<p class="fs-note">' + escapeHtml(v28T('9문항을 모두 고르면 결과가 열립니다 (' + e.questions.filter(q => ICH.enn[q.number] != null).length + '/9).', 'Answer all nine statements and your result opens (' + e.questions.filter(q => ICH.enn[q.number] != null).length + '/9).')) + '</p>';
    }
    el.innerHTML = '<p class="mini-disc">' + escapeHtml(lang === 'ko' ? e.disclaimer.ko : e.disclaimer.en) + '</p>' + qs +
      resHtml +
      '<button type="button" class="ghost-btn mini-reset" data-minireset>' + escapeHtml(v28T('다시 하기', 'Start over')) + '</button>';
  }
}


/* ============================================================
   FateLens v2.9 — 「꿈·징조」 탭 · 자연어 스마트 검색
   · 꿈해몽 스마트 검색(104항목 · 525 키워드): 조사·어미 제거 + 동의어 주제군 +
     유사 꿈 fallback(0건 방지) + 실시간 입력·Enter 즉시 결과 카드
   · 행운 숫자 6개(1~45) 자동 매칭 + '다시 조합' + 활용 가이드 4종
   · 오늘의 징조: 컬러 · 숫자 · 방위 · 피할 행동
   ============================================================ */

const DRE = { q: '', results: [], selectedId: 'pig', variant: 0, guide: 'fun_draw', wired: false, similar: false, themes: [] };
const DRE_TAGS = [
  { ko: '돼지', en: 'pig', emoji: '🐷' }, { ko: '돈', en: 'money', emoji: '💰' }, { ko: '똥', en: 'poop', emoji: '💩' },
  { ko: '뱀', en: 'snake', emoji: '🐍' }, { ko: '이 빠짐', en: 'tooth', emoji: '🦷' }, { ko: '집', en: 'house', emoji: '🏠' },
  { ko: '친척의 죽음', en: "relative's death", emoji: '🕯️' }, { ko: '나의 죽음', en: 'my death', emoji: '🌙' }
];
const DRE_GENOF = { wood: 'water', fire: 'wood', earth: 'fire', metal: 'earth', water: 'metal' };
const DRE_CTRLOF = { wood: 'metal', fire: 'water', earth: 'wood', metal: 'fire', water: 'earth' };
const DRE_BR_DIR = ['N', 'NE', 'NE', 'E', 'SE', 'SE', 'S', 'SW', 'SW', 'W', 'NW', 'NW'];
const DRE_AVOID_BY_EL = { fire: [1, 6, 9, 12], water: [3, 8], metal: [4, 11], earth: [10, 11], wood: [7, 9] };
const DRE_AVOID_CLASH = [2, 6, 10];
const DRE_HYEONG = [[2, 5, 8], [1, 10, 7], [0, 3], [4], [6], [9], [11]];

/* ---------- v2.9 자연어 스마트 검색: 동의어·주제군(Semantic Keyword Cluster) ---------- */
const DRE_CLUSTERS = [
  { id: 'death', label: { ko: '죽음', en: 'death' }, w: 10,
    ko: ['죽음', '죽는', '죽었', '죽다', '죽는다', '죽을', '죽어', '죽인', '살해', '사망', '사망하', '돌아가', '돌아가시', '돌아가심', '임종', '장례', '장례식', '관', '상여', '무덤', '시신', '시체', '영정', '제사', '부고', '조문', '상복', '추도', '고인', '유언', '유서', '숨지', '숨을거두', '천국', '저승', '극락', '영혼', '넋'],
    en: ['death', 'die', 'died', 'dying', 'dead', 'pass away', 'passed away', 'funeral', 'coffin', 'casket', 'grave', 'tomb', 'burial', 'wake', 'memorial', 'funeral service', 'deceased'],
    dreamIds: ['death', 'funeral', 'tomb', 'relative_death', 'own_death', 'parent_death'] },
  { id: 'relative', label: { ko: '가족·친척', en: 'family · relatives' }, w: 10,
    ko: ['친척', '친척들', '친지', '가족', '식구', '온가족', '집안', '집안사람', '할머니', '할아버지', '외할머니', '외할아버지', '삼촌', '외삼촌', '숙부', '숙모', '이모', '이모부', '고모', '고모부', '형', '오빠', '누나', '언니', '동생', '형제', '자매', '사촌', '조카', '조카딸', '손자', '손녀', '며느리', '사위', '매형', '제부', '처남', '처제', '지인', '친구', '아는사람', '선배', '후배', '동료', '이웃', '남편', '아내', '와이프', '신랑', '신부', '배우자', '애인', '연인', '약혼자'],
    en: ['relative', 'relatives', 'family', 'family member', 'loved one', 'grandmother', 'grandma', 'grandfather', 'grandpa', 'uncle', 'aunt', 'brother', 'sister', 'cousin', 'nephew', 'niece', 'friend', 'acquaintance', 'colleague', 'neighbor', 'husband', 'wife', 'spouse', 'partner', 'in-law'],
    dreamIds: ['relative_death', 'hug', 'wedding', 'baby', 'parent_death'] },
  { id: 'parent', label: { ko: '부모님', en: 'parents' }, w: 10,
    ko: ['부모', '부모님', '어머니', '어머님', '엄마', '아버지', '아버님', '아빠', '모친', '부친'],
    en: ['parent', 'parents', 'mother', 'mom', 'mum', 'father', 'dad'],
    dreamIds: ['parent_death', 'relative_death'] },
  { id: 'self', label: { ko: '나·본인', en: 'myself' }, w: 0, modifier: true,
    ko: ['나', '나의', '내가', '내', '본인', '자신', '스스로', '제가', '저', '저의', '자기', '자기자신', '우리'],
    en: ['me', 'my', 'myself', 'self', 'own', 'i'],
    dreamIds: ['own_death', 'death'] },
  { id: 'money', label: { ko: '돈·재물', en: 'money · wealth' }, w: 10,
    ko: ['돈', '재물', '현금', '지폐', '동전', '금', '황금', '금괴', '보석', '보물', '대박', '횡재', '월급', '보너스', '급여', '수입', '용돈', '저금', '예금', '적금', '주식', '코인', '비트코인', '자산', '재산', '부자', '쏟아지', '줍다', '줍는', '주워', '굴러', '거금', '만원', '억'],
    en: ['money', 'cash', 'wealth', 'gold', 'treasure', 'jewel', 'jewellery', 'jewelry', 'salary', 'bonus', 'income', 'rich', 'coins', 'bill', 'bills', 'dollar', 'dollars'],
    dreamIds: ['money', 'cash_bundle', 'gold', 'treasure', 'jewel', 'coin', 'money_rain', 'paycheck', 'rice'] },
  { id: 'lottery', label: { ko: '복권·당첨', en: 'lottery' }, w: 10,
    ko: ['로또', '복권', '당첨', '일확천금', '1등', '잭팟', '로또번호', '복권당첨', '로또당첨'],
    en: ['lottery', 'lotto', 'jackpot', 'winning numbers'],
    dreamIds: ['lottery', 'money', 'cash_bundle'] },
  { id: 'house', label: { ko: '집·부동산·이사', en: 'house · moving' }, w: 10,
    ko: ['집', '아파트', '주택', '빌라', '오피스텔', '부동산', '이사', '이삿짐', '이사가', '방', '현관', '거실', '화장실', '계약', '입주', '분양', '전세', '월세', '매매', '땅', '토지', '건물', '고향집', '시골집', '새집', '문', '열쇠', '대문', '마당', '베란다'],
    en: ['house', 'home', 'apartment', 'flat', 'moving', 'move house', 'house moving', 'real estate', 'room', 'door', 'key', 'contract', 'building', 'land', 'villa', 'garden'],
    dreamIds: ['house', 'apartment', 'moving', 'contract', 'door', 'key'] },
  { id: 'car', label: { ko: '차·사고', en: 'car · accident' }, w: 9,
    ko: ['차', '자동차', '운전', '교통사고', '사고', '사고나', '충돌', '추돌', '버스', '택시', '트럭', '오토바이', '자전거', '기차', '지하철', '비행기', '배', '추락', '차를', '차가', '차에'],
    en: ['car', 'driving', 'drive', 'accident', 'crash', 'bus', 'taxi', 'train', 'subway', 'airplane', 'plane', 'boat', 'ship', 'bike', 'bicycle'],
    dreamIds: ['car', 'train', 'airplane', 'boat', 'falling'] },
  { id: 'exam', label: { ko: '시험·취업·합격', en: 'exam · work' }, w: 10,
    ko: ['시험', '수능', '고시', '자격증', '취업', '입사', '면접', '합격', '불합격', '떨어지', '탈락', '채용', '지원', '승진', '진급', '퇴사', '해고', '사직', '그만두', '졸업', '학교', '교실', '선생님', '공부', '숙제', '성적', '점수', '발표', '회의', '계약서', '도장', '서명', '회사', '사무실', '직장', '알바', '아르바이트', '장사', '사업', '창업', '투자', '월급'],
    en: ['exam', 'test', 'study', 'pass', 'passing', 'fail', 'failing', 'interview', 'job', 'work', 'company', 'promotion', 'graduation', 'school', 'class', 'contract', 'sign', 'office', 'resign', 'fired', 'business', 'salary'],
    dreamIds: ['exam', 'pass', 'interview', 'promotion', 'graduation', 'contract', 'office', 'fired', 'presentation', 'book', 'paycheck'] },
  { id: 'love', label: { ko: '연애·결혼·이별', en: 'love · marriage' }, w: 9,
    ko: ['연애', '사랑', '결혼', '결혼식', '웨딩', '이별', '헤어지', '고백', '키스', '뽀뽀', '반지', '약혼', '파혼', '바람', '외도', '소개팅', '데이트', '썸', '짝사랑', '옛연인', '전여친', '전남친', '첫사랑', '재회', '배신', '이혼', '신랑', '신부', '신혼', '꽃', '장미', '편지', '연애편지', '프러포즈', '청혼'],
    en: ['love', 'romance', 'wedding', 'marriage', 'breakup', 'break up', 'divorce', 'kiss', 'date', 'dating', 'ring', 'ex', 'cheating', 'affair', 'confession', 'crush', 'flower', 'rose', 'letter', 'propose'],
    dreamIds: ['wedding', 'breakup', 'ring', 'kiss', 'hug', 'flower', 'ex', 'confession', 'date', 'letter', 'cheating'] },
  { id: 'baby', label: { ko: '아기·임신', en: 'baby · birth' }, w: 9,
    ko: ['아기', '갓난아기', '신생아', '임신', '출산', '분만', '태몽', '양육', '육아', '아들', '딸', '쌍둥이', '젖', '출산하', '임신하', '아기를', '애기'],
    en: ['baby', 'infant', 'pregnancy', 'pregnant', 'birth', 'give birth', 'child', 'son', 'daughter', 'twins', 'newborn'],
    dreamIds: ['baby', 'pregnancy'] },
  { id: 'firewater', label: { ko: '불·물·홍수·비', en: 'fire · water · rain' }, w: 9,
    ko: ['불', '불이', '불길', '화재', '불꽃', '산불', '홍수', '물', '물이', '바다', '강', '냇물', '시냇물', '개울', '비', '소나기', '폭우', '장마', '눈', '폭설', '얼음', '파도', '해일', '잠기', '익사', '수영', '바닷물', '호수', '연못', '폭포'],
    en: ['fire', 'flame', 'flames', 'flood', 'water', 'sea', 'ocean', 'river', 'stream', 'rain', 'storm', 'snow', 'wave', 'drown', 'drowning', 'lake', 'pond', 'waterfall'],
    dreamIds: ['fire', 'flood', 'water', 'sea', 'river', 'rain', 'snow', 'drowning'] },
  { id: 'body', label: { ko: '피·이빨·머리카락', en: 'blood · teeth · hair' }, w: 9,
    ko: ['피', '출혈', '코피', '이', '이빨', '치아', '이가', '흔들리는', '빠지는', '머리', '머리카락', '머리칼', '대머리', '이발', '머리깎', '삭발', '장발', '손톱', '발톱', '눈물', '상처', '병', '아프', '아픈', '수술', '입원', '약', '목욕', '알몸'],
    en: ['blood', 'bleeding', 'tooth', 'teeth', 'hair', 'haircut', 'shaving', 'bald', 'nail', 'tear', 'wound', 'pain', 'sick', 'ill', 'surgery', 'medicine', 'bath', 'naked'],
    dreamIds: ['tooth', 'blood', 'hair', 'cut_hair', 'sick', 'hospital', 'medicine', 'bath', 'naked'] },
  { id: 'animal', label: { ko: '뱀·돼지·호랑이·개·고양이·물고기', en: 'animals' }, w: 9,
    ko: ['뱀', '구렁이', '돼지', '돼지떼', '멧돼지', '호랑이', '범', '개', '강아지', '고양이', '물고기', '생선', '잉어', '붕어', '금붕어', '어항', '거북', '거북이', '자라', '용', '청룡', '황룡', '새', '파랑새', '참새', '까치', '비둘기', '독수리', '부엉이', '나비', '벌', '꿀벌', '개미', '쥐', '쥐새끼', '토끼', '말', '소', '닭', '오리', '사자', '코끼리', '원숭이', '양', '염소', '늑대', '여우', '벌레', '바퀴벌레', '모기', '파리'],
    en: ['snake', 'serpent', 'pig', 'boar', 'tiger', 'dog', 'puppy', 'cat', 'kitten', 'fish', 'carp', 'turtle', 'tortoise', 'dragon', 'bird', 'butterfly', 'bee', 'ant', 'mouse', 'rat', 'rabbit', 'horse', 'cow', 'chicken', 'duck', 'lion', 'elephant', 'monkey', 'wolf', 'fox', 'insect', 'bug'],
    dreamIds: ['snake', 'pig', 'tiger', 'dog', 'cat', 'fish', 'dragon', 'turtle', 'bird', 'butterfly', 'carp', 'dog_bite'] },
  { id: 'sky', label: { ko: '하늘·추락·날기', en: 'sky · falling · flying' }, w: 9,
    ko: ['하늘', '구름', '해', '태양', '달', '보름달', '별', '별똥별', '무지개', '하늘을', '날다', '비행', '날아', '날아오르', '오르다', '올라가', '높은곳', '절벽', '낭떠러지', '떨어지', '추락', '계단', '산', '정상', '꼭대기', '뛰어내리', '비행기'],
    en: ['sky', 'cloud', 'sun', 'moon', 'star', 'rainbow', 'fly', 'flying', 'climb', 'climbing', 'high place', 'cliff', 'fall', 'falling', 'stairs', 'mountain', 'top', 'jump', 'airplane'],
    dreamIds: ['sky', 'sun', 'moon', 'star', 'rainbow', 'fly', 'climb', 'falling', 'mountain', 'stairs', 'airplane'] },
  { id: 'ghost', label: { ko: '귀신·좀비·쫓기는', en: 'ghosts · being chased' }, w: 9,
    ko: ['귀신', '유령', '혼령', '좀비', '괴물', '몬스터', '무섭', '쫓기', '쫓아', '쫓겨', '도망', '도주', '숨어', '도둑', '강도', '납치', '전쟁', '싸움', '총', '칼', '지진', '태풍', '화산', '해골'],
    en: ['ghost', 'spirit', 'zombie', 'monster', 'scary', 'chased', 'chase', 'run away', 'robber', 'thief', 'war', 'fight', 'gun', 'knife', 'earthquake', 'typhoon', 'skeleton'],
    dreamIds: ['ghost', 'chase', 'thief', 'war', 'earthquake', 'tomb'] },
  { id: 'poop', label: { ko: '똥', en: 'poop' }, w: 9,
    ko: ['똥', '대변', '똥을', '똥이'],
    en: ['poop', 'shit', 'feces', 'dung'],
    dreamIds: ['poop', 'money'] }
];

/* 조사·어미(긴 것부터 자른다) */
const DRE_PARTICLES = ['에서는', '에서도', '에게서', '한테서', '으로서', '으로써', '이라고는', '이라고', '이라도', '이라는', '에서', '에게', '한테', '께서', '까지', '부터', '보다', '처럼', '같이', '마다', '밖에', '조차', '커녕', '하고', '이라', '라는', '이랑', '께', '과', '와', '도', '만', '의', '이', '가', '을', '를', '은', '는', '에', '로', '란', '랑', '나', '요', '야', '아', '쯤'];
const DRE_ENDINGS = ['하던', '되던', '했던', '하는', '되는', '했는', '으려고', '으면서', '지만', '는데', '은데', '던데', '어서', '아서', '여서', '해서', '하면', '으면', '어요', '아요', '해요', '했어', '았어', '었어', '였어', '겠다', '겠어', '는다', 'ㄴ다', '다가', '면서', '려고', '으러', '어라', '아라', '시는', '시고', '시며', '시면', '셨', '신', '실', '했', '았', '었', '였', '던', '는', '은', '다', '요', '죠', '지', '게', '길', '듯', '까', '며', '면', '서', '고', '네', '냐', '래'];
const DRE_SUFFIXES = DRE_PARTICLES.concat(DRE_ENDINGS).sort(function (a, b) { return b.length - a.length; });
const DRE_PARTICLES_SORTED = DRE_PARTICLES.slice().sort(function (a, b) { return b.length - a.length; });
const DRE_STOP = ['꿈', '꿈속', '꿈에서', '꿈에', '꿈을', '꿈이', '꿈은', '꿈도', '꿨어', '꿈이야', '꿈이다', '꿈인데', '꾸는', '꾸다', '꿨다', '나온', '나오는', '나왔', '보는', '봤어', '봤다', '본', '어떤', '무슨', '진짜', '엄청', '너무', '정말', '좀', '그', '저', '것', '수', '때', '중', '그냥', '막', '잘', '못', '더', '안', '왜', '뭐', '누가', '어디', '언제', '어떻게', '했어', '있어', '있다', '같은', '해서', '하는', '저런', '이런', '그런', '어느', '매우', '아주', '완전', '그리고', '그러나', '하지만', '그때', '이때', '저때', 'of', 'the', 'a', 'an', 'in', 'on', 'at', 'to', 'is', 'was', 'were', 'and', 'or', 'we', 'our', 'that', 'this', 'it', 'for', 'with', 'about', 'from', 'dream', 'dreams', 'dreamed', 'dreaming', 'have', 'had', 'be', 'been', 'when', 'while', 'then'];

function initDreamTab() {
  if (!V28.db.dream) {
    v28LoadInto('dream', 'dr-results', function () { dreamRenderAll(); });
    return;
  }
  dreamRenderAll();
}
function dreamNorm(s) { return String(s || '').toLowerCase().replace(/[\s·,'"?!.()~\-_/]/g, ''); }
function dreamCore(s) {
  let x = dreamNorm(s);
  for (let i = 0; i < 2; i++) {
    const y = x.replace(/(꿈이었는데|꿈이었어|꿈이다|꿈이야|꿈인데|꿈에서|꿈에|꿈을|꿈이|꿈은|꿈도|꿈속|꿈|꿨어|꿨다|꾸는|꾸다)$/, '');
    if (y && y !== x) x = y; else break;
  }
  return x;
}
function dreamStemStages(tok) {
  const out = [tok];
  let x = tok;
  for (let guard = 0; guard < 5; guard++) {
    let cut = false;
    for (let i = 0; i < DRE_SUFFIXES.length; i++) {
      const s = DRE_SUFFIXES[i];
      if (x.length > s.length && x.slice(-s.length) === s) {
        x = x.slice(0, x.length - s.length);
        if (out.indexOf(x) < 0) out.push(x);
        cut = true;
        break;
      }
    }
    if (!cut) break;
  }
  return out;
}
function dreamParticleStem(tok) {
  let x = tok;
  for (let g = 0; g < 3; g++) {
    let cut = false;
    for (let i = 0; i < DRE_PARTICLES_SORTED.length; i++) {
      const p = DRE_PARTICLES_SORTED[i];
      if (x.length > p.length && x.slice(-p.length) === p) { x = x.slice(0, x.length - p.length); cut = true; break; }
    }
    if (!cut) break;
  }
  return x;
}
function dreamTokenize(rawQ) {
  const words = String(rawQ || '').split(/[\s·,'"?!.()~\-_/]+/).filter(Boolean);
  const list = [];
  words.forEach(function (w) {
    const base = dreamNorm(w);
    if (!base) return;
    const stages = dreamStemStages(base);
    if (/^[a-z]+$/.test(base) && base.length > 3 && /s$/.test(base) && !/ss$/.test(base)) stages.push(base.slice(0, -1));
    list.push({ base: base, stages: stages, pstem: dreamParticleStem(base), stop: false });
  });
  return list;
}
function dreamTokenHitsCluster(tok, syns) {
  for (let i = 0; i < syns.length; i++) {
    const s = dreamNorm(syns[i]);
    if (!s) continue;
    if (s.length === 1) { if (tok.base === s || tok.pstem === s) return true; continue; }
    if (tok.base === s) return true;
    for (let j = 0; j < tok.stages.length; j++) {
      const st = tok.stages[j];
      if (st.length >= 2 && (st === s || st.indexOf(s) >= 0 || s.indexOf(st) >= 0)) return true;
    }
  }
  return false;
}
function dreamClusterHits(tokList, qNorm, langK) {
  const hits = [];
  DRE_CLUSTERS.forEach(function (c) {
    const syns = c[langK] || [];
    let hit = false;
    for (let i = 0; i < syns.length && !hit; i++) {
      const s = dreamNorm(syns[i]);
      if (!s) continue;
      if (s.length === 1) {
        for (let j = 0; j < tokList.length; j++) { if (tokList[j].base === s || tokList[j].pstem === s) { hit = true; break; } }
      } else if (qNorm.indexOf(s) >= 0) {
        hit = true;
      } else {
        for (let j = 0; j < tokList.length && !hit; j++) {
          const stages = tokList[j].stages;
          for (let k = 0; k < stages.length; k++) {
            const st = stages[k];
            if (st.length >= 2 && (st === s || st.indexOf(s) >= 0 || s.indexOf(st) >= 0)) { hit = true; break; }
          }
        }
      }
    }
    if (hit) hits.push(c);
  });
  return hits;
}
function dreamById(db, id) { return (db.dreams || []).filter(d => d.id === id)[0] || db.dreams[0]; }
function dreamOmenClass(o) { return o === '길몽' ? 'good' : (o === '흉몽' ? 'bad' : 'mixed'); }
function dreamOmenLabel(db, d) { return lang === 'ko' ? d.omen : (d.omen_en || (db.omen_levels[d.omen] ? db.omen_levels[d.omen].en : d.omen)); }
function dreamCategory(db, key) { return db.categories[key] || { label_kr: key, label_en: key, emoji: '' }; }

/* 자연어 스마트 검색: 점수 매칭 + 클러스터 + 유사 풀이 fallback(0건 방지) */
function dreamSmartSearch(rawQ) {
  const db = V28.db.dream;
  const out = { hits: [], similar: false, themes: [] };
  if (!db || !db.dreams) return out;
  const qNorm = dreamNorm(rawQ);
  if (!qNorm) return out;
  const qCore = dreamCore(rawQ) || qNorm;
  const langK = lang === 'ko' ? 'ko' : 'en';
  const kf = lang === 'ko' ? 'keywords_kr' : 'keywords_en';
  const tf = lang === 'ko' ? 'title_kr' : 'title_en';

  const tokList = dreamTokenize(rawQ);
  const clusters = dreamClusterHits(tokList, qNorm, langK);
  const cIds = clusters.map(function (c) { return c.id; });
  const hasC = function (id) { return cIds.indexOf(id) >= 0; };
  tokList.forEach(function (tok) {
    let inCluster = false;
    for (let i = 0; i < clusters.length && !inCluster; i++) inCluster = dreamTokenHitsCluster(tok, clusters[i][langK] || []);
    const lastStem = tok.stages[tok.stages.length - 1] || tok.base;
    tok.stop = !inCluster && (DRE_STOP.indexOf(tok.base) >= 0 || DRE_STOP.indexOf(lastStem) >= 0 || DRE_STOP.indexOf(dreamCore(tok.base)) >= 0);
  });

  const scored = db.dreams.map(function (d) {
    const kwCores = (d[kf] || []).map(dreamCore).filter(function (x) { return !!x; });
    const titleCore = dreamCore(d[tf] || '');
    let direct = 0;
    let exact = false;
    let kwExact = false;
    if (titleCore === qCore || kwCores.indexOf(qCore) >= 0) { direct += 120; exact = true; kwExact = true; }
    if (!exact && qCore.length >= 2) {
      if (titleCore.indexOf(qCore) >= 0) direct += 45;
      else if (kwCores.some(function (k) { return k.length >= 2 && k.indexOf(qCore) >= 0; })) direct += 40;
      else if (kwCores.some(function (k) { return k.length >= 2 && qCore.indexOf(k) >= 0; })) direct += 34;
    }
    tokList.forEach(function (tok) {
      if (tok.stop) return;
      let best = 0;
      tok.stages.forEach(function (st, si) {
        if (!st) return;
        const w = si === 0 ? 1 : 0.7;
        let p = 0;
        if (st.length === 1) {
          if (kwCores.indexOf(st) >= 0 && (tok.base === st || tok.pstem === st)) { p = 12 * w; kwExact = true; }
        } else if (kwCores.indexOf(st) >= 0 || titleCore === st) { p = 26 * w; kwExact = true; }
        else if (st.length >= 3 && kwCores.some(function (k) { return k.indexOf(st) >= 0; })) p = 16 * w;
        else if (st.length >= 3 && titleCore.indexOf(st) >= 0) p = 12 * w;
        else if (kwCores.some(function (k) { return k.length >= 2 && st.indexOf(k) >= 0; })) p = 14 * w;
        else if (titleCore.length >= 2 && st.indexOf(titleCore) >= 0) p = 14 * w;
        if (p > best) best = p;
      });
      direct += best;
    });
    let cluster = 0;
    clusters.forEach(function (c) {
      if (c.modifier) return;
      const idx = c.dreamIds.indexOf(d.id);
      if (idx >= 0) cluster += c.w * Math.max(0.3, 1 - 0.07 * idx);
    });
    if (hasC('death')) {
      if (hasC('self') && d.id === 'own_death') cluster += 14;
      if (hasC('parent') && d.id === 'parent_death') cluster += 14;
      if (hasC('relative') && d.id === 'relative_death') cluster += 14;
    }
    const raw = direct + cluster;
    return { d: d, total: raw > 0 ? raw + (d.score || 0) * 0.05 : 0, direct: direct, cluster: cluster, exact: exact, kwExact: kwExact };
  });

  let hits = scored.filter(function (s) { return s.total > 0; }).sort(function (a, b) { return b.total - a.total; });
  const top = hits[0];
  let similar = false;
  if (hits.length) {
    const strong = top.exact || top.kwExact;
    similar = !strong;
    if (strong) {
      hits = hits.filter(function (s) { return s.direct >= 20 || s.cluster >= 12 || s.total >= top.total * 0.2; });
    } else {
      hits = hits.slice(0, 6);
    }
  } else {
    /* 정확·클러스터 매칭이 없을 때: 토큰→제목 부분일치 → 두 글자 유사도(2개 이상) → '낯설거나 흐릿한 꿈' 카드 */
    const sims = [];
    const tryTokens = tokList.filter(function (t) { return !t.stop && t.base.length >= 2; });
    db.dreams.forEach(function (d) {
      const tCore = dreamCore(d[tf] || '');
      let n = 0;
      tryTokens.forEach(function (t) {
        if (t.stages.some(function (st) { return st.length >= 2 && tCore.indexOf(st) >= 0; })) n += 1;
      });
      if (n > 0) sims.push({ d: d, n: n + 1 });
    });
    if (!sims.length && /[\uAC00-\uD7A3]/.test(qCore)) {
      const bg = [];
      for (let i = 0; i + 1 < qCore.length; i++) bg.push(qCore.slice(i, i + 2));
      const need = qCore.length >= 5 ? 3 : (qCore.length >= 4 ? 2 : 1);
      if (bg.length) {
        db.dreams.forEach(function (d) {
          const text = dreamCore(d[tf] || '') + ' ' + (d[kf] || []).map(dreamCore).join(' ');
          let n = 0;
          for (let i = 0; i < bg.length; i++) if (text.indexOf(bg[i]) >= 0) n += 1;
          if (n >= need) sims.push({ d: d, n: n });
        });
      }
    }
    sims.sort(function (a, b) { return b.n - a.n; });
    if (sims.length) hits = sims.slice(0, 3).map(function (x) { return { d: x.d, total: x.n, direct: 0 }; });
    else hits = [{ d: dreamById(db, 'other_dream'), total: 0, direct: 0 }];
    similar = true;
  }
  out.hits = hits.slice(0, 8).map(function (x) { return x.d; });
  out.similar = similar;
  out.themes = clusters.filter(function (c) { return !c.modifier; }).map(function (c) { return c.label; });
  return out;
}
function dreamSearch(rawQ) { return dreamSmartSearch(rawQ).hits; }
function dreamSimilarNoteHtml(themes) {
  const labels = (themes || []).map(function (t) { return lang === 'ko' ? t.ko : t.en; }).filter(Boolean);
  return '<div class="dr-similar-note" role="status"><span class="dr-similar-ico" aria-hidden="true">💡</span>' +
    '<span class="dr-similar-t">' + escapeHtml(v28T('정확히 일치하는 문구가 없어 유사한 꿈 기준으로 풀이했어요.', 'No exact entry found, so we matched the closest dream theme.')) + '</span>' +
    (labels.length ? '<span class="dr-theme-chips">' + labels.slice(0, 3).map(function (l) { return '<span class="dr-theme-chip">' + escapeHtml(l) + '</span>'; }).join('') + '</span>' : '') +
    '</div>';
}

function dreamWire() {
  if (DRE.wired) return; DRE.wired = true;
  const inp = $('dr-q');
  if (inp) {
    let timer = null, composing = false;
    const fire = function () { DRE.q = inp.value; dreamRenderResults(true); };
    inp.addEventListener('compositionstart', function () { composing = true; clearTimeout(timer); });
    inp.addEventListener('compositionend', function () { composing = false; clearTimeout(timer); timer = setTimeout(fire, 60); });
    inp.addEventListener('input', function () { if (composing) return; clearTimeout(timer); timer = setTimeout(fire, 130); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(timer); composing = false; fire(); } });
  }
  const go = $('btn-dr-search'); if (go) go.addEventListener('click', function () { const i2 = $('dr-q'); DRE.q = i2 ? i2.value : ''; dreamRenderResults(true); });
  const tags = $('dr-tags');
  if (tags) tags.addEventListener('click', function (e) {
    const b = e.target && e.target.closest ? e.target.closest('[data-drtag]') : null; if (!b) return;
    const kw = b.getAttribute('data-drtag');
    const i2 = $('dr-q'); if (i2) i2.value = kw;
    DRE.q = kw; dreamRenderResults(true);
  });
  const res = $('dr-results');
  if (res) res.addEventListener('click', function (e) {
    const b = e.target && e.target.closest ? e.target.closest('[data-dreamid]') : null; if (!b) return;
    dreamSelect(b.getAttribute('data-dreamid'));
  });
  const sh = $('btn-dr-reshuffle'); if (sh) sh.addEventListener('click', function () { dreamReshuffle(); });
  const pk = $('btn-dr-pickdream'); if (pk) pk.addEventListener('click', function () {
    DRE.selectedId = null; DRE.variant = 0;
    const card = $('dr-search-card'); if (card) try { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (_) {}
    const i3 = $('dr-q'); if (i3) i3.focus();
    dreamRenderDetail(); dreamRenderBalls();
  });
  const gd = $('dr-guides');
  if (gd) gd.addEventListener('click', function (e) {
    const b = e.target && e.target.closest ? e.target.closest('[data-drguide]') : null; if (!b) return;
    DRE.guide = b.getAttribute('data-drguide'); dreamRenderGuides();
  });
  const dres = $('dr-detail');
  if (dres) dres.addEventListener('click', function (e) {
    const b = e.target && e.target.closest ? e.target.closest('[data-dreamid]') : null; if (!b) return;
    dreamSelect(b.getAttribute('data-dreamid'));
  });
}
function dreamSetSelected(id, scroll) {
  DRE.selectedId = id; DRE.variant = 0;
  const box = $('dr-results');
  if (box) {
    const btns = box.querySelectorAll('.dr-hit');
    for (let i = 0; i < btns.length; i++) {
      const on = btns[i].getAttribute('data-dreamid') === id;
      if (btns[i].classList) btns[i].classList.toggle('active', on);
    }
  }
  dreamRenderDetail(); dreamRenderBalls();
  if (scroll) { const el = $('dr-detail'); if (el) try { el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {} }
}
function dreamSelect(id) { dreamSetSelected(id, true); }
function dreamReshuffle() {
  const db = V28.db.dream; if (!db) return;
  const d = DRE.selectedId ? dreamById(db, DRE.selectedId) : null;
  if (!d) { toast(v28T('먼저 꿈을 검색해 고르세요.', 'Search and pick a dream first.')); return; }
  const prev = dreamBalls();
  let tries = 0, next = prev;
  do { DRE.variant += 1; next = dreamBalls(); tries += 1; }
  while (tries < 8 && next.join(',') === prev.join(','));
  dreamRenderBalls();
  toast(v28T('새 조합으로 다시 맞췄습니다.', 'Reshuffled into a new combination.'));
}
function luckySix(dreamNums, o) {
  const ELN = { wood: [3, 8], fire: [2, 7], earth: [5, 10], metal: [4, 9], water: [1, 6] };
  const ORD = ['wood', 'fire', 'earth', 'metal', 'water'];
  const AUSP = [3, 7, 8, 9, 12, 21, 24, 27, 33];
  const seed = ((o.Y * o.M * o.D) + o.dmElIdx * 11 + o.variant * 17) % 45;
  const picked = [];
  const add = n => { if (n >= 1 && n <= 45 && picked.indexOf(n) < 0 && picked.length < 6) picked.push(n); };
  if (o.variant === 0) (dreamNums || []).forEach(add);
  else (dreamNums || []).slice(0, Math.min(3, (dreamNums || []).length)).forEach(add);
  const pool = ELN[ORD[o.dmElIdx]].concat(ELN[ORD[o.yongElIdx]], AUSP);
  const rot = seed % pool.length;
  pool.slice(rot).concat(pool.slice(0, rot)).forEach(add);
  for (let i = 0; picked.length < 6 && i < 200; i++) add(((seed + i * 7) % 45) + 1);
  for (let n = 1; picked.length < 6 && n <= 45; n++) add(n);
  return picked.sort((a, b) => a - b);
}
function dreamBalls() {
  const db = V28.db.dream; if (!db || !DRE.selectedId) return [];
  const d = dreamById(db, DRE.selectedId);
  const u = v28User(); const t = v28Today();
  return luckySix(d.lucky_numbers, { Y: t.y, M: t.m, D: t.d, dmElIdx: u ? u.dmElIdx : 0, yongElIdx: u ? u.yongElIdx : 0, variant: DRE.variant });
}
function ballClass(n) { return n <= 10 ? 'b1' : n <= 20 ? 'b2' : n <= 30 ? 'b3' : n <= 40 ? 'b4' : 'b5'; }

function dreamRenderAll() { dreamWire(); dreamRenderTags(); dreamRenderResults(); dreamRenderDetail(); dreamRenderBalls(); dreamRenderGuides(); dreamRenderOmen(); }
function dreamRerender() { if (V28.db.dream) dreamRenderAll(); }

function dreamRenderTags() {
  const el = $('dr-tags'); if (!el) return;
  el.innerHTML = DRE_TAGS.map(t => '<button type="button" class="fs-chip dr-tag" data-drtag="' + escapeHtml(lang === 'ko' ? t.ko : t.en) + '">' + t.emoji + ' ' + escapeHtml(lang === 'ko' ? t.ko : t.en) + '</button>').join('');
}
function dreamRenderResults(autoSelectFirst) {
  const db = V28.db.dream; if (!db) return;
  const el = $('dr-results'); if (!el) return;
  const q = (DRE.q || '').trim();
  if (!q) { el.innerHTML = ''; DRE.results = []; DRE.similar = false; DRE.themes = []; if (autoSelectFirst) dreamRenderDetail(); return; }
  const res = dreamSmartSearch(q);
  const hits = res.hits;
  DRE.results = hits;
  DRE.similar = !!res.similar;
  DRE.themes = res.themes || [];
  let html = '';
  if (res.similar) html += dreamSimilarNoteHtml(res.themes);
  if (!hits.length) {
    el.innerHTML = html + '<div class="dr-empty">' + escapeHtml(v28T('검색 결과가 없어요. 다른 단어로 찾아보거나 위의 태그를 눌러 보세요.', 'No match. Try another word or tap a tag above.')) + '</div>';
    return;
  }
  html += hits.map(function (d) {
    const om = dreamOmenLabel(db, d), k = dreamOmenClass(d.omen);
    const on = d.id === DRE.selectedId;
    return '<button type="button" class="dr-hit' + (on ? ' active' : '') + '" data-dreamid="' + d.id + '">' +
      '<span class="dr-hit-t">' + escapeHtml(lang === 'ko' ? d.title_kr : d.title_en) + '</span>' +
      '<span class="dr-omen-badge omen-' + k + '">' + escapeHtml(om) + '</span></button>';
  }).join('');
  el.innerHTML = html;
  const cur = hits.some(function (d) { return d.id === DRE.selectedId; });
  if (autoSelectFirst || !cur) dreamSetSelected(hits[0].id, false);
  else dreamRenderDetail();
}

function dreamRenderDetail() {
  const db = V28.db.dream; const el = $('dr-detail'); if (!db || !el) return;
  if (!DRE.selectedId) {
    el.innerHTML = '<div class="dr-none">' + escapeHtml(v28T('꿈을 검색하거나 태그를 눌러 고르면 1초 만에 해설과 행운 숫자가 열립니다.', 'Search a dream or tap a tag — the reading and lucky numbers open in a second.')) + '</div>';
    return;
  }
  const d = dreamById(db, DRE.selectedId);
  const cat = dreamCategory(db, d.category);
  const om = dreamOmenLabel(db, d), k = dreamOmenClass(d.omen);
  const locked = !isUnlocked('dream');
  const nums = (d.lucky_numbers || []).map(n => '<span class="dr-num-chip ' + ballClass(n) + '">' + n + '</span>').join('');
  const kw = (lang === 'ko' ? d.keywords_kr : d.keywords_en) || [];
  const related = db.dreams.filter(x => x.category === d.category && x.id !== d.id).slice(0, 3);

  let detailHtml = '';
  if (!locked) {
    detailHtml = '<div class="dr-detail-open" id="dr-detail-open">' + v28DetailHead(v28T('꿈 상세 풀이', 'Detailed dream reading'), 'dream') +
      '<p class="dr-advice"><b>' + escapeHtml(v28T('오늘의 조언', 'Advice')) + '</b> ' + escapeHtml(lang === 'ko' ? d.advice_kr : d.advice_en) + '</p>' +
      '<p class="dr-basis">' + escapeHtml(v28T('숫자 근거 — 민속 꿈 숫자는 정답이 하나가 아니라 하도 수리(목 3·8, 화 2·7, 토 5·10, 금 4·9, 수 1·6)와 12지지 순번, 전통 길수, 상징 확장수를 겹쳐 정리했습니다.', 'Number basis — folk dream numbers have no single answer, so the set layers Hado element numbers, the 12-branch ordinal, traditional auspicious numbers and symbol extensions.')) + '</p>' +
      '<div class="dr-related"><h5>' + escapeHtml(v28T('같은 결의 꿈', 'Dreams of the same kind')) + '</h5>' +
        related.map(r => '<button type="button" class="dr-rel" data-dreamid="' + r.id + '">' + escapeHtml(lang === 'ko' ? r.title_kr : r.title_en) + ' <span class="dr-omen-badge omen-' + dreamOmenClass(r.omen) + '">' + escapeHtml(dreamOmenLabel(db, r)) + '</span></button>').join('') +
      '</div></div>';
  } else {
    detailHtml = '<div class="dr-locked-zone">' +
      v28LockNote('dream') +
      '<div class="dr-blur" aria-hidden="true"><p>' + escapeHtml(v28T('오늘의 조언 — ', 'Advice — ') + (lang === 'ko' ? d.advice_kr : d.advice_en).slice(0, 56)) + '…</p></div>' +
    '</div>';
  }

  el.innerHTML = '<div class="dr-dream" id="dr-dream">' +
      '<div class="dr-dream-head"><span class="dr-omen-badge big omen-' + k + '">' + escapeHtml(cat.emoji || '') + ' ' + escapeHtml(om) + '</span>' +
        '<span class="dr-cat">' + escapeHtml(cat.emoji + ' ' + (lang === 'ko' ? cat.label_kr : cat.label_en)) + '</span>' +
        '<span class="dr-stars" aria-hidden="true">' + v28Stars(d.score) + '</span></div>' +
      '<h4 class="dr-title">' + escapeHtml(lang === 'ko' ? d.title_kr : d.title_en) + '</h4>' +
      '<p class="dr-meaning">' + escapeHtml(lang === 'ko' ? d.meaning_kr : d.meaning_en) + '</p>' +
      '<div class="dr-nums-free"><span class="dr-nums-l">' + escapeHtml(v28T('이 꿈의 숫자', 'Numbers for this dream')) + '</span>' + nums + '</div>' +
      '<div class="dr-kws">' + kw.slice(0, 8).map(x => '<span class="dr-kw">#' + escapeHtml(x) + '</span>').join('') + '</div>' +
      detailHtml +
    '</div>';

  if (locked) {
    /* 첫 상세 자리에 페이월을 함께 그린다 */
    el.innerHTML += v28PaywallHtml('dream', 'dream', {
      head: v28T('꿈·징조 상세 풀이 열기', 'Open the detailed dream & omen reading'),
      desc: v28T('꿈의 오늘의 조언, 같은 결의 꿈, 숫자 활용 팁, 오늘의 징조 상세(컬러·방위 이유·피할 행동 대안)가 열립니다.', 'Opens the dream’s advice, related dreams, number-matching tips and the full omen detail (colour, direction, what to do instead).'),
      preview: [(lang === 'ko' ? d.advice_kr : d.advice_en).slice(0, 60) + '…', v28T('오늘의 징조 상세 — 컬러 의미·방위 길한 일·피할 행동 대안', 'Omen detail — colour meaning, direction, what to do instead')],
      btn: v28T('상세 풀이 보기', 'Open the detailed reading')
    });
  }
  const wTopic = d.category === 'wealth' ? 'wealth' : d.category === 'love' ? 'love' : d.category === 'career' ? 'work' : 'general';
  const dTitle = lang === 'ko' ? d.title_kr : d.title_en;
  const dNums = dreamBalls().join(', ');
  v28SetShare('dream', 'FateLens 꿈해몽 · ' + dTitle,
    '🌙 ' + v28T('FateLens 꿈해몽 — ', 'FateLens dream reading — ') + dTitle + ' (' + om + ')\n' + v28T('행운 숫자 6개: ', 'Six lucky numbers: ') + dNums, 'dream');
  el.innerHTML += v28WisdomBlock('dream', 'dream', wTopic) + v28ShareBtn('dream');
}

function dreamRenderBalls() {
  const db = V28.db.dream; const el = $('dr-balls'); if (!db || !el) return;
  const label = $('dr-num-for');
  if (!DRE.selectedId) {
    el.innerHTML = '<p class="fs-note">' + escapeHtml(v28T('꿈을 고르면 그 꿈과 어울리는 숫자 6개가 자동으로 맞춰집니다.', 'Pick a dream and six numbers matched to it appear here.')) + '</p>';
    if (label) label.textContent = '';
    return;
  }
  const d = dreamById(db, DRE.selectedId);
  const nums = dreamBalls();
  const u = v28User();
  if (label) label.textContent = (lang === 'ko' ? d.title_kr : d.title_en);
  const dT2 = lang === 'ko' ? d.title_kr : d.title_en;
  v28SetShare('numbers', 'FateLens 행운 숫자 6개 · ' + dT2,
    '🎱 ' + v28T('FateLens 꿈·징조 — ', 'FateLens Dreams & Omens — ') + dT2 + '\n' + v28T('행운 숫자 6개: ', 'Six lucky numbers: ') + nums.join(', '), 'dream');
  el.innerHTML = nums.map(n => '<span class="dr-ball ' + ballClass(n) + '">' + n + '</span>').join('') +
    '<p class="dr-ball-note">' + escapeHtml(v28T('오늘 ' + v28Today().m + '월 ' + v28Today().d + '일 · 일간 ' + (u ? EL_META[u.dmEl].ko.short : '목') + ' · ' + (DRE.variant ? '다시 조합 ' + DRE.variant + '회' : '기본 조합'), 'Today ' + v28Today().m + '/' + v28Today().d + ' · day master ' + (u ? EL_META[u.dmEl].en.short : 'Wood') + ' · ' + (DRE.variant ? 'reshuffle #' + DRE.variant : 'default'))) + '</p>';
  const nsh = $('dr-num-share');
  if (nsh) nsh.innerHTML = v28ShareBtn('numbers');
}

function dreamRenderGuides() {
  const db = V28.db.dream; const el = $('dr-guides'); if (!db || !el) return;
  const gs = db.number_usage_guides || [];
  const cur = gs.filter(g => g.id === DRE.guide)[0] || gs[0];
  if (!cur) { el.innerHTML = ''; return; }
  const locked = !isUnlocked('dream');
  const koClean = x => lang === 'ko' ? String(x).replace(/lucky_numbers/g, '행운 숫자') : x;
  el.innerHTML = '<div class="dr-guide-chips" role="tablist">' + gs.map(function (g) {
    const on = g.id === cur.id;
    return '<button type="button" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" class="fs-chip dr-gchip' + (on ? ' active' : '') + '" data-drguide="' + g.id + '">' + (g.emoji || '') + ' ' + escapeHtml(lang === 'ko' ? g.title_kr : g.title_en) + '</button>';
  }).join('') + '</div>' +
  '<div class="dr-guide-body"><ul class="dr-guide-list">' + (lang === 'ko' ? cur.how_to_use_kr : cur.how_to_use_en).map(x => '<li>' + escapeHtml(koClean(x)) + '</li>').join('') + '</ul>' +
    (locked ? v28LockNote('dream') : '<div class="dr-tips"><b>' + escapeHtml(v28T('맞춤 팁', 'Matching tips')) + '</b><ul>' + (lang === 'ko' ? cur.matching_tips_kr : cur.matching_tips_en).map(x => '<li>' + escapeHtml(koClean(x)) + '</li>').join('') + '</ul></div>') +
    '<p class="dr-guide-disc">' + escapeHtml(lang === 'ko' ? cur.disclaimer_kr : cur.disclaimer_en) + '</p></div>';
}

/* ---------- 오늘의 징조 ---------- */
function dreamOmenData(db) {
  const u = v28User(); const t = v28Today();
  const yong = u ? u.yongEl : 'wood';
  const dayIdx = v28DayGanjiIndex(t.y, t.m, t.d);
  const dayBr = dayIdx % 12;
  const dayEl = BR_EL[dayBr];
  const lk = db.lucky;
  const col = lk.colors;
  const pal = col.palette_by_element;
  const gen = col.generation_cycle, ctrl = col.control_cycle;
  const mainCol = col.items.filter(x => x.id === pal[yong][0])[0];
  const subId = (ctrl[dayEl] === yong) ? pal[gen[yong]][0] : pal[dayEl][0];
  const subCol = col.items.filter(x => x.id === subId)[0];
  const avoidColEl = DRE_CTRLOF[yong];
  const avoidCol = col.items.filter(x => x.id === pal[avoidColEl][0])[0];
  const haeng = lk.numbers.haeng_numbers;
  const mainNum = haeng[yong][t.d % 2];
  const subNum = haeng[DRE_GENOF[yong]][(t.d + 1) % 2];
  const avoidNums = haeng[DRE_CTRLOF[yong]].slice();
  const clashBr = (dayBr + 6) % 12;
  const clashDir = DRE_BR_DIR[clashBr];
  const dirs = (lk.directions.element_to_directions[yong] || []).slice();
  const pickDirId = dirs.filter(id => id !== clashDir)[0] || dirs[0] || 'N';
  const dirItem = lk.directions.items.filter(x => x.id === pickDirId)[0] || lk.directions.items[0];
  /* 피할 행동 2~3개: 일진 충·형 + 내 원국에서 많은 오행 */
  let idxs = [];
  if (u) {
    const ub = u.dayBr;
    const diff = (dayBr - ub + 12) % 12;
    const clash = diff === 6;
    const hyeong = DRE_HYEONG.some(g => g.indexOf(dayBr) >= 0 && g.indexOf(ub) >= 0);
    let dom = 'fire', domN = -1;
    Object.keys(u.elCount || {}).forEach(function (k) { if (u.elCount[k] > domN) { domN = u.elCount[k]; dom = k; } });
    idxs = (DRE_AVOID_BY_EL[dom] || []).slice();
    if (clash || hyeong) idxs = idxs.concat(DRE_AVOID_CLASH);
    idxs = idxs.filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
    if (!idxs.length) idxs = [2, 6, 10];
  } else { idxs = [2, 6, 10]; }
  const avoidItems = idxs.map(i => lk.avoid_actions.items[i - 1]).filter(Boolean);
  return { t: t, yong: yong, dayBr: dayBr, mainCol: mainCol, subCol: subCol, avoidCol: avoidCol, mainNum: mainNum, subNum: subNum, avoidNums: avoidNums, dirItem: dirItem, clashDir: clashDir, dirs: dirs, avoidItems: avoidItems, u: u };
}
function dreamRenderOmen() {
  const db = V28.db.dream; const el = $('dr-omen'); if (!db || !el) return;
  const o = dreamOmenData(db);
  const locked = !isUnlocked('dream');
  const dateEl = $('dr-omen-date');
  if (dateEl) dateEl.textContent = v28T(o.t.m + '월 ' + o.t.d + '일 · ' + v28WeekKr(new Date(o.t.y, o.t.m - 1, o.t.d)) + '요일', v28WeekEn(new Date(o.t.y, o.t.m - 1, o.t.d)) + ' · ' + o.t.m + '/' + o.t.d);

  const seenCol = new Set();
  const colorChips = [
    { item: o.mainCol, cls: 'dr-color', prefix: '' },
    { item: o.subCol, cls: 'dr-color sub', prefix: '' },
    { item: o.avoidCol, cls: 'dr-color avoid', prefix: v28T('피할 색 ', 'avoid ') }
  ].filter(function (c) {
    if (!c.item) return false;
    const key = c.item.id || (lang === 'ko' ? c.item.name_kr : c.item.name_en);
    if (seenCol.has(key)) return false;
    seenCol.add(key);
    return true;
  }).map(function (c) {
    return '<span class="' + c.cls + '"><i style="background:' + c.item.hex + '"></i>' + escapeHtml(c.prefix + (lang === 'ko' ? c.item.name_kr : c.item.name_en)) + '</span>';
  }).join('');
  const colorBlock = '<div class="dr-omen-row"><span class="dr-omen-l">' + escapeHtml(v28T('오늘의 컬러', 'Colour')) + '</span>' +
    '<div class="dr-colors">' + colorChips + '</div></div>';
  const numBlock = '<div class="dr-omen-row"><span class="dr-omen-l">' + escapeHtml(v28T('오늘의 숫자', 'Numbers')) + '</span>' +
    '<div class="dr-omen-nums"><span class="dr-ball sm ' + ballClass(o.mainNum) + '">' + o.mainNum + '</span><span class="dr-ball sm ' + ballClass(o.subNum) + '">' + o.subNum + '</span>' +
    '<span class="dr-avoid-nums">' + escapeHtml(v28T('피할 숫자 ', 'avoid ')) + o.avoidNums.join(' · ') + '</span></div></div>';
  const dirBlock = '<div class="dr-omen-row"><span class="dr-omen-l">' + escapeHtml(v28T('오늘의 방위', 'Direction')) + '</span>' +
    '<div class="dr-omen-dir"><b>' + escapeHtml(v28T(o.dirItem.name_kr, o.dirItem.name_en)) + '</b> <span>' + escapeHtml(v28T(o.dirItem.meaning_kr, o.dirItem.meaning_en)) + '</span>' +
    (o.dirs.indexOf(o.clashDir) >= 0 ? '<span class="dr-dir-caution">' + escapeHtml(v28T('오늘은 ' + (db.lucky.directions.items.filter(x => x.id === o.clashDir)[0] || {}).name_kr + '쪽은 한 박자 쉬어 가세요.', 'Take a beat before heading ' + ((db.lucky.directions.items.filter(x => x.id === o.clashDir)[0] || {}).name_en || '') + ' today.')) + '</span>' : '') + '</div></div>';
  const avoidTitles = '<div class="dr-omen-row"><span class="dr-omen-l">' + escapeHtml(v28T('피할 행동', 'Skip today')) + '</span><div class="dr-avoid-list">' +
    o.avoidItems.map(a => '<span class="dr-avoid-chip">' + escapeHtml(v28T(a.title_kr, a.title_en)) + '</span>').join('') + '</div></div>';

  let detail = '';
  if (!locked) {
    detail = '<div class="dr-omen-detail" id="dr-omen-detail">' + v28DetailHead(v28T('오늘의 징조 상세', 'Full omen detail'), 'dream') +
      '<div class="pl-row"><span>' + escapeHtml(v28T('컬러', 'Colour')) + '</span><p><b>' + escapeHtml(v28T(o.mainCol.name_kr, o.mainCol.name_en)) + '</b> — ' + escapeHtml(v28T(o.mainCol.meaning_kr + ' · ' + o.mainCol.use_kr, o.mainCol.meaning_en + ' · ' + o.mainCol.use_en)) + '</p></div>' +
      '<div class="pl-row"><span>' + escapeHtml(v28T('방위', 'Direction')) + '</span><p>' + escapeHtml(v28T(o.dirItem.name_kr + ' — ' + o.dirItem.meaning_kr + ' · 길한 일: ' + (o.dirItem.good_for_kr || []).join(', ') + ' · 주의: ' + o.dirItem.caution_kr, o.dirItem.name_en + ' — ' + o.dirItem.meaning_en + ' · good for: ' + (o.dirItem.good_for_en || []).join(', ') + ' · caution: ' + o.dirItem.caution_en)) + '</p></div>' +
      o.avoidItems.map(a => '<div class="pl-row"><span>' + escapeHtml(v28T('피할 행동', 'Skip')) + '</span><p><b>' + escapeHtml(v28T(a.title_kr, a.title_en)) + '</b> — ' + escapeHtml(v28T(a.why_kr + ' 대신: ' + a.instead_kr, a.why_en + ' Instead: ' + a.instead_en)) + '</p></div>').join('') +
      '</div>';
  } else {
    detail = '<p class="dr-omen-more">' + escapeHtml(v28T('컬러 의미·방위 이유·피할 행동 대신 할 일은 상세 풀이에서 열립니다.', 'Colour meaning, direction notes and what to do instead open in the detailed reading.')) + '</p>';
  }

  v28SetShare('omen', 'FateLens 오늘의 징조',
    '🍀 ' + v28T('FateLens 오늘의 징조 — ', 'FateLens today’s omens — ') + v28T('컬러 ', 'colour ') + (lang === 'ko' ? o.mainCol.name_kr : o.mainCol.name_en) +
    ' · ' + v28T('숫자 ', 'number ') + o.mainNum + ' · ' + v28T('방위 ', 'direction ') + (lang === 'ko' ? o.dirItem.name_kr : o.dirItem.name_en), 'dream');
  el.innerHTML = colorBlock + numBlock + dirBlock + avoidTitles + detail + v28WisdomBlock('dream', 'omen', 'general') + v28ShareBtn('omen');
}


/* ============================================================
   FateLens v2.8 — 「풍수·택일」 탭
   · 내 사주 × 집 풍수: 용신 오행 → 방향·층수·색·배치·소품
   · 손 없는 날(실제 음력 표 2024~2036) + 개인 길일 점수(가중치 13) + 목적별 3줄 체크리스트
   ============================================================ */

const FS = { el: null, purpose: 'move', dateStr: null, wired: false, els: ['wood', 'fire', 'earth', 'metal', 'water'] };

function initFengshuiTab() {
  if (!V28.db.fengshui) {
    v28LoadInto('fengshui', 'fs-home-result', function () { fengshuiRenderAll(); });
    return;
  }
  fengshuiRenderAll();
}
function fsEnsureDefaults() {
  const u = v28User();
  if (!FS.el) FS.el = (u && u.yongEl) || 'wood';
  if (!FS.dateStr) { const t = v28Today(); FS.dateStr = v28ISO(t.y, t.m, t.d); }
}
function fengshuiWire() {
  if (FS.wired) return; FS.wired = true;
  const chips = $('fs-elchips');
  if (chips) chips.addEventListener('click', function (e) {
    const b = e.target && e.target.closest ? e.target.closest('[data-fsel]') : null; if (!b) return;
    FS.el = b.getAttribute('data-fsel'); fengshuiRenderAll();
  });
  const ps = $('fs-purposes');
  if (ps) ps.addEventListener('click', function (e) {
    const b = e.target && e.target.closest ? e.target.closest('[data-fspurpose]') : null; if (!b) return;
    FS.purpose = b.getAttribute('data-fspurpose'); fengshuiRenderAll();
  });
  const dr = $('fs-date-result');
  if (dr) dr.addEventListener('change', function (e) {
    const t = e.target;
    if (t && t.id === 'fs-date-input' && t.value) { FS.dateStr = t.value; fengshuiRenderDates(); }
  });
}
function fengshuiRenderAll() {
  fengshuiWire(); fsEnsureDefaults();
  fengshuiRenderElChips(); fengshuiRenderPurposes(); fengshuiRenderHome(); fengshuiRenderDates();
}
function fengshuiRerender() { if (V28.db.fengshui) fengshuiRenderAll(); }

function fengshuiRenderElChips() {
  const db = V28.db.fengshui; const el = $('fs-elchips'); if (!db || !el) return;
  const u = v28User();
  const tag = $('fs-yong-tag');
  if (tag) tag.textContent = u ? v28T('사주 용신: ' + EL_META[u.yongEl].ko.short, 'Saju yong element: ' + EL_META[u.yongEl].en.short) : '';
  el.innerHTML = FS.els.map(function (k) {
    const it = db.fengshui.items.filter(x => x.element === k)[0] || {};
    const on = k === FS.el;
    return '<button type="button" class="fs-chip fs-elchip el-' + k + (on ? ' active' : '') + '" data-fsel="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
      '<i style="background:' + ((it.color_hexes || ['#ccc'])[0]) + '"></i>' + escapeHtml(lang === 'ko' ? it.element_kr : it.element_en) + '</button>';
  }).join('');
}
function fengshuiRenderPurposes() {
  const db = V28.db.fengshui; const el = $('fs-purposes'); if (!db || !el) return;
  el.innerHTML = db.dates.purposes.map(function (p) {
    const on = p.id === FS.purpose;
    return '<button type="button" class="fs-chip fs-pchip' + (on ? ' active' : '') + '" data-fspurpose="' + p.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + (p.emoji || '') + ' ' + escapeHtml(v28F(p, 'name')) + '</button>';
  }).join('');
}

/* ---------- 내 사주 × 집 풍수 ---------- */
function fengshuiRenderHome() {
  const db = V28.db.fengshui; const el = $('fs-home-result'); if (!db || !el) return;
  const it = db.fengshui.items.filter(x => x.element === FS.el)[0] || db.fengshui.items[0];
  const locked = !isUnlocked('fengshui');
  const labels = db.fengshui.room_labels;
  const rooms = db.fengshui.room_order || ['entrance', 'living', 'bed', 'desk'];
  const dirNames = arr => (arr || []).map(d => v28T(d.name_kr, d.name_en)).join(' · ');
  const colors = (it.colors_kr || []).map(function (c, i) {
    const hex = (it.color_hexes || [])[i] || '#ddd';
    const nm = lang === 'ko' ? c : ((it.colors_en || [])[i] || c);
    return '<span class="fs-swatch"><i style="background:' + hex + '"></i>' + escapeHtml(nm) + '</span>';
  }).join('');
  const tip = k => '<div class="fs-tip"><span class="fs-tip-k">' + escapeHtml(v28T(labels[k].kr, labels[k].en)) + '</span><p>' + escapeHtml(it.placements[k][lang === 'ko' ? 'kr' : 'en']) + '</p></div>';
  const items = (lang === 'ko' ? it.recommended_items_kr : it.recommended_items_en) || [];

  let detail = '';
  if (!locked) {
    detail = '<div class="fs-home-detail" id="fs-home-detail">' + v28DetailHead(v28T('집 풍수 맞춤 전략', 'Tailored home feng shui'), 'fengshui') +
      '<div class="fs-tip"><span class="fs-tip-k">' + escapeHtml(v28T(labels.living.kr, labels.living.en)) + '</span><p>' + escapeHtml(it.placements.living[lang === 'ko' ? 'kr' : 'en']) + '</p></div>' +
      '<p class="fs-dirnote"><b>' + escapeHtml(v28T('방위 이유', 'Why these directions')) + '</b> ' + escapeHtml(v28F(it, 'direction_note')) + '</p>' +
      '<div class="fs-sec"><h5>' + escapeHtml(v28T('피할 인테리어', 'Avoid at home')) + '</h5><ul>' + ((lang === 'ko' ? it.avoid_interior_kr : it.avoid_interior_en) || []).map(x => '<li>' + escapeHtml(x) + '</li>').join('') + '</ul></div>' +
      '<div class="fs-sec"><h5>' + escapeHtml(v28T('소재', 'Materials')) + '</h5><p>' + escapeHtml(((lang === 'ko' ? it.materials_kr : it.materials_en) || []).join(' · ')) + '</p></div>' +
      '</div>';
  } else {
    detail = '<div class="fs-home-lock">' + v28LockNote('fengshui') +
      '<div class="fs-blur" aria-hidden="true"><p>' + escapeHtml(v28T('거실 — ', 'Living — ') + it.placements.living[lang === 'ko' ? 'kr' : 'en'].slice(0, 48)) + '…</p><p>' + escapeHtml(v28T('피할 인테리어 — ', 'Avoid — ') + ((lang === 'ko' ? it.avoid_interior_kr : it.avoid_interior_en) || [''])[0]) + '</p></div></div>';
  }

  v28SetShare('fs-home', 'FateLens 풍수 · ' + v28F(it, 'keyword'),
    '🏠 ' + v28T('FateLens 풍수 — ', 'FateLens feng shui — ') + v28F(it, 'one_liner') + '\n' + v28T('추천 방위 ', 'Directions ') + dirNames(it.directions_primary) + ' · ' + v28T('추천 색 ', 'Colours ') + (it.colors_kr || []).join(', '), 'fengshui');

  el.innerHTML = '<div class="fs-home-in">' +
    '<div class="fs-oneliner">' + escapeHtml(v28F(it, 'one_liner')) + '</div>' +
    '<div class="fs-kwrow"><span class="fs-kwpill">' + escapeHtml(v28F(it, 'keyword')) + '</span>' +
      '<span class="fs-kwpill">' + escapeHtml(v28T('추천 방위 ', 'Directions ') + dirNames(it.directions_primary)) + '</span>' +
      '<span class="fs-kwpill">' + escapeHtml(v28T('보조 ', 'Auxiliary ') + dirNames(it.directions_auxiliary)) + '</span></div>' +
    '<div class="fs-row"><span class="fs-row-l">' + escapeHtml(v28T('층수 성향', 'Floors')) + '</span><span>' + escapeHtml(v28F(it, 'floor_tendency')) + '</span></div>' +
    '<div class="fs-row"><span class="fs-row-l">' + escapeHtml(v28T('추천 색', 'Colours')) + '</span><span class="fs-swatches">' + colors + '</span></div>' +
    '<div class="fs-tips">' + tip('entrance') + tip('bed') + tip('desk') + '</div>' +
    '<div class="fs-row"><span class="fs-row-l">' + escapeHtml(v28T('추천 소품', 'Items')) + '</span><span>' + escapeHtml(items.slice(0, 3).join(' · ')) + '</span></div>' +
    detail +
    v28WisdomBlock('fengshui', 'fengshui_home', FS.el === 'wood' ? 'work' : FS.el === 'fire' ? 'love' : FS.el === 'metal' ? 'wealth' : 'general') +
    v28ShareBtn('fs-home') +
  '</div>';
}

/* ---------- 손 없는 날 · 개인 길일 ---------- */
function fsInRange(y, m, d) {
  const s = Date.UTC(y, m - 1, d);
  return s >= Date.UTC(2024, 0, 1) && s <= Date.UTC(2036, 11, 31);
}
function fsUpcomingSonFree(table, fromY, fromM, fromD, count) {
  const out = [];
  const dt = new Date(fromY, fromM - 1, fromD);
  for (let i = 0; i < 150 && out.length < count; i++) {
    const y = dt.getFullYear(), m = dt.getMonth() + 1, d = dt.getDate();
    const l = v28SolarToLunar(table, y, m, d);
    if (l && v28IsSonFree(l)) out.push({ y: y, m: m, d: d, l: l });
    dt.setDate(dt.getDate() + 1);
  }
  return out;
}
function fsRelations(db, dayBr, userBr) {
  const dates = db.dates, br = dates.branches;
  const a = br[dayBr].hanja, b = br[userBr].hanja;
  const inPair = (p) => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a);
  const rel = dates.relations;
  const yukhap = rel.yukhap.some(inPair);
  const chung = rel.chung.some(inPair);
  const hae = rel.hae.some(inPair);
  const samhap = rel.samhap.some(g => g.branches.indexOf(a) >= 0 && g.branches.indexOf(b) >= 0 && a !== b);
  const hyeong = rel.hyeong.some(function (g) {
    const bs = g.branches;
    if (bs.length === 1) return a === b && bs[0] === a;
    return bs.indexOf(a) >= 0 && bs.indexOf(b) >= 0 && a !== b;
  });
  return { yukhap: yukhap, samhap: samhap, same: dayBr === userBr, chung: chung, hyeong: hyeong, hae: hae };
}
function fsEvalDate(db, y, m, d, userBr, yong, purposeId) {
  const dates = db.dates;
  const table = dates.son_no_neun_nal.lunar_month_starts;
  const l = v28SolarToLunar(table, y, m, d);
  const gi = v28DayGanjiIndex(y, m, d);
  const dayBr = gi % 12;
  const dEl = dates.branches[dayBr].element;
  const son = v28IsSonFree(l);
  const rl = fsRelations(db, dayBr, userBr);
  const gen = db.elements.generation_cycle, ctrl = db.elements.control_cycle;
  const wmap = {}; dates.weight_rule.weights.forEach(w => { wmap[w.code] = w; });
  const applied = [];
  const add = function (code, val) { if (val) applied.push({ code: code, delta: val, label: v28F(wmap[code], 'label') }); };
  if (rl.yukhap) add('yukhap_day_branch', wmap.yukhap_day_branch.delta);
  if (rl.samhap) add('samhap_day_branch', wmap.samhap_day_branch.delta);
  if (rl.same) add('same_branch', wmap.same_branch.delta);
  if (rl.chung) add('chung_day_branch', wmap.chung_day_branch.delta);
  if (rl.hyeong) add('hyeong_day_branch', wmap.hyeong_day_branch.delta);
  if (rl.hae) add('hae_day_branch', wmap.hae_day_branch.delta);
  if (dEl === yong) add('yong_same', wmap.yong_same.delta);
  if (gen[dEl] === yong) add('yong_generates_day', wmap.yong_generates_day.delta);
  if (gen[yong] === dEl) add('day_generates_yong_side', wmap.day_generates_yong_side.delta);
  if (ctrl[dEl] === yong) add('day_controls_yong', wmap.day_controls_yong.delta);
  if (son) {
    const sb = wmap.son_no_neun_nal;
    add('son_no_neun_nal', (sb.delta_by_purpose && sb.delta_by_purpose[purposeId]) || sb.delta);
  }
  let score = dates.weight_rule.base;
  applied.forEach(a => { score += a.delta; });
  score = Math.max(dates.weight_rule.clamp[0], Math.min(dates.weight_rule.clamp[1], score));
  const grades = dates.weight_rule.grades;
  let grade = grades[grades.length - 1];
  for (let i = 0; i < grades.length; i++) if (score >= grades[i].min) { grade = grades[i]; break; }
  return { y: y, m: m, d: d, lunar: l, son: son, dayBr: dayBr, dayEl: dEl, rel: rl, applied: applied, score: score, grade: grade };
}
function fsPersonal(db) {
  const u = v28User();
  return { userBr: u ? u.dayBr : 0, yong: FS.el || (u ? u.yongEl : 'wood') };
}

function fengshuiRenderDates() {
  const db = V28.db.fengshui; const el = $('fs-date-result'); if (!db || !el) return;
  const dates = db.dates;
  const table = dates.son_no_neun_nal.lunar_month_starts;
  const t = v28Today();
  const per = fsPersonal(db);
  const purpose = dates.purposes.filter(p => p.id === FS.purpose)[0] || dates.purposes[0];
  const locked = !isUnlocked('fengshui');
  const upcoming = fsUpcomingSonFree(table, t.y, t.m, t.d, 6);

  const sonList = upcoming.map(function (x) {
    const dt = new Date(x.y, x.m - 1, x.d);
    const wk = v28T(v28WeekKr(dt) + '요일', v28WeekEn(dt));
    const dstr = v28T((x.m) + '/' + x.d, mEn(x.m) + ' ' + x.d);
    return '<span class="fs-sonday"><b>' + dstr + '</b><small>' + escapeHtml(wk) + ' · ' + escapeHtml(v28T('음력 ' + x.l.lunarMonth + '.' + x.l.lunarDay, 'lunar ' + x.l.lunarMonth + '.' + x.l.lunarDay)) + '</small></span>';
  }).join('');

  const dv = v28ParseISO(FS.dateStr || v28ISO(t.y, t.m, t.d));
  let checkHtml = '';
  if (!fsInRange(dv.y, dv.m, dv.d)) {
    checkHtml = '<div class="fs-outrange">' + escapeHtml(v28T('표는 양력 2024~2036년만 지원합니다. 그 범위의 날짜를 골라 주세요.', 'The table covers solar years 2024–2036 only; pick a date inside that range.')) + '</div>';
  } else {
    const ev = fsEvalDate(db, dv.y, dv.m, dv.d, per.userBr, per.yong, purpose.id);
    const dt = new Date(dv.y, dv.m - 1, dv.d);
    const wk = v28T(v28WeekKr(dt) + '요일', v28WeekEn(dt));
    const relTags = [];
    if (ev.rel.yukhap) relTags.push(v28T('육합', 'six-combine'));
    if (ev.rel.samhap) relTags.push(v28T('삼합', 'three-harmony'));
    if (ev.rel.same) relTags.push(v28T('같은 지지', 'same branch'));
    if (ev.rel.chung) relTags.push(v28T('충', 'clash'));
    if (ev.rel.hyeong) relTags.push(v28T('형', 'punishment'));
    if (ev.rel.hae) relTags.push(v28T('해', 'harm'));
    checkHtml = '<div class="fs-check' + (ev.son ? ' is-son' : '') + '">' +
      '<div class="fs-check-head"><b>' + escapeHtml(v28ISO(dv.y, dv.m, dv.d)) + ' (' + escapeHtml(wk) + ')</b>' +
        '<span class="fs-sonbadge ' + (ev.son ? 'yes' : 'no') + '">' + escapeHtml(ev.son ? v28T('손 없는 날 ✓', 'Son-free day ✓') : v28T('손 없는 날 아님', 'Not a son-free day')) + '</span></div>' +
      '<div class="fs-check-meta">' + escapeHtml(v28T('음력 ' + (ev.lunar.leap ? '윤' : '') + ev.lunar.lunarMonth + '월 ' + ev.lunar.lunarDay + '일', 'Lunar ' + (ev.lunar.leap ? 'leap ' : '') + ev.lunar.lunarMonth + '.' + ev.lunar.lunarDay)) +
        ' · ' + escapeHtml(v28T('일진 ' + dates.branches[ev.dayBr].kr + '일 · ' + EL_META[dates.branches[ev.dayBr].element].ko.name, dates.branches[ev.dayBr].animal_en + ' day · ' + EL_META[dates.branches[ev.dayBr].element].en.name)) +
        (relTags.length ? ' · ' + escapeHtml(v28T('내 일지와 ', 'with your day branch: ') + relTags.join('·')) : '') + '</div>';
    if (!locked) {
      checkHtml += '<div class="fs-score-row"><span class="fs-grade g-' + (ev.grade.min >= 65 ? 'hi' : ev.grade.min >= 45 ? 'mid' : 'lo') + '">' + escapeHtml(v28F(ev.grade, 'label')) + '</span><span class="fs-score-num">' + ev.score + escapeHtml(v28T('점', ' pts')) + '</span>' +
        '<span class="fs-score-p">' + escapeHtml(v28T('목적: ', 'Purpose: ') + v28F(purpose, 'name')) + '</span></div>' +
        '<ul class="fs-applied">' + ev.applied.map(a => '<li><span>' + escapeHtml(a.label) + '</span><b>' + (a.delta > 0 ? '+' : '') + a.delta + '</b></li>').join('') + '</ul>' +
        '<p class="fs-score-note">' + escapeHtml(v28F(dates.weight_rule, 'disclaimer')) + '</p>';
    } else {
      checkHtml += '<div class="fs-score-locked"><span aria-hidden="true">🔒</span> ' + escapeHtml(v28T('이 날의 개인 길일 점수(50점 기준 ±가중치)와 등급·근거는 상세 풀이에서 열립니다.', 'This day’s personal date score (base 50 ± weights), grade and reasons open in the detailed reading.')) + '</div>';
    }
    checkHtml += '</div>';

    /* 개인 길일 Top 5 (유료) */
    if (!locked) {
      const cand = [];
      const dtc = new Date(t.y, t.m - 1, t.d);
      for (let i = 0; i < 30; i++) {
        const y = dtc.getFullYear(), m = dtc.getMonth() + 1, dd = dtc.getDate();
        if (fsInRange(y, m, dd)) {
          const e2 = fsEvalDate(db, y, m, dd, per.userBr, per.yong, purpose.id);
          cand.push(e2);
        }
        dtc.setDate(dtc.getDate() + 1);
      }
      cand.sort((a, b) => b.score - a.score || (b.son ? 1 : 0) - (a.son ? 1 : 0) || (a.chung ? 1 : 0) - (b.chung ? 1 : 0) || (a.y - b.y) || (a.m - b.m) || (a.d - b.d));
      const top = cand.slice(0, 5);
      checkHtml += '<div class="fs-top"><h5>' + escapeHtml(v28T('앞으로 30일 · ' + v28F(purpose, 'name') + ' 개인 길일 Top 5', 'Next 30 days · top 5 personal dates for ' + v28F(purpose, 'name'))) + '</h5>' +
        '<ol class="fs-toplist">' + top.map(function (e2) {
          const dt2 = new Date(e2.y, e2.m - 1, e2.d);
          return '<li><button type="button" class="fs-topbtn" data-fsdate="' + v28ISO(e2.y, e2.m, e2.d) + '"><b>' + v28T(e2.m + '/' + e2.d, mEn(e2.m) + ' ' + e2.d) + '</b> (' + escapeHtml(v28T(v28WeekKr(dt2), v28WeekEn(dt2))) + ')' +
            (e2.son ? ' <span class="fs-son-mini">' + escapeHtml(v28T('손 없는 날', 'son-free')) + '</span>' : '') +
            '<span class="fs-topscore">' + escapeHtml(v28F(e2.grade, 'label')) + ' ' + e2.score + '</span></button></li>';
        }).join('') + '</ol></div>';
    }
  }

  const checklist = (purpose.checklist || []).map(c => '<li>' + escapeHtml(lang === 'ko' ? c.kr : c.en) + '</li>').join('');

  let detail = '';
  if (locked) {
    const u = v28User();
    detail = v28PaywallHtml('fengshui', 'fengshui', {
      head: v28T('풍수·택일 맞춤 전략 열기', 'Open the feng shui · date strategy'),
      desc: v28T('내 일지·용신으로 계산한 날짜별 점수·등급·근거, 앞으로 30일 개인 길일 Top 5, 집 풍수 맞춤 전략(거실·피할 인테리어·소재)이 열립니다.', 'Opens each date’s personal score, grade and reasons, the top five dates for the next 30 days and the tailored home feng shui plan.'),
      preview: [v28T('· 2027-01-06 (수) 손 없는 날 — 일지 丑 육합 +20, 손 없는 날 +15 …', '· 2027-01-06 (Wed) son-free — six-combine +20, son-free +15 …'),
        v28T('· 앞으로 30일 개인 길일 Top 5', '· Top 5 personal dates over the next 30 days'),
        v28T('· 거실 배치 · 피할 인테리어 · 추천 소재', '· Living room placement · what to avoid · materials')],
      btn: v28T('맞춤 전략 보기', 'Open the strategy')
    });
  }

  const upTxt = upcoming.slice(0, 4).map(x => v28T(x.m + '/' + x.d, mEn(x.m) + ' ' + x.d)).join(', ');
  v28SetShare('fs-date', 'FateLens 택일 · ' + v28F(purpose, 'name'),
    '📅 ' + v28T('FateLens 손 없는 날 — ', 'FateLens son-free days — ') + upTxt + v28T(' … (음력 9·10·19·20·29·30일)', ' … (lunar 9·10·19·20·29·30)'), 'fengshui');

  el.innerHTML = '<div class="fs-date-in">' +
    '<div class="fs-son"><h4 class="fs-sub-h">' + escapeHtml(v28T('다음 손 없는 날', 'Upcoming son-free days')) + ' <small>' + escapeHtml(v28T('음력 9·10·19·20·29·30일', 'lunar 9·10·19·20·29·30')) + '</small></h4>' +
      '<div class="fs-son-list">' + sonList + '</div></div>' +
    '<div class="fs-pickbox"><label for="fs-date-input" class="fs-pick-l">' + escapeHtml(v28T('날짜 골라 확인', 'Check a date')) + '</label>' +
      '<input type="date" id="fs-date-input" min="2024-01-01" max="2036-12-31" value="' + escapeHtml(FS.dateStr || '') + '" aria-label="' + escapeHtml(v28T('확인할 날짜', 'Date to check')) + '"></div>' +
    checkHtml +
    '<div class="fs-purpose-box"><h4 class="fs-sub-h">' + escapeHtml(v28T('‘' + v28F(purpose, 'name') + '’ 체크리스트 3줄', '‘' + v28F(purpose, 'name') + '’ checklist — 3 lines')) + '</h4>' +
      '<p class="fs-timing">' + escapeHtml(v28F(purpose, 'timing')) + '</p>' +
      '<ol class="fs-checklist">' + checklist + '</ol></div>' +
    detail +
    v28WisdomBlock('fengshui', 'fengshui_date', purpose.id === 'move' ? 'general' : purpose.id === 'opening' ? 'work' : 'wealth') +
    v28ShareBtn('fs-date') +
  '</div>';
}


