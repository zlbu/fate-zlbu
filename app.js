/* ============================================================
   FateLens v2.0 — strings (static UI + core data, KR/EN)
   ============================================================ */
const S = {
  'brand.sub': { ko: '만세력 · 서양 점성술 · MBTI · 타로 3장 통합 분석', en: 'Four Pillars · Western astrology · MBTI · 3-card Tarot' },
  'brand.han': { ko: '페이트 렌즈', en: 'FateLens' },
  'steps.aria': { ko: '진행 단계', en: 'Progress steps' },
  'steps.1': { ko: '1. 정보', en: '1. Info' },
  'steps.2': { ko: '2. 타로', en: '2. Tarot' },
  'steps.3': { ko: '3. 리포트', en: '3. Report' },

  's1.title': { ko: '기본 정보와 고민을 입력해 주세요', en: 'Enter your birth details and question' },
  's1.desc': { ko: '사주 원국·신강약·대운과 별자리 원소, MBTI 유형을 교차해 리포트를 만듭니다.', en: 'Your Four Pillars, strength balance and luck cycles are crossed with your zodiac element, MBTI type and tarot to build the report.' },
  's1.nameLabel': { ko: '이름 또는 닉네임 (선택)', en: 'Name or nickname (optional)' },
  's1.namePh': { ko: '예: 나그네', en: 'e.g. Wanderer' },
  's1.genderLabel': { ko: '성별 (대운 순행·역행 계산용)', en: 'Gender (sets the direction of your 10-year luck cycles)' },
  'gender.M': { ko: '남성', en: 'Male' },
  'gender.F': { ko: '여성', en: 'Female' },
  's1.birthLabel': { ko: '양력 생년월일 (년 · 월 · 일 바로 선택)', en: 'Solar birth date (pick year · month · day)' },
  's1.yearAria': { ko: '출생 연도', en: 'Birth year' },
  's1.monthAria': { ko: '출생 월', en: 'Birth month' },
  's1.dayAria': { ko: '출생 일', en: 'Birth day' },
  's1.timeLabel': { ko: '태어난 시간 (시진)', en: 'Birth hour (two-hour period)' },
  'time.unknown': { ko: '모름 (삼주로 계산)', en: 'Unknown (three pillars only)' },
  'time.0': { ko: '자시 (23:30~01:29)', en: 'Zi hour (23:30–01:29)' },
  'time.1': { ko: '축시 (01:30~03:29)', en: 'Chou hour (01:30–03:29)' },
  'time.2': { ko: '인시 (03:30~05:29)', en: 'Yin hour (03:30–05:29)' },
  'time.3': { ko: '묘시 (05:30~07:29)', en: 'Mao hour (05:30–07:29)' },
  'time.4': { ko: '진시 (07:30~09:29)', en: 'Chen hour (07:30–09:29)' },
  'time.5': { ko: '사시 (09:30~11:29)', en: 'Si hour (09:30–11:29)' },
  'time.6': { ko: '오시 (11:30~13:29)', en: 'Wu hour (11:30–13:29)' },
  'time.7': { ko: '미시 (13:30~15:29)', en: 'Wei hour (13:30–15:29)' },
  'time.8': { ko: '신시 (15:30~17:29)', en: 'Shen hour (15:30–17:29)' },
  'time.9': { ko: '유시 (17:30~19:29)', en: 'You hour (17:30–19:29)' },
  'time.10': { ko: '술시 (19:30~21:29)', en: 'Xu hour (19:30–21:29)' },
  'time.11': { ko: '해시 (21:30~23:29)', en: 'Hai hour (21:30–23:29)' },
  's1.detectedZodiac': { ko: '감지된 별자리:', en: 'Detected zodiac:' },
  's1.dayMaster': { ko: '일간:', en: 'Day master:' },
  's1.calc': { ko: '계산 중', en: 'calculating' },
  's1.tzHint': { ko: '한국 표준시(동경 135°) 대비 진태양시 보정 구간(−30분)으로 시진을 맞췄습니다.', en: 'Hour periods are aligned to Korea Standard Time (135°E) with a −30-minute true-solar-time correction window.' },
  's1.mbtiLabel': { ko: 'MBTI 선택', en: 'MBTI type' },
  'mbti.E': { ko: '외향', en: 'Extravert' },
  'mbti.I': { ko: '내향', en: 'Introvert' },
  'mbti.N': { ko: '직관', en: 'Intuition' },
  'mbti.S': { ko: '감각', en: 'Sensing' },
  'mbti.T': { ko: '사고', en: 'Thinking' },
  'mbti.F': { ko: '감정', en: 'Feeling' },
  'mbti.J': { ko: '판단', en: 'Judging' },
  'mbti.P': { ko: '인식', en: 'Perceiving' },
  's1.topicLabel': { ko: '핵심 분석 주제', en: 'Focus topic' },
  'topic.general': { ko: '종합', en: 'General' },
  'topic.wealth': { ko: '자산·소득', en: 'Wealth' },
  'topic.love': { ko: '인연·관계', en: 'Relationships' },
  'topic.work': { ko: '일·전환', en: 'Work & change' },

  'photo.label': { ko: '관상 · 손금 사진 (선택 · 촬영/앨범에서 올리기)', en: 'Face · palm photo (optional · camera or album)' },
  'photo.face': { ko: '👤 얼굴(관상) 사진', en: '👤 Face photo (physiognomy)' },
  'photo.palm': { ko: '✋ 손바닥(손금) 사진', en: '✋ Palm photo (palmistry)' },
  'photo.privacy': { ko: '사진을 올리면 AI가 관상·손금 특징을 자동 판독합니다. 판독을 위해 서버를 거쳐 구글 Gemini로 전송되며 판독 직후 저장하지 않아요. 로그인 후 아래 보관을 직접 선택한 경우에만 내 계정에 비공개로 보관합니다(1탭 삭제).', en: 'When you upload a photo, AI reads the face or palm traits automatically. It is sent via our server to Google Gemini for reading and is not stored afterwards. Only if you log in and opt in below is it kept privately on your account (delete in one tap).' },
  'photo.faceDone': { ko: '얼굴 사진 등록됨', en: 'Face photo added' },
  'photo.palmDone': { ko: '손금 사진 등록됨', en: 'Palm photo added' },
  'photo.faceTitle': { ko: '얼굴(관상) 사진 품질', en: 'Face photo quality' },
  'photo.palmTitle': { ko: '손바닥(손금) 사진 품질', en: 'Palm photo quality' },
  'photo.qBright': { ko: '밝기', en: 'Brightness' },
  'photo.qSharp': { ko: '선명도', en: 'Sharpness' },
  'photo.qSize': { ko: '해상도', en: 'Resolution' },
  'photo.qGood': { ko: '양호', en: 'Good' },
  'photo.qMid': { ko: '보통', en: 'Fair' },
  'photo.qBad': { ko: '재촬영 권장', en: 'Retake advised' },
  'photo.qBrightLow': { ko: '어두움', en: 'Too dark' },
  'photo.qBrightHigh': { ko: '너무 밝음', en: 'Overexposed' },
  'photo.guideFace': { ko: '정면 · 이마와 턱이 타원 안에 · 밝은 곳에서 · 무표정으로', en: 'Face forward · forehead and chin inside the oval · even light · neutral expression' },
  'photo.guidePalm': { ko: '손바닥을 카메라와 나란히 · 손가락을 펴고 · 손목까지 화면에', en: 'Palm parallel to camera · fingers extended · wrist to fingertips in frame' },
  'photo.autoNote': { ko: '사진은 AI가 자동으로 판독해 전통 상법 DB(관상 16·손금 16특징)에서 가장 잘 보이는 특징을 골라 요약합니다. 마음에 들지 않으면 다시 올려 새로 판독할 수 있어요.', en: 'AI automatically reads the photo and picks the most visible traits from the traditional DB (16 face · 16 palm features). Upload again to re-read.' },

  'feat.summary': { ko: '관상 · 손금 AI 자동 판독', en: 'Face & palm AI reading' },
  'feat.hint': { ko: '사진을 올리면 서버의 AI가 관상·손금 특징을 자동으로 판독해 바로 해설에 반영합니다. 특징을 따로 고를 필요 없이 사진만 올려 주세요.', en: 'Upload a photo and the server AI reads the face or palm traits automatically and applies them to the reading. No manual ticking needed — just upload the photo.' },
  'feat.faceHead': { ko: '관상 특징 (16)', en: 'Face features (16)' },
  'feat.palmHead': { ko: '손금 특징 (16)', en: 'Palm features (16)' },
  'feat.selected': { ko: '선택 {n}/6', en: '{n}/6 selected' },
  'feat.max': { ko: '최대 6개까지 선택할 수 있어요.', en: 'You can pick up to 6.' },
  'feat.disclaimer': { ko: '관상·손금 해석은 동아시아 고전 상법의 상징을 정리한 오락·자기성찰용 콘텐츠이며, 과학적 성격 판단·미래 예측·의학적 진단이 아닙니다.', en: 'Physiognomy and palmistry readings are entertainment and self-reflection content summarizing classical East Asian symbolism. They are not scientific personality judgements, predictions or medical diagnosis.' },

  's1.contextLabel': { ko: '최근 겪은 사건·고민 한 줄 (선택)', en: 'A recent event or worry in one line (optional)' },
  's1.contextPh': { ko: '예: 요즘 하던 일을 정리하고 새 방향으로 옮기려는데, 인연과 수익 흐름이 궁금해요.', en: 'e.g. I am wrapping up my current work and moving to a new direction; curious about income and relationships.' },
  's1.toTarot': { ko: '타로 3장 뽑으러 가기', en: 'Draw 3 tarot cards' },

  's2.title': { ko: '마음이 가는 카드 3장을 골라 주세요', en: 'Choose 3 cards that call to you' },
  's2.desc': { ko: '순서대로 ① 현재 흐름 · ② 장애와 전환 · ③ 향후 방향의 열쇠가 됩니다.', en: 'In order they become ① your present flow, ② the obstacle and turn, and ③ the key to your next direction.' },
  's2.shuffle': { ko: '다시 섞기', en: 'Shuffle again' },
  's2.back': { ko: '정보 수정', en: 'Edit info' },
  's2.toReport': { ko: '통합 리포트 보기', en: 'View full report' },
  's2.slot0': { ko: '① 현재 흐름', en: '① Present flow' },
  's2.slot1': { ko: '② 장애·전환', en: '② Obstacle · turn' },
  's2.slot2': { ko: '③ 향후 방향', en: '③ Next direction' },
  's2.pick': { ko: '카드를 선택하세요', en: 'Pick a card' },
  's2.rev': { ko: '역방향', en: 'Reversed' },
  's2.up': { ko: '정방향', en: 'Upright' },
  's2.deck': { ko: '메이저 아르카나 22장 중 {n}/3장 선택', en: '{n}/3 of 22 Major Arcana selected' },

  's3.cardAlt': { ko: '공유용 결과지 이미지 카드', en: 'Shareable result card image' },
  's3.share': { ko: '결과지 이미지 저장 · 공유하기', en: 'Save & share the result image' },
  's3.copy': { ko: '요약 텍스트 보기', en: 'View summary text' },
  's3.restart': { ko: '다시 뽑기', en: 'Start over' },
  'toast.copyHint': { ko: '길게 눌러 복사하세요', en: 'Long-press to copy' },
  'toast.langSwitched': { ko: '{lang} 모드로 전환했습니다.', en: 'Switched to {lang} mode.' },
  'toast.kakaoDemo': { ko: '카카오 간편로그인은 아직 연동 전입니다 (연동 예정).', en: 'Kakao sign-in is not connected yet (coming soon).' },

  /* ---------- PWA home screen install ---------- */
  'install.btn': { ko: '홈 화면에 설치', en: 'Install App' },
  'install.close': { ko: '설치 안내 닫기', en: 'Close install guide' },
  'install.title': { ko: '홈 화면에 설치', en: 'Install App' },
  'install.sub': { ko: 'FateLens를 앱처럼 홈 화면에서 바로 열 수 있습니다.', en: 'Open FateLens straight from your home screen like an app.' },
  'install.step1': { ko: '공유 버튼(↑)을 누르세요', en: 'Tap Share (↑)' },
  'install.step2': { ko: '‘홈 화면에 추가’를 선택하세요', en: 'Choose “Add to Home Screen”' },
  'install.hint': { ko: '브라우저 메뉴(⋮)의 ‘홈 화면에 추가’ 또는 ‘앱 설치’로도 추가할 수 있습니다.', en: 'You can also use the browser menu (⋮) → “Add to Home Screen” or “Install app”.' },
  'install.ok': { ko: '확인', en: 'Got it' },
  'install.done': { ko: '홈 화면에 추가되었습니다.', en: 'Added to your home screen.' },

  /* ---------- About · comparison · FAQ (static crawlable entity block, KR/EN) ---------- */
  'geo.aboutTitle': { ko: 'FateLens란?', en: 'What is FateLens?' },
  'geo.aboutLead': { ko: 'FateLens(페이트 렌즈)는 양력 생년월일시로 사주 원국·대운·세운을 계산하고 별자리, MBTI, 타로 3장, 한글 성명학, 관상·손금 AI 자동 판독를 한 장으로 교차하는 무료 통합 리포트 웹앱입니다. 홈 탭은 사주 / 궁합 / 타로 · 점괘카드 세 가지이며, 궁합 탭에서는 두 사람의 오행·일지·별자리 케미를, 타로 · 점괘카드 탭에서는 생년월일 없이 오늘의 1장과 3장 스프레드를 바로 뽑고, 재물 영역에는 부동산 · 경매 · 공매 궁합이 들어 있습니다. 무료 리포트는 총평·일간·월간·연간 4개 탭으로 구성되고, 유료 상세 총평은 단건 1,900원(EN $1.99)입니다. 얼굴·손금 사진은 AI 판독 후 저장하지 않으며, 로그인 후 직접 선택한 경우에만 계정에 비공개 보관합니다.', en: 'FateLens is a free web app that turns your solar birth date and hour into a single integrated report: Four Pillars (saju) chart, 10-year luck cycles and annual pillars, crossed with your zodiac sign, MBTI type, a 3-card tarot spread, Korean name sound elements and a face & palm AI reading. The home tabs are Saju / Compatibility / Tarot · Cards: Compatibility reads two people through elements, day branches and zodiac chemistry; Tarot · Cards draws today’s one-card oracle and a 3-card spread with no birth date; and the wealth section includes a Property · Auction · Public-sale fit. The free report is split into four tabs (Overview · Daily · Monthly · Yearly); the paid in-depth synthesis costs $1.99 (KR 1,900 won) once. Photos are not kept after AI reading and are stored privately on your account only if you opt in after logging in.' },
  'geo.featTitle': { ko: '주요 기능', en: 'Key features' },
  'geo.feat1': { ko: '사주 원국·신강약·용신·합충형, 10년 대운 타임라인, 2026~2030 5개년 세운과 월간·연간 운세', en: 'Four Pillars chart, strength, yong element and relations, a 10-year luck-cycle timeline, the 2026–2030 five-year flow and monthly/annual fortune' },
  'geo.feat2': { ko: '별자리 12궁 × 사주 × MBTI 16유형 교차 해석과 AI 시대 레버리지·대체 노출 점수', en: 'Zodiac 12 signs × saju × 16 MBTI types, plus AI-era leverage and routine-replacement exposure scores' },
  'geo.feat3': { ko: '메이저 아르카나 22장에서 순서대로 뽑는 타로 3장(현재 흐름·장애와 전환·향후 방향, 정·역방향)', en: 'A 3-card tarot spread drawn from the 22 Major Arcana (present flow · obstacle and turn · next direction, upright or reversed)' },
  'geo.feat4': { ko: '한글 이름 성명학(발음오행)과 관상 16·손금 16특징 AI 자동 판독', en: 'Korean name sound-element reading and an AI reading from 16 face + 16 palm features' },
  'geo.feat5': { ko: '성경·사서(논어·맹자·대학·중용) 한 문장, 실행 체크리스트, 1080×1350 결과지 PNG 저장', en: 'A line from the Bible and the classics (Analects · Mencius · Great Learning · Mean), an action checklist and a 1080×1350 PNG result card' },
  'geo.feat6': { ko: '궁합 탭 — 두 사람의 이름·생년월일·성별·관계 유형(연인·부부·동업·가족)으로 사주 오행 상생상극, 일지 합충, 별자리 원소 케미와 핵심 3줄(재물·관계·주의점)', en: 'Compatibility tab — two names, birth dates, genders and relationship type (dating · married · business partners · family) read through five-element flow, day-branch relations and zodiac elements, with three key lines (money · relationship · caution)' },
  'geo.feat7': { ko: '타로 · 점괘카드 탭 — 생년월일 없이 바로 뽑는 오늘의 1장 점괘카드(원카드)와 과거·현재·미래 3장 스프레드', en: 'Tarot · Cards tab — today’s one-card oracle and a past · present · future three-card spread, drawn immediately without a birth date' },
  'geo.feat8': { ko: '재물 영역의 부동산 · 경매 · 공매 궁합 — 일반매매·경매·공매·분양·재개발·임대수익 유형별 적합도와 입찰·계약·매도 유리 시기, 피할 함정', en: 'Property · auction · public-sale fit in the wealth section — suitability scores for regular sale, auction/public sale, presale/redevelopment and rental income, favourable timing for bids, contracts and sales, and pitfalls' },
  'geo.feat9': { ko: '상단 홈 화면에 설치·공유 버튼과 사주 / 궁합 / 타로 · 점괘카드 홈 탭', en: 'Home-screen install and share buttons on top, plus Saju / Compatibility / Tarot · Cards home tabs' },
  'geo.cmpTitle': { ko: '비교 — 무료 리포트와 유료 상세 총평의 차이', en: 'Comparison — free report vs paid in-depth synthesis' },
  'geo.t1h0': { ko: '구분', en: 'Item' },
  'geo.t1h1': { ko: '무료 통합 리포트', en: 'Free integrated report' },
  'geo.t1h2': { ko: '유료 상세 총평', en: 'Paid in-depth synthesis' },
  'geo.t1r1c0': { ko: '가격', en: 'Price' },
  'geo.t1r1c1': { ko: '0원', en: 'Free' },
  'geo.t1r1c2': { ko: '단건 1,900원 · EN 약 $1.99', en: 'One-off ₩1,900 (about $1.99)' },
  'geo.t1r2c0': { ko: '범위', en: 'Scope' },
  'geo.t1r2c1': { ko: '총평·일간·월간·연간 4개 탭 기본 풀이', en: 'Four tabs — Overview · Daily · Monthly · Yearly — basic readings' },
  'geo.t1r2c2': { ko: '약 3,000자 정밀 총평 + 7축 교차 모듈 5개 + 2026~2030 월별 행동 로드맵', en: 'About 3,000 characters of synthesis + 5 seven-lens crossed modules + a 2026–2030 monthly action roadmap' },
  'geo.cmp2Title': { ko: '선택 기준 — 단건 vs 월 구독 vs 연 구독', en: 'How to choose — one-off vs monthly vs yearly' },
  'geo.t2h1': { ko: '단건', en: 'One-off' },
  'geo.t2h2': { ko: '월 구독', en: 'Monthly' },
  'geo.t2h3': { ko: '연 구독', en: 'Yearly' },
  'geo.t2r1c0': { ko: '가격', en: 'Price' },
  'geo.t2r1c1': { ko: '1,900원 (EN 약 $1.99)', en: '₩1,900 (about $1.99)' },
  'geo.t2r1c2': { ko: '월 1,900원 (EN 약 $1.99)', en: '₩1,900 / month (about $1.99)' },
  'geo.t2r1c3': { ko: '연 14,900원 · 약 35% 할인 (EN 약 $14.99)', en: '₩14,900 / year · about 35% off (about $14.99)' },
  'geo.t2r2c0': { ko: '선택 기준', en: 'Best for' },
  'geo.t2r2c1': { ko: '한 번의 리포트를 깊게 볼 때', en: 'Reading one report in depth' },
  'geo.t2r2c2': { ko: '매일 오늘의 상세 운세·월간/연간 업데이트·타로 무제한·고민별 재분석', en: 'Daily detailed fortune, monthly/yearly updates, unlimited tarot, re-analysis by question' },
  'geo.t2r2c3': { ko: '1년 내내 정기적으로 볼 때', en: 'Regular reading through the year' },
  'geo.faqTitle': { ko: '자주 묻는 질문 (FAQ)', en: 'Frequently asked questions (FAQ)' },
  'faq.q1': { ko: 'FateLens(페이트 렌즈)는 어떤 서비스인가요?', en: 'What is FateLens?' },
  'faq.a1': { ko: 'FateLens는 양력 생년월일시와 MBTI, 타로 3장, 관상·손금 특징을 교차해 사주·별자리·MBTI·타로·성명학·관상·손금을 하나의 통합 리포트로 정리하는 무료 웹 리포트입니다. 해외 홍보용 별칭은 K-FateLens입니다.', en: 'FateLens is a free web report that crosses your solar birth date and hour, MBTI, a 3-card tarot spread and face & palm features into one integrated report covering saju (Four Pillars), zodiac, MBTI, tarot, Korean name sound elements, physiognomy and palmistry. K-FateLens is an overseas promotional alias.' },
  'faq.q2': { ko: '무료인가요? 유료 리포트와 구독 가격은 얼마인가요?', en: 'Is it free? How much do the paid report and subscription cost?' },
  'faq.a2': { ko: '기본 통합 리포트는 총평·일간·월간·연간 4개 탭으로 무료이며, 성경·사서삼경 조언은 맛보기 1줄만 무료로 열립니다. 유료 상세 총평(Grand Synthesis, 약 3,000자)은 단건 1,900원, 구독은 월 1,900원·연 14,900원(약 35% 할인)입니다. 결제는 페이앱 원화 결제(국내 카드)로 진행되며, 결제 완료 즉시 이 화면에서 유료 구간 전체가 열립니다.', en: 'The basic integrated report is free across four tabs (Overview · Daily · Monthly · Yearly); Bible and classics advice shows only a one-line preview in the free view. The paid in-depth synthesis (Grand Synthesis, about 3,000 characters) is ₩1,900 (about $1.99) once; subscriptions are ₩1,900 per month and ₩14,900 per year (about 35% off). Payment is via PayApp (Korean domestic cards, charged in KRW); the full paid section unlocks on this screen as soon as payment is confirmed. International USD payment (PayPal) with automatic unlock is coming soon.' },
  'faq.q3': { ko: '어떤 정보를 입력하나요?', en: 'What information do I enter?' },
  'faq.a3': { ko: '양력 생년월일(1940~2026년), 태어난 시진(12시진 또는 모름), 성별(대운 순행·역행 계산용), MBTI 16유형, 핵심 주제(종합·자산·소득·인연·관계·일·전환)를 입력합니다. 선택 사항으로 이름(한글 성명학 발음오행), 고민 한 줄, 얼굴·손금 사진이 있습니다.', en: 'Your solar birth date (years 1940–2026), birth hour period (12 traditional periods or unknown), gender (sets the direction of 10-year luck cycles), one of 16 MBTI types and a focus topic (general, wealth, relationships, work). Optional: a Korean name for sound-element reading, a one-line worry, and face or palm photos.' },
  'faq.q4': { ko: '얼굴·손금 사진은 서버에 저장되나요?', en: 'Are face and palm photos stored on a server?' },
  'faq.a4': { ko: '사진을 올리면 서버를 거쳐 구글 Gemini로 AI 자동 판독되며 판독 직후 저장하지 않습니다. 기본은 브라우저 메모리에서만 쓰이고 리포트 생성 직후 삭제되며, 로그인한 사용자가 [선택] 내 계정에 사진 보관을 직접 동의한 경우에만 내 계정(비공개 저장소)에 압축 보관됩니다. ‘내 사진 바로 삭제’ 1탭으로 언제든 지울 수 있습니다.', en: 'An uploaded photo goes via our server to Google Gemini for AI reading and is not stored afterwards. By default it is used in browser memory only and cleared right after the report; only if a logged-in user opts in to keep photos on their account is it kept compressed in a private account store. One tap on “Delete my photos now” removes it anytime.' },
  'faq.q5': { ko: '리포트에는 무엇이 들어 있나요?', en: 'What does the report include?' },
  'faq.a5': { ko: '총평·일간·월간·연간 4개 탭에 총 17개 섹션이 들어 있습니다. 총평은 재물→관계→특이사항 요약과 사주 원국·신강약·합충형, 별자리×사주×MBTI, 10년 대운, 과거 주요 사건, 타로 3장, 관상·손금 AI 자동 판독, 성명학(이름 입력 시), AI 시대 포지션, 예언 아카이브, 성경·사서삼경 조언, 체크리스트, 유료 상세 총평까지 다루고, 일간은 오늘의 운세와 시간대별 포인트, 월간은 12개월 흐름, 연간은 2026~2030 5개년 세운과 연도별 전략을 담습니다.', en: 'Seventeen sections across four tabs. Overview opens with Wealth → Relationships → Key Notes, then the Four Pillars chart, zodiac × saju × MBTI, the 10-year luck-cycle timeline, past turning points, area deep-dives, your 3-card tarot spread, a face & palm AI reading, name sound elements (if a name is entered), AI-era position, a prophecy archive, Bible & classics advice, an action checklist and the paid in-depth synthesis. Daily covers today’s fortune with hour-by-hour points, Monthly the 12-month flow, and Yearly the 2026–2030 five-year flow with year-by-year strategy.' },
  'faq.q6': { ko: '타로 카드는 어떻게 뽑나요?', en: 'How do I draw the tarot cards?' },
  'faq.a6': { ko: '메이저 아르카나 22장 중 마음이 가는 카드 3장을 순서대로 고릅니다. 각 카드는 ① 현재 흐름, ② 장애·전환, ③ 향후 방향을 맡으며 정방향·역방향으로 해석합니다.', en: 'Pick 3 cards in order from the 22 Major Arcana. They stand for ① present flow, ② obstacle and turn, and ③ next direction, and are read upright or reversed.' },
  'faq.q7': { ko: '무료 리포트와 유료 상세 총평의 차이는 무엇인가요?', en: 'What is the difference between the free report and the paid synthesis?' },
  'faq.a7': { ko: '무료 리포트는 4개 탭의 기본 풀이를 보여 주고, 성경·사서삼경 조언은 맛보기 1줄만 무료로 엽니다. 유료 상세 총평은 사주·별자리·MBTI·이름·타로 3장·관상·손금 7개 축을 교차한 5개 모듈(재물·기회, 인연·귀인, 2027~2029 전환·리스크, AI 시대 레버리지 처방, 성경·사서삼경 결론)과 약 3,000자 정밀 총평, 성경 구절 전문 + 사서삼경 조언 전체, 2026~2030 월별 행동 로드맵을 추가로 엽니다.', en: 'The free report shows the basic readings across four tabs, with Bible and classics advice limited to a one-line preview. The paid synthesis adds five modules crossing seven lenses (saju, zodiac, MBTI, name, 3 tarot cards, face, palm) — wealth & opportunity, ties & benefactors, 2027–2029 turning & risk, AI-era leverage prescription, and a conclusion from the Bible and classics — plus about 3,000 characters of synthesis, the full Bible verse with Four Books and Five Classics advice, and a 2026–2030 monthly action roadmap.' },
  'faq.q8': { ko: '단건 결제와 구독 중 무엇을 선택해야 하나요?', en: 'Should I choose the one-off purchase or a subscription?' },
  'faq.a8': { ko: '한 번의 리포트를 깊게 볼 때는 단건 1,900원, 매일 오늘의 상세 운세와 월간·연간 업데이트, 타로 무제한, 고민별 재분석이 필요하면 월 구독 1,900원이 맞습니다. 1년 내내 정기적으로 본다면 연 구독 14,900원(월 1,900원 대비 약 35% 할인)이 유리합니다.', en: 'Choose the ₩1,900 one-off report (about $1.99) to read a single report in depth; choose the ₩1,900 monthly subscription for the daily detailed fortune, monthly and yearly updates, unlimited tarot and re-analysis by question. For regular use through the year, the ₩14,900 yearly plan (about $14.99, about 35% off the monthly price) costs less.' },
  'faq.q9': { ko: '결과를 이미지로 저장할 수 있나요?', en: 'Can I save the result as an image?' },
  'faq.a9': { ko: '네. 1080×1350 크기의 결과지 PNG 이미지로 저장·공유할 수 있으며 한국어와 영어 모드를 모두 지원합니다.', en: 'Yes. You can save and share the result as a 1080×1350 PNG card, in both Korean and English modes.' },
  'faq.q10': { ko: '사주·타로 해석은 과학적인가요?', en: 'Are the saju and tarot readings scientific?' },
  'faq.a10': { ko: 'FateLens의 사주·별자리·MBTI·타로·관상·손금 해석은 동아시아 고전 상법과 서양 점성술의 상징을 정리한 오락·자기성찰용 콘텐츠이며, 과학적 성격 판단·미래 예측·의학적 진단이 아닙니다. 월주 절기는 근사 기준입니다.', en: 'FateLens readings are entertainment and self-reflection content summarizing classical East Asian physiognomy and Western astrology symbolism. They are not scientific personality judgements, predictions or medical diagnosis, and month pillars use approximate solar-term dates.' },

  /* ---------- Report tabs · Owner preview ---------- */
  'tabs.aria': { ko: '리포트 탭', en: 'Report tabs' },
  'tab.overview': { ko: '총평', en: 'Overview' },
  'tab.daily': { ko: '일간', en: 'Daily' },
  'tab.monthly': { ko: '월간', en: 'Monthly' },
  'tab.yearly': { ko: '연간', en: 'Yearly' },
  'owner.badge': { ko: '오너 모드 · 유료 전체 공개', en: 'Owner mode · All paid content unlocked' },
  'owner.exit': { ko: '해제', en: 'Lock' },
  'owner.open': { ko: '오너 미리보기', en: 'Owner Preview' },
  'owner.ph': { ko: '오너 코드 입력', en: 'Enter owner code' },
  'owner.aria': { ko: '오너 코드', en: 'Owner code' },
  'owner.confirm': { ko: '확인', en: 'OK' },
  'owner.wrong': { ko: '코드가 일치하지 않습니다.', en: 'Code does not match.' },
  'owner.unlocked': { ko: '오너 미리보기가 열렸습니다 · 유료 전체 공개', en: 'Owner preview unlocked · all paid content visible' },
  'owner.locked': { ko: '오너 모드를 해제했습니다.', en: 'Owner mode locked.' },

  /* ---------- v2.5: 오너 전용 방문자 통계 (오너 모드에서만 보임) ---------- */
  'owner.topBadge': { ko: '오너 모드', en: 'Owner mode' },
  'stats.btn': { ko: '방문자 통계', en: 'Visitor stats' },
  'stats.title': { ko: '방문자 통계', en: 'Visitor stats' },
  'stats.sub': { ko: '개인정보 없이 숫자만 집계합니다 · 오너 접속은 제외', en: 'Numbers only, no personal data · owner visits excluded' },
  'stats.close': { ko: '닫기', en: 'Close' },
  'stats.refresh': { ko: '새로고침', en: 'Refresh' },
  'stats.loading': { ko: '불러오는 중…', en: 'Loading…' },
  'stats.error': { ko: '통계를 불러오지 못했습니다. 잠시 뒤 새로고침 해 주세요.', en: 'Could not load the stats. Please try Refresh again in a moment.' },
  'stats.needAuth': { ko: '오너 인증이 필요합니다. 오너 링크(?owner=…)로 다시 한 번 열어 주세요.', en: 'Owner sign-in required. Open the owner link (?owner=…) once more.' },
  'stats.today': { ko: '오늘 방문', en: 'Today' },
  'stats.total': { ko: '누적 방문', en: 'Total' },
  'stats.week': { ko: '최근 7일 일별 방문', en: 'Last 7 days' },
  'stats.modes': { ko: '모드별 진입', en: 'Entries by mode' },
  'stats.mode.saju': { ko: '사주', en: 'Saju' },
  'stats.mode.compat': { ko: '궁합', en: 'Compatibility' },
  'stats.mode.tarot': { ko: '타로', en: 'Tarot' },
  'stats.clicks': { ko: '전환 클릭', en: 'Conversion clicks' },
  'stats.payClick': { ko: '결제 클릭', en: 'Pay clicks' },
  'stats.shareClick': { ko: '공유 클릭', en: 'Share clicks' },
  'stats.installClick': { ko: '설치 클릭', en: 'Install clicks' },
  'stats.updated': { ko: '업데이트', en: 'Updated' },
  'gloss.close': { ko: '닫기', en: 'Close' },
  'gloss.ok': { ko: '확인', en: 'OK' },
  'paycheck.ok': { ko: '확인', en: 'OK' },
  'gloss.addBtn': { ko: '관상·손금 추가하기', en: 'Add face & palm' },
  'gloss.noneMsg': { ko: '관상·손금 데이터가 아직 없습니다. 사진을 올리면 AI가 특징을 자동으로 판독해 교차 해석이 정교해집니다.', en: 'No face or palm data yet. Upload a photo and AI reads the traits automatically to sharpen the cross-reading.' },
  'gloss.photoMsg': { ko: '사진은 올라와 있지만 AI가 뚜렷한 특징을 찾지 못했습니다. 밝은 정면 사진으로 다시 올리면 자동으로 해석에 반영됩니다.', en: 'A photo was uploaded, but the AI could not find clear traits. Upload a bright, straight-on photo again and it is applied automatically.' },

  /* ---------- v2.6: 즐부허브 자동 로그인 연동 (연동된 사람만 보임) ---------- */
  'hub.linked': { ko: '즐부허브 연동', en: 'ZLBU Hub linked' },
  'hub.logout': { ko: '로그아웃', en: 'Log out' },
  'hub.logoutToast': { ko: '로그아웃했습니다. 즐부허브 로그인은 그대로입니다.', en: 'Logged out of FateLens. Your ZLBU Hub sign-in is unchanged.' },
  'hub.linkedToast': { ko: '즐부허브와 연동되었습니다.', en: 'Linked to ZLBU Hub.' },

  /* ---------- v2.7: 직접 로그인 (카카오·네이버·구글) 간편 로그인 시트 ---------- */
  'login.btn': { ko: '로그인', en: 'Log in' },
  'login.title': { ko: '간편 로그인', en: 'Quick sign-in' },
  'login.sub': { ko: '즐부허브 계정으로 바로 시작하세요.', en: 'Continue with your ZLBU Hub account.' },
  'login.close': { ko: '닫기', en: 'Close' },
  'login.kakao': { ko: '카카오로 시작하기', en: 'Continue with Kakao' },
  'login.naver': { ko: '네이버 로그인 (검수 중 · 곧 오픈)', en: 'Naver (Under review · Coming soon)' },
  'login.naverSoon': { ko: '네이버 로그인은 검수 중이에요. 곧 오픈하면 알려 드릴게요. 카카오·Google로 먼저 시작해 주세요.', en: 'Naver sign-in is under review and opening soon. Meanwhile, start with Kakao or Google.' },
  'login.google': { ko: 'Google로 시작하기', en: 'Continue with Google' },
  'login.note': { ko: '즐부허브(zlbu.kr)와 같은 계정으로 연동됩니다. 생년월일·사진은 자동 저장하지 않습니다.', en: 'Signs in with the same account as ZLBU Hub (zlbu.kr). Birth dates and photos are not saved automatically.' },
  'login.error': { ko: '로그인에 실패했습니다. 다시 시도해 주세요.', en: 'Sign-in failed. Please try again.' },
  'login.errOff': { ko: '이 로그인은 아직 준비 중입니다. 다른 방법으로 시도해 주세요.', en: 'This sign-in method is not ready yet. Please try another one.' },
  'login.errNaver': { ko: '네이버 로그인은 아직 준비 중입니다. 카카오 또는 Google로 시작해 주세요.', en: 'Naver sign-in is not ready yet. Please use Kakao or Google.' },
  'login.moving': { ko: '로그인 화면으로 이동 중…', en: 'Taking you to sign in…' },

  /* ---------- v2.4: home tabs · hero shortcuts · share · install guides ---------- */
  'home.tabsAria': { ko: '홈 기능 탭', en: 'Home feature tabs' },
  'home.tab.saju': { ko: '사주', en: 'Saju' },
  'home.tab.compat': { ko: '궁합', en: 'Compatibility' },
  'home.tab.tarot': { ko: '타로 · 점괘카드', en: 'Tarot · Cards' },
  'hero.kicker': { ko: '사주 · 별자리 · MBTI · 타로 · 궁합 · 관상·손금', en: 'Saju · Zodiac · MBTI · Tarot · Compatibility · Face & Palm' },
  'hero.title': { ko: '오늘의 나를 한 장으로', en: 'Your chart in one page' },
  'hero.lead': { ko: '사주 통합 리포트, 두 사람의 궁합, 생년월일 없이 바로 뽑는 타로까지 — 원하는 곳에서 바로 시작하세요.', en: 'An integrated saju report, compatibility for two, and tarot you can draw right away without a birth date — start wherever you like.' },
  'hero.shortSaju': { ko: '사주 통합 리포트', en: 'Saju report' },
  'hero.shortSajuSub': { ko: '생년월일 · MBTI · 관상·손금 4탭', en: 'Birth data · MBTI · face & palm · 4 tabs' },
  'hero.shortCompat': { ko: '궁합', en: 'Compatibility' },
  'hero.shortCompatSub': { ko: '두 사람 오행 · 일지 · 별자리 케미', en: 'Two-person elements · day branches · zodiac' },
  'hero.shortTarot': { ko: '타로 · 점괘카드', en: 'Tarot · Cards' },
  'hero.shortTarotSub': { ko: '오늘의 1장 · 3장 스프레드', en: 'One card today · 3-card spread' },
  'share.btn': { ko: '공유', en: 'Share' },
  'share.aria': { ko: 'FateLens 링크 공유', en: 'Share the FateLens link' },
  'share.copied': { ko: '주소가 복사되었습니다 — 붙여넣기로 공유하세요', en: 'Link copied — paste it to share' },
  'share.fail': { ko: '주소 복사가 막혔습니다. 주소창의 주소를 복사해 공유해 주세요.', en: 'Copying the link was blocked. Copy the address bar URL to share.' },
  'share.text': { ko: 'FateLens — 사주·별자리·MBTI·타로·궁합 통합 리포트', en: 'FateLens — Saju · Zodiac · MBTI · Tarot · Compatibility report' },
  'install.android.title': { ko: 'Android Chrome에서 홈 화면에 설치', en: 'Install from Android Chrome' },
  'install.android.sub': { ko: 'Chrome 오른쪽 위 메뉴에서 홈 화면에 추가하면 앱처럼 열립니다.', en: 'Use the Chrome menu to add it to your home screen and it opens like an app.' },
  'install.android.step1': { ko: 'Chrome 오른쪽 위 메뉴(⋮)를 누르세요', en: 'Tap the Chrome menu (⋮) at the top right' },
  'install.android.step2': { ko: '‘홈 화면에 추가’ 또는 ‘앱 설치’를 선택하세요', en: 'Choose “Add to Home screen” or “Install app”' },
  'install.android.hint': { ko: '‘홈 화면에 추가’가 보이지 않으면 ‘데스크톱 사이트’를 끄고 다시 열어 보세요.', en: 'If “Add to Home screen” is missing, turn off “Desktop site” and try again.' },
  'install.ios.title': { ko: 'iPhone · iPad Safari에서 홈 화면에 설치', en: 'Install from iPhone · iPad Safari' },
  'install.ios.sub': { ko: 'Safari 공유 버튼에서 홈 화면에 추가하면 앱처럼 열립니다.', en: 'Use the Safari Share button to add it to your home screen and it opens like an app.' },
  'install.ios.step1': { ko: '공유 버튼(↑)을 누르세요', en: 'Tap the Share button (↑)' },
  'install.ios.step2': { ko: '‘홈 화면에 추가’를 선택하세요', en: 'Choose “Add to Home Screen”' },
  'install.ios.hint': { ko: 'Safari가 아닌 브라우저라면 메뉴의 ‘홈 화면에 추가’를 찾거나 Safari에서 다시 시도해 주세요.', en: 'If you are not in Safari, look for “Add to Home Screen” in the menu or try again in Safari.' },
  'install.desktop.title': { ko: '데스크톱 브라우저에서 설치', en: 'Install from your desktop browser' },
  'install.desktop.sub': { ko: '주소창의 설치 아이콘이나 브라우저 메뉴에서 앱으로 설치할 수 있습니다.', en: 'Use the install icon in the address bar or the browser menu to install the app.' },
  'install.desktop.step1': { ko: '주소창 오른쪽 설치 아이콘(모니터·⊕)을 누르세요', en: 'Click the install icon at the right of the address bar' },
  'install.desktop.step2': { ko: '‘설치’를 선택하면 앱 목록과 바탕화면에서 열 수 있습니다', en: 'Choose “Install” to open it from your apps or desktop' },
  'install.desktop.hint': { ko: '설치 아이콘이 없으면 브라우저 메뉴(⋮) → ‘앱 설치’ 또는 ‘이 사이트를 앱으로 설치’를 선택하세요.', en: 'No install icon? Open the browser menu (⋮) → “Install app” or “Install this site as an app”.' },

  /* ---------- v2.4: 궁합 (compatibility) ---------- */
  'compat.title': { ko: '궁합 — 두 사람의 사주 · 별자리 케미', en: 'Compatibility — two-person saju & zodiac chemistry' },
  'compat.desc': { ko: '이름·생년월일·성별·관계 유형만 정하면 사주 오행 상생상극, 일지 합충, 별자리 원소로 궁합을 계산합니다.', en: 'Set names, birth dates, gender and relationship type; compatibility is computed from five-element flow, day-branch relations and zodiac elements.' },
  'compat.me': { ko: '본인', en: 'You' },
  'compat.you': { ko: '상대방', en: 'Partner' },
  'compat.nameLabel': { ko: '이름 (선택)', en: 'Name (optional)' },
  'compat.namePh': { ko: '예: 나그네', en: 'e.g. Wanderer' },
  'compat.birthLabel': { ko: '양력 생년월일', en: 'Solar birth date' },
  'compat.genderLabel': { ko: '성별', en: 'Gender' },
  'compat.relLabel': { ko: '관계 유형', en: 'Relationship type' },
  'compat.rel.lover': { ko: '연인', en: 'Dating' },
  'compat.rel.spouse': { ko: '부부', en: 'Married' },
  'compat.rel.partner': { ko: '동업', en: 'Business partners' },
  'compat.rel.family': { ko: '가족', en: 'Family' },
  'compat.submit': { ko: '궁합 보기', en: 'View compatibility' },
  'compat.err.date': { ko: '두 사람의 생년월일을 모두 선택해 주세요.', en: 'Please pick both birth dates.' },
  'compat.scoreLabel': { ko: '종합 궁합 점수', en: 'Overall compatibility' },
  'compat.axis.element': { ko: '사주 오행 상생상극', en: 'Five-element flow' },
  'compat.axis.branch': { ko: '일지 합·충', en: 'Day-branch relation' },
  'compat.axis.zodiac': { ko: '별자리 원소', en: 'Zodiac elements' },
  'compat.axis.type': { ko: '관계 유형 케미', en: 'Relation-type fit' },
  'compat.key.wealth': { ko: '재물', en: 'Money' },
  'compat.key.relation': { ko: '관계', en: 'Relationship' },
  'compat.key.caution': { ko: '주의점', en: 'Caution' },
  'compat.summaryTitle': { ko: '두 사람 핵심 3줄', en: 'Three key lines for the pair' },
  'compat.paidTitle': { ko: '상세 궁합 해석', en: 'Detailed compatibility reading' },
  'compat.paidSub': { ko: '유료 · 오너에서 전체 공개', en: 'Full view for paid · owner' },
  'compat.paywallHead': { ko: '상세 궁합 해석 · 관계 유형별 조언 · 2026~2030 연도별 타이밍', en: 'Detailed reading · type-specific advice · 2026–2030 year-by-year timing' },
  'compat.paywallDesc': { ko: '오행 상생상극 풀이, 일지 합충 해설, 별자리 원소 케미, 관계 유형 맞춤 조언, 연도별 실전 타이밍이 열립니다.', en: 'Opens the element-flow reading, day-branch analysis, zodiac chemistry, relation-type advice and year-by-year timing.' },
  'compat.unlockBtn': { ko: '유료 상세 궁합 해석 보기', en: 'Open the detailed reading' },
  'compat.unlockPrice': { ko: '단건 1,900원 · 결제 즉시 이 화면에서 열림', en: '₩1,900 once · opens right here after payment' },
  'compat.consent': { ko: '[필수] 개인정보 수집·이용 동의 (생년월일은 브라우저에서만 계산)', en: '[Required] Consent to collect and use personal data (birth dates are computed only in your browser)' },
  'compat.consentMsg': { ko: '결제 전에 개인정보 수집·이용 동의(필수)에 체크해 주세요.', en: 'Please tick the required privacy consent before paying.' },
  'compat.ownerTag': { ko: '오너 공개', en: 'Owner view' },
  'compat.paidTag2': { ko: '유료 열람', en: 'Paid view' },
  'compat.freeNote': { ko: '무료 요약입니다. 상세 궁합 해석과 연도별 타이밍은 유료 또는 오너에서 열립니다.', en: 'This is the free summary. The detailed reading and year-by-year timing open with payment or owner access.' },
  'compat.disclaimer': { ko: '궁합 해석은 전통 사주·별자리 상징을 정리한 오락·자기성찰용 콘텐츠이며, 과학적 성격 판단이나 관계의 운명을 단정하지 않습니다. 생년월일은 브라우저 안에서만 계산되고 서버로 전송·저장되지 않습니다.', en: 'Compatibility readings are entertainment and self-reflection content summarising traditional saju and astrology symbolism; they are not scientific judgements or fixed predictions about a relationship. Birth dates are computed inside your browser and are never sent to or stored on a server.' },
  'compat.detail.element': { ko: '오행 상생상극 상세', en: 'Five-element flow in detail' },
  'compat.detail.branch': { ko: '일지 합충 상세', en: 'Day-branch relations in detail' },
  'compat.detail.zodiac': { ko: '별자리 원소 케미', en: 'Zodiac element chemistry' },
  'compat.detail.type': { ko: '관계 유형 맞춤 조언', en: 'Advice for this relationship type' },
  'compat.detail.money': { ko: '재물 · 역할 분담', en: 'Money & roles' },
  'compat.detail.talk': { ko: '소통 · 갈등 패턴', en: 'Communication & conflict pattern' },
  'compat.detail.years': { ko: '2026~2030 연도별 실전 타이밍', en: '2026–2030 year-by-year timing' },
  'compat.years.note': { ko: '두 사람의 세운(2026~2030)을 합산한 참고용 타이밍입니다. 중요한 계약·결정은 현실 조건을 함께 확인하세요.', en: 'Reference timing from both annual pillars combined (2026–2030); check real-world terms for any major contract or decision.' },

  /* ---------- v2.4: 타로 · 점괘카드 독립 탭 ---------- */
  'tarot.title': { ko: '타로 · 점괘카드', en: 'Tarot · Cards' },
  'tarot.desc': { ko: '생년월일 입력 없이 바로! 오늘의 1장 점괘카드(원카드)와 과거·현재·미래 3장 타로 스프레드를 뽑아 즉시 해석을 봅니다.', en: 'No birth date needed — draw today’s one-card oracle or a 3-card past · present · future spread and read the meaning at once.' },
  'tarot.sub.one': { ko: '오늘의 1장 점괘카드', en: 'Today’s one-card oracle' },
  'tarot.sub.three': { ko: '3장 스프레드 (과거·현재·미래)', en: '3-card spread (past · present · future)' },
  'tarot.subAria': { ko: '타로 모드 선택', en: 'Tarot mode' },
  'tarot.datePrefix': { ko: '오늘', en: 'Today' },
  'tarot.one.prompt': { ko: '카드를 눌러 오늘의 점괘를 확인하세요', en: 'Tap the card to reveal today’s oracle' },
  'tarot.one.draw': { ko: '오늘의 카드 뽑기', en: 'Draw today’s card' },
  'tarot.one.again': { ko: '다시 뽑기', en: 'Draw again' },
  'tarot.one.againNote': { ko: '오늘의 카드는 날짜에 따라 정해지고, ‘다시 뽑기’는 새 카드를 무작위로 뽑습니다.', en: 'Today’s card is set by date; “Draw again” picks a new random card.' },
  'tarot.one.title': { ko: '오늘의 점괘카드', en: 'Today’s oracle card' },
  'tarot.one.line': { ko: '오늘의 한마디', en: 'Today’s line' },
  'tarot.one.mood.hi': { ko: '흐름을 밀고 나가기 좋은 날 — 작은 실행 하나면 충분합니다.', en: 'A day to push the flow forward — one small action is enough.' },
  'tarot.one.mood.mid': { ko: '무리보다 균형 — 한 가지 일에 집중하고 속도를 조절하세요.', en: 'Balance over force — focus on one thing and pace yourself.' },
  'tarot.one.mood.flat': { ko: '잠깐 멈추고 확인하는 날 — 서두르지 말고 사실부터 챙기세요.', en: 'A day to pause and check — do not hurry; confirm the facts first.' },
  'tarot.one.mood.low': { ko: '큰 결제·충동·감정적 연락은 오늘 넘기세요 — 비우고 정리하는 게 이득입니다.', en: 'Skip big payments, impulse buys and emotional messages today — clearing out pays off.' },
  'tarot.one.mood.rev': { ko: '역방향 — 방향을 한 번 되짚고 움직이면 실수를 줄입니다.', en: 'Reversed — re-check the direction before moving and you will cut mistakes.' },
  'tarot.one.flip': { ko: '카드 뒤집기', en: 'Reveal card' },
  'tarot.three.title': { ko: '3장 타로 스프레드', en: '3-card tarot spread' },
  'tarot.three.slot0': { ko: '① 과거', en: '① Past' },
  'tarot.three.slot1': { ko: '② 현재', en: '② Present' },
  'tarot.three.slot2': { ko: '③ 미래', en: '③ Future' },
  'tarot.three.deck': { ko: '메이저 아르카나 22장 중 {n}/3장 선택', en: '{n}/3 of 22 Major Arcana selected' },
  'tarot.three.shuffle': { ko: '다시 섞기', en: 'Shuffle again' },
  'tarot.three.pick': { ko: '카드를 선택하세요', en: 'Pick a card' },
  'tarot.three.head': { ko: '뽑은 3장의 의미', en: 'What your three cards say' },
  'tarot.three.synergy': { ko: '세 장의 흐름', en: 'Flow of the three cards' },
  'tarot.three.need3': { ko: '카드 3장을 모두 고르면 해석이 바로 열립니다. 지금 {n}/3장.', en: 'Pick all three cards and the reading opens at once. Now {n}/3.' },
  'tarot.disclaimer': { ko: '타로 해석은 전통 상징을 정리한 오락·자기성찰용 콘텐츠이며, 미래를 단정하거나 의학·법률·투자 판단을 대신하지 않습니다.', en: 'Tarot readings are entertainment and self-reflection content built on traditional symbolism; they do not fix the future or replace medical, legal or investment advice.' },

  /* ---------- v2.4: 재물 영역 부동산 · 경매 · 공매 궁합 ---------- */
  'realty.title': { ko: '부동산 · 경매 · 공매 궁합', en: 'Property · Auction · Public-sale fit' },
  'realty.small': { ko: '사주 오행·용신·세운·별자리 기준', en: 'saju elements · yong · annual pillars · zodiac' },
  'realty.scoreLabel': { ko: '부동산 궁합 점수', en: 'Property fit score' },
  'realty.strongest': { ko: '강점 유형', en: 'Strongest type' },
  'realty.caution': { ko: '주의 유형', en: 'Caution type' },
  'realty.type.deal': { ko: '일반 매매', en: 'Regular sale & purchase' },
  'realty.type.auction': { ko: '경매 · 공매', en: 'Auction · public sale' },
  'realty.type.presale': { ko: '분양 · 재개발', en: 'Presale · redevelopment' },
  'realty.type.rental': { ko: '임대 수익', en: 'Rental income' },
  'realty.preview': { ko: '유형별 점수 미리보기', en: 'Score preview by type' },
  'realty.teaser': { ko: '한 줄 요약', en: 'One-line summary' },
  'realty.paidTag': { ko: '상세 해설 · 연도별 실전 타이밍', en: 'Detailed reading · year-by-year timing' },
  'realty.lockedTitle': { ko: '상세 해설과 연도별 실전 타이밍', en: 'Detailed reading and year-by-year timing' },
  'realty.lockedDesc': { ko: '유료 결제 또는 오너 코드로 유형별 상세 해설, 입찰·계약·매도 유리 시기, 피할 함정, 2026~2030 연도별 타이밍이 열립니다.', en: 'Payment or the owner code opens the per-type detail, favourable windows for bidding, contracts and sales, pitfalls to avoid, and 2026–2030 timing.' },
  'realty.unlockBtn': { ko: '유료 리포트에서 전체 보기 — 단건 1,900원', en: 'Open in the paid report — ₩1,900 once' },
  'realty.sec.detail': { ko: '유형별 상세 해설', en: 'Type-by-type detail' },
  'realty.sec.timing': { ko: '입찰 · 계약 · 매도에 유리한 시기', en: 'Favourable timing for bidding, contracts and sales' },
  'realty.sec.pitfalls': { ko: '피할 함정', en: 'Pitfalls to avoid' },
  'realty.sec.yearly': { ko: '2026~2030 연도별 실전 타이밍', en: '2026–2030 year-by-year timing' },
  'realty.bid': { ko: '입찰', en: 'Bidding' },
  'realty.contract': { ko: '계약', en: 'Contract' },
  'realty.sell': { ko: '매도', en: 'Selling' },
  'realty.disclaimer': { ko: '전통 사주 오행·신강약·용신·세운과 별자리 원소를 상징적으로 연계한 문화적 해석이며, 투자 권유·수익 보장·법률 자문이 아닙니다. 실제 매매·입찰은 권리분석, 등기·세금·현장 확인, 전문가 조언을 따르세요.', en: 'A cultural reading symbolically linking traditional saju elements, strength, yong element, annual pillars and zodiac elements; it is not investment advice, a return guarantee or legal counsel. Real transactions and bids should follow title analysis, registry and tax checks, site inspection and professional advice.' }
};

/* ---------- Five elements ---------- */
const EL_META = {
  wood:  { color: '#3d8b6b', ko: { name: '목(木)', short: '목', desc: '성장·기획·시작', yong: '새로운 배움·콘텐츠·확장', colorName: '초록' }, en: { name: 'Wood (木)', short: 'Wood', desc: 'growth · planning · starting', yong: 'new learning, content, expansion', colorName: 'green' } },
  fire:  { color: '#d25c4b', ko: { name: '화(火)', short: '화', desc: '표현·열정·집중', yong: '드러내기·브랜딩·실행력', colorName: '빨강' }, en: { name: 'Fire (火)', short: 'Fire', desc: 'expression · passion · focus', yong: 'visibility, branding, execution', colorName: 'red' } },
  earth: { color: '#b88938', ko: { name: '토(土)', short: '토', desc: '중심·축적·현실', yong: '기반 정리·고정비 관리·루틴', colorName: '황토색' }, en: { name: 'Earth (土)', short: 'Earth', desc: 'centre · accumulation · reality', yong: 'tidying your base, fixed costs, routines', colorName: 'ochre' } },
  metal: { color: '#687580', ko: { name: '금(金)', short: '금', desc: '결단·규칙·정산', yong: '선택과 집중·계약·수익화', colorName: '흰색·회색' }, en: { name: 'Metal (金)', short: 'Metal', desc: 'decision · rules · settling', yong: 'focus, contracts, monetisation', colorName: 'white / silver' } },
  water: { color: '#3477a1', ko: { name: '수(水)', short: '수', desc: '유연·지혜·흐름', yong: '휴식·유동성·전략적 우회', colorName: '파랑·검정' }, en: { name: 'Water (水)', short: 'Water', desc: 'flexibility · wisdom · flow', yong: 'rest, liquidity, strategic detours', colorName: 'blue / black' } }
};

const DAY_MASTER_INFO = {
  0: { ko: { name: '갑목(甲木)', img: '큰 소나무', tag: '판을 여는 개척자', trait: '앞으로 뻗어 나가며 기준을 세우는 리더형. 한 번 정한 방향을 밀어붙이는 힘이 강합니다.' }, en: { name: 'Gap Wood (甲木)', img: 'tall pine', tag: 'Pioneer who opens the field', trait: 'A leader who reaches forward and sets the standard, with strong drive once a direction is chosen.' } },
  1: { ko: { name: '을목(乙木)', img: '유연한 덩굴', tag: '끝까지 살아남는 유연함', trait: '환경 변화에 맞춰 길을 내는 적응력과 끈기가 탁월합니다. 부드러워 보여도 속이 단단합니다.' }, en: { name: 'Eul Wood (乙木)', img: 'flexible vine', tag: 'Flexible endurance', trait: 'Excellent at adapting and carving a path through change; gentle outside, firm inside.' } },
  2: { ko: { name: '병화(丙火)', img: '한낮의 태양', tag: '무대를 밝히는 추진력', trait: '에너지를 밖으로 뿜어 판을 키우는 스타일. 숨기는 걸 답답해하며 존재감이 선명합니다.' }, en: { name: 'Byeong Fire (丙火)', img: 'midday sun', tag: 'Drive that lights the stage', trait: 'Expands the field by radiating energy outward; dislike hiding and have a vivid presence.' } },
  3: { ko: { name: '정화(丁火)', img: '등불·레이저', tag: '구조를 꿰뚫는 설계자', trait: '겉은 차분해도 한 지점에 깊게 집중하는 통찰형. 복잡한 문제를 숫자와 구조로 풀어냅니다.' }, en: { name: 'Jeong Fire (丁火)', img: 'lantern · laser', tag: 'Architect who sees through structure', trait: 'Calm outside but deeply focused on one point; solves complex problems with numbers and structure.' } },
  4: { ko: { name: '무토(戊土)', img: '큰 산', tag: '묵직한 중심축', trait: '쉽게 흔들리지 않고 사람과 자원을 품는 안정형. 오래가는 기반을 만드는 데 강합니다.' }, en: { name: 'Mu Earth (戊土)', img: 'great mountain', tag: 'Steady central axis', trait: 'Unshaken and steady, holding people and resources; strong at building lasting foundations.' } },
  5: { ko: { name: '기토(己土)', img: '기름진 밭', tag: '실리를 거두는 실무가', trait: '세밀하게 가꾸고 흩어진 자원을 모아 결과물로 바꾸는 현실 감각이 뛰어납니다.' }, en: { name: 'Gi Earth (己土)', img: 'fertile field', tag: 'Practical hand who harvests results', trait: 'Tends details and gathers scattered resources into results with sharp practical sense.' } },
  6: { ko: { name: '경금(庚金)', img: '강철·원석', tag: '군더더기 없는 돌파형', trait: '과감하게 쳐내고 결단하는 승부사 기질. 원칙과 정산, 효율에 매우 민감합니다.' }, en: { name: 'Gyeong Metal (庚金)', img: 'steel · ore', tag: 'No-frills breakthrough type', trait: 'Bold at cutting away and deciding; highly sensitive to principles, settlement and efficiency.' } },
  7: { ko: { name: '신금(辛金)', img: '다듬은 보석', tag: '정교한 감각의 분석가', trait: '디테일과 완성도, 공정함을 예리하게 감지합니다. 작은 오차를 그냥 넘기지 않습니다.' }, en: { name: 'Sin Metal (辛金)', img: 'polished jewel', tag: 'Analyst with a refined sense', trait: 'Keenly detects detail, finish and fairness; does not let small errors pass.' } },
  8: { ko: { name: '임수(壬水)', img: '큰 강·바다', tag: '흐름을 읽는 전략가', trait: '스케일이 크고 막힌 곳을 우회해 결국 길을 내는 유연함과 포용력이 있습니다.' }, en: { name: 'Im Water (壬水)', img: 'great river · sea', tag: 'Strategist who reads the flow', trait: 'Large in scale, flexible and inclusive, finding a way around any blockage.' } },
  9: { ko: { name: '계수(癸水)', img: '샘물·빗물', tag: '본질을 읽는 현자', trait: '조용히 스며들며 흐름의 변화를 먼저 읽어내는 기획력과 흡수력이 뛰어납니다.' }, en: { name: 'Gye Water (癸水)', img: 'spring · rain', tag: 'Sage who reads the essence', trait: 'Quietly seeps in and senses shifts in the flow first, with strong planning and absorption.' } }
};

/* ---------- Western Zodiac 12 Signs ---------- */
const ZODIAC = [
  { id: 'cap', elKey: 'earth', path: 'M14 14l4 14 5-11c2-4 7-3 7 2 0 6-6 9-10 7m10-7c4-1 5 4 2 7s-7 2-7-2',
    ko: { name: '염소자리', el: '토(土)', ruler: '토성', trait: '장기전과 현실 성취에 강합니다. 무너져도 다시 구조를 세워 끝내 결과를 만듭니다.' },
    en: { name: 'Capricorn', el: 'Earth', ruler: 'Saturn', trait: 'Strong in long games and real-world achievement; rebuilds the structure after any fall and finishes.' } },
  { id: 'aqu', elKey: 'metal', path: 'M6 15l4-4 4 4 4-4 4 4 4-4M6 23l4-4 4 4 4-4 4 4 4-4',
    ko: { name: '물병자리', el: '공기(風)', ruler: '천왕성', trait: '남과 다른 판을 짜는 혁신가 기질. 기존 관습보다 시스템·기술·독립성에 반응합니다.' },
    en: { name: 'Aquarius', el: 'Air', ruler: 'Uranus', trait: 'An innovator who designs a different game; responds to systems, technology and independence over convention.' } },
  { id: 'pis', elKey: 'water', path: 'M10 7c5 5 5 13 0 18M22 7c-5 5-5 13 0 18M7 16h18',
    ko: { name: '물고기자리', el: '물(水)', ruler: '해왕성', trait: '직관·공감·상상력이 깊습니다. 사람의 마음을 읽는 콘텐츠와 스토리텔링에 특히 강합니다.' },
    en: { name: 'Pisces', el: 'Water', ruler: 'Neptune', trait: 'Deep intuition, empathy and imagination; especially strong in content and storytelling that reads people.' } },
  { id: 'ari', elKey: 'fire', path: 'M16 25V12c0-4-4-6-7-4s-3 6 0 7M16 12c0-4 4-6 7-4s3 6 0 7',
    ko: { name: '양자리', el: '불(火)', ruler: '화성', trait: '먼저 뛰어들어 돌파구를 여는 개척자. 속도전과 초기 추진력이 가장 큰 무기입니다.' },
    en: { name: 'Aries', el: 'Fire', ruler: 'Mars', trait: 'A pioneer who jumps in first to open a breakthrough; speed and initial drive are the greatest weapons.' } },
  { id: 'tau', elKey: 'earth', path: 'M8 9c1 4 4 6 8 6s7-2 8-6M16 15a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',
    ko: { name: '황소자리', el: '토(土)', ruler: '금성', trait: '실질적 가치와 자산 축적을 중시합니다. 한 번 손에 잡은 것을 단단히 키웁니다.' },
    en: { name: 'Taurus', el: 'Earth', ruler: 'Venus', trait: 'Values tangible worth and accumulation; firmly grows whatever it takes hold of.' } },
  { id: 'gem', elKey: 'metal', path: 'M9 8h14M9 24h14M13 8v16M19 8v16',
    ko: { name: '쌍둥이자리', el: '공기(風)', ruler: '수성', trait: '정보 수집과 전환 속도가 빠릅니다. 말·글·다채널 기획에서 강점을 발휘합니다.' },
    en: { name: 'Gemini', el: 'Air', ruler: 'Mercury', trait: 'Fast at gathering and switching information; shines in speech, writing and multi-channel planning.' } },
  { id: 'can', elKey: 'water', path: 'M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0zm6 0c6 0 9 3 9 7M23 20a3 3 0 1 0-6 0 3 3 0 0 0 6 0zm-6 0c-6 0-9-3-9-7',
    ko: { name: '게자리', el: '물(水)', ruler: '달', trait: '내 사람과 생활 기반을 지키는 힘이 강합니다. 정서적 안정이 곧 실력으로 이어집니다.' },
    en: { name: 'Cancer', el: 'Water', ruler: 'Moon', trait: 'Strong at protecting your people and home base; emotional stability turns directly into capability.' } },
  { id: 'leo', elKey: 'fire', path: 'M10 21a4 4 0 1 0 8 0c0-5-2-9 2-12s7 0 6 5-3 7 0 10',
    ko: { name: '사자자리', el: '불(火)', ruler: '태양', trait: '자기 이름과 브랜드가 드러날 때 가장 강해집니다. 책임감과 자존심이 추진력입니다.' },
    en: { name: 'Leo', el: 'Fire', ruler: 'Sun', trait: 'Strongest when your name and brand are visible; responsibility and pride are the engine.' } },
  { id: 'vir', elKey: 'earth', path: 'M8 10v12M8 14c0-4 5-4 5 0v8M13 14c0-4 5-4 5 0v8M18 15c2-4 7-3 6 3s-4 7-8 9',
    ko: { name: '처녀자리', el: '토(土)', ruler: '수성', trait: '오류와 누수를 찾아내는 정밀한 분석가. 정리·검증·시스템 최적화에 탁월합니다.' },
    en: { name: 'Virgo', el: 'Earth', ruler: 'Mercury', trait: 'A precise analyst who finds errors and leaks; excellent at tidying, verification and optimisation.' } },
  { id: 'lib', elKey: 'metal', path: 'M7 22h18M7 17h5a4 4 0 0 1 8 0h5',
    ko: { name: '천칭자리', el: '공기(風)', ruler: '금성', trait: '균형·협상·미감에 강합니다. 조건이 기울어진 관계를 본능적으로 감지합니다.' },
    en: { name: 'Libra', el: 'Air', ruler: 'Venus', trait: 'Strong in balance, negotiation and aesthetics; instinctively senses when terms are tilted.' } },
  { id: 'sco', elKey: 'water', path: 'M7 10v12M7 14c0-4 5-4 5 0v8M12 14c0-4 5-4 5 0v8c0 3 2 4 5 2l2 2',
    ko: { name: '전갈자리', el: '물(水)', ruler: '명왕성', trait: '위기에서 더 깊게 파고드는 집중력과 회복력. 겉보다 본질·이면의 권리를 읽습니다.' },
    en: { name: 'Scorpio', el: 'Water', ruler: 'Pluto', trait: 'Digs deeper in crisis with focus and recovery; reads essence and hidden rights over surfaces.' } },
  { id: 'sag', elKey: 'fire', path: 'M9 23L23 9M15 9h8v8M11 15l6 6',
    ko: { name: '사수자리', el: '불(火)', ruler: '목성', trait: '큰 시야로 다음 무대를 찾는 탐험가. 교육·출판·해외·확장 테마와 잘 맞습니다.' },
    en: { name: 'Sagittarius', el: 'Fire', ruler: 'Jupiter', trait: 'An explorer seeking the next stage with a wide view; fits education, publishing, overseas and expansion.' } }
];

/* ---------- MBTI 16 Type Deep Profiles ---------- */
const MBTI_DATA = {
  ENTJ: { ko: { title: '구조를 짓는 지휘관', money: '단건 노동보다 책·시스템·자동화된 자산 구조로 크게 회수하는 체질', love: '감정적 밀당보다 역할·선·신뢰가 분명한 실무형 파트너와 오래감', trap: '판을 너무 동시에 넓히면 고정비와 피로가 먼저 터짐 → 선택적 축소가 해법' }, en: { title: 'Commander who builds structures', money: 'Built to recover value at scale through books, systems and automated assets rather than one-off labour', love: 'Lasts with a practical partner where roles, boundaries and trust are clear', trap: 'Opening too many fronts at once bursts fixed costs and energy → selective reduction is the fix' } },
  INTJ: { ko: { title: '판의 설계도를 그리는 전략가', money: '소수 정예 전문성·지식 콘텐츠·장기 복리 모델에서 강세', love: '느리지만 깊고, 서로의 독립 영역을 존중할 때 안정됨', trap: '완벽한 타이밍을 재다 초기 검증을 늦출 수 있음 → 작은 실험부터 출시' }, en: { title: 'Strategist who draws the blueprint', money: 'Strong in elite expertise, knowledge content and long-term compounding models', love: 'Slow but deep; stable when each respects the other\'s independence', trap: 'Waiting for perfect timing delays early validation → ship a small test first' } },
  ENTP: { ko: { title: '틈새를 여는 발명가', money: '새 트렌드·AI·기획 선점형 수익에 강하지만 마무리 자동화가 필수', love: '지적 대화가 통하고 틀을 강요하지 않는 유연한 인연이 맞음', trap: '벌려 둔 프로젝트가 분산되기 쉬움 → 상위 1~2개만 끝까지 완주' }, en: { title: 'Inventor who opens niches', money: 'Strong in capturing new trends, AI and first-mover planning; finishing automation is essential', love: 'Fits a flexible partner with good intellectual talk who does not force a mould', trap: 'Open projects scatter easily → finish only the top 1–2 to the end' } },
  INTP: { ko: { title: '원리를 파고드는 분석가', money: '데이터·툴·검증 기반 니치 상품에서 높은 마진을 냄', love: '감정 설명을 강요받지 않는 편안하고 솔직한 관계가 길게 감', trap: '설계에 머무르지 말고 마감일을 걸어 실제 시장에 내놓기' }, en: { title: 'Analyst who digs into principles', money: 'Earns high margin on data, tools and verification-based niche products', love: 'A relaxed, honest relationship that does not demand emotional explanations lasts long', trap: 'Do not stay in design; set a deadline and put it on the market' } },
  ESTJ: { ko: { title: '실행을 완성하는 관리자', money: '현금흐름 관리·운영 효율·검증된 반복 수익 모델에서 최강', love: '말보다 약속 이행과 생활 감각이 맞는 상대를 신뢰함', trap: '변수가 생겨도 기존 방식을 고수하려다 마찰이 커질 수 있음' }, en: { title: 'Manager who completes execution', money: 'Strongest in cash-flow management, operating efficiency and proven repeatable revenue', love: 'Trusts someone who keeps promises and matches daily habits more than words', trap: 'Clinging to old methods when variables change can build friction' } },
  ISTJ: { ko: { title: '기록으로 쌓는 수호자', money: '꾸준한 적립·리스크 관리·실수 없는 계약 정산으로 자산을 지킴', love: '조용하고 일관된 신뢰가 쌓일수록 단단해지는 인연', trap: '새 판이 열릴 때 전환이 늦어질 수 있음 → 작은 비중으로 테스트' }, en: { title: 'Keeper who builds by record', money: 'Protects assets with steady saving, risk control and error-free settlement', love: 'A bond that hardens as quiet, consistent trust accumulates', trap: 'Switching can lag when a new field opens → test with a small allocation' } },
  ESFJ: { ko: { title: '사람을 잇는 조정자', money: '커뮤니티·상담·리뷰 신뢰 기반의 재구매 구조에 강함', love: '주고받음의 온도가 균형 잡힌 관계에서 가장 편안함', trap: '남을 챙기다 내 시간과 고정비가 새는 패턴을 경계하기' }, en: { title: 'Coordinator who connects people', money: 'Strong in repeat-purchase structures built on community, advice and review trust', love: 'Most comfortable where giving and receiving are balanced', trap: 'Watch for time and fixed costs leaking while caring for others' } },
  ISFJ: { ko: { title: '꾸준함으로 지키는 실무가', money: '안정형 현금흐름과 신뢰 기반 장기 고객 유지에 뛰어남', love: '세심한 배려를 알아주는 따뜻한 파트너와 오래감', trap: '불편한 조건도 참고 넘기다 크게 지칠 수 있음 → 기준을 먼저 적기' }, en: { title: 'Practitioner who sustains by steadiness', money: 'Excellent at stable cash flow and keeping long-term customers through trust', love: 'Lasts with a warm partner who notices thoughtful care', trap: 'Enduring uncomfortable terms can exhaust you → write your criteria first' } },
  ESTP: { ko: { title: '현장에서 승부 보는 해결사', money: '빠른 협상·유통·기회 포착형 현금 회전에 강함', love: '함께 움직이고 솔직하게 표현하는 활발한 관계가 잘 맞음', trap: '단기 승부에 과감하다 리스크 상한선을 놓치지 않기' }, en: { title: 'Fixer who wins on the ground', money: 'Strong at fast negotiation, distribution and opportunity-driven cash turnover', love: 'Fits a lively relationship that moves together and speaks frankly', trap: 'Bold in short games — do not lose sight of the risk ceiling' } },
  ISTP: { ko: { title: '핵심만 만지는 기술가', money: '직접 문제를 고치는 실무 기술·도구화에서 높은 효율', love: '적당한 거리와 자유를 보장하는 담백한 관계 선호', trap: '장기 브랜딩·네트워크 기록을 귀찮아하지 않도록 루틴화하기' }, en: { title: 'Technician who touches only the core', money: 'High efficiency in hands-on fixes and turning skills into tools', love: 'Prefers a clean relationship that guarantees distance and freedom', trap: 'Make long-term branding and network notes a routine so they are not neglected' } },
  ENFJ: { ko: { title: '사람을 움직이는 안내자', money: '강의·코칭·팬덤 기반 상품에서 신뢰 전환율이 높음', love: '서로 성장을 응원하고 비전을 나누는 관계에 끌림', trap: '타인의 짐까지 떠안지 말고 내 에너지 예산을 먼저 지키기' }, en: { title: 'Guide who moves people', money: 'High trust conversion in lectures, coaching and fandom-based products', love: 'Drawn to a relationship that cheers growth and shares a vision', trap: 'Do not carry others\' loads; guard your own energy budget first' } },
  INFJ: { ko: { title: '본질을 꿰뚫는 통찰가', money: '깊은 스토리·브랜드·콘텐츠 IP가 시간이 갈수록 빛남', love: '겉치레보다 가치관의 깊이가 맞는 소수 인연이 핵심', trap: '과부하가 오기 전 정기적으로 혼자 비우는 시간을 확보하기' }, en: { title: 'Insightful seer of the essence', money: 'Deep stories, brands and content IP shine more over time', love: 'A few bonds that match in depth of values matter more than appearances', trap: 'Secure regular solo time to empty out before overload hits' } },
  ENFP: { ko: { title: '불씨를 붙이는 기획자', money: '콘텐츠·바이럴·신규 제휴 아이디어가 풍부함', love: '진심과 호기심이 살아 있는 대화에서 에너지가 충전됨', trap: '초반 추진력은 좋으나 정산·마감 파트너나 자동화가 필요함' }, en: { title: 'Planner who lights the spark', money: 'Rich in content, viral and new partnership ideas', love: 'Recharged by conversations alive with sincerity and curiosity', trap: 'Great starting drive, but needs a settling/closing partner or automation' } },
  INFP: { ko: { title: '의미를 빚는 창작가', money: '자기 색깔이 뚜렷한 책·에세이·브랜드 세계관이 장기 자산', love: '존중과 진정성이 없으면 빠르게 지치는 섬세한 결', trap: '현실 수치(단가·전환율)를 정기 점검해 지속 가능성 지키기' }, en: { title: 'Creator who shapes meaning', money: 'Books, essays and brand worlds with a clear voice become lasting assets', love: 'A delicate nature that tires quickly without respect and sincerity', trap: 'Check real numbers (price, conversion) regularly to stay sustainable' } },
  ESFP: { ko: { title: '순간을 살리는 엔터테이너', money: '라이브·쇼츠·체험형 콘텐츠에서 즉시 반응이 큼', love: '함께 웃고 일상을 나누는 밝은 관계가 잘 맞음', trap: '고정비 자동이체·비상금 분리를 먼저 세팅해 두기' }, en: { title: 'Entertainer who brings moments alive', money: 'Immediate response in live, shorts and experience content', love: 'Fits a bright relationship that laughs and shares daily life', trap: 'Set up fixed-cost auto-transfers and a separate emergency fund first' } },
  ISFP: { ko: { title: '결을 살리는 장인', money: '취향과 완성도가 보이는 1인 제작·디자인·큐레이션에 강함', love: '말보다 태도와 조용한 배려로 깊어지는 인연', trap: '가격을 낮게 잡기 쉬우니 작업 가치에 맞는 정가를 유지하기' }, en: { title: 'Craftsperson who honours texture', money: 'Strong in solo production, design and curation where taste and finish show', love: 'A bond deepening through attitude and quiet care rather than words', trap: 'Easy to underprice — hold a fair price for the value of the work' } }
};

/* ---------- Ten Gods ---------- */
const TEN_GOD_ORDER = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
const TEN_GOD = {
  '비견': { en: 'Peer', ko: '자기 주도·경쟁과 독립, 내 페이스를 지키는 운', enDesc: 'self-direction, competition and independence — holding your own pace' },
  '겁재': { en: 'Rob Wealth', ko: '판 키우기·큰 변동, 지출·경쟁 관리를 요구하는 운', enDesc: 'scaling up and big swings — demands control of spending and rivalry' },
  '식신': { en: 'Eating God', ko: '꾸준한 생산·실무, 쌓은 것이 결과로 남는 운', enDesc: 'steady production and craft — what you build remains as results' },
  '상관': { en: 'Hurting Officer', ko: '틀 깨기·전환·표현, 묵은 구조를 개편하는 운', enDesc: 'breaking the mould, transition and expression — reworking old structures' },
  '편재': { en: 'Indirect Wealth', ko: '유동적인 큰 재물·기회 확장, 사업·자산 현금화 운', enDesc: 'fluid, larger wealth and expanding opportunity — business and cashing out assets' },
  '정재': { en: 'Direct Wealth', ko: '안정적 수입·정착, 꼬박꼬박 쌓고 지키는 운', enDesc: 'stable income and settling — steadily saving and keeping' },
  '편관': { en: 'Seven Killings', ko: '압박·시험·책임, 버티면 권한과 실력이 커지는 운', enDesc: 'pressure, tests and responsibility — endurance grows your authority and skill' },
  '정관': { en: 'Direct Officer', ko: '질서·신뢰·자리 잡기, 반듯한 인연과 평가의 운', enDesc: 'order, trust and taking your place — fair ties and recognition' },
  '편인': { en: 'Indirect Resource', ko: '기획·글·AI·특수 기술, 새 도구로 돌파구를 여는 운', enDesc: 'planning, writing, AI and niche skills — a breakthrough through new tools' },
  '정인': { en: 'Direct Resource', ko: '공부·문서·조력자, 지혜와 지원이 채워지는 운', enDesc: 'study, documents and helpers — wisdom and support filling up' }
};

/* ---------- Tarot Major Arcana 22 ---------- */
const TAROT = [
  { id: 0,  num: '0',     sym: 'sun', mood: 1,
    ko: { name: '바보', en: 'The Fool', up: '새 판을 열기에 좋은 출발점. 완벽한 계산보다 가벼운 첫 시도가 길을 엽니다.', rev: '준비 없는 돌진은 비용을 키웁니다. 핵심 조건 하나만 고정하고 움직이세요.' },
    en: { name: 'The Fool', en: 'The Fool', up: 'A good starting point for a new field; a light first attempt opens the road better than perfect calculation.', rev: 'Rushing without preparation raises costs. Fix one key condition, then move.' } },
  { id: 1,  num: 'I',     sym: 'star', mood: 2,
    ko: { name: '마법사', en: 'The Magician', up: '이미 손에 필요한 도구가 다 있습니다. 흩어진 재능을 하나로 묶어 실행할 때입니다.', rev: '아이디어가 너무 많으면 힘이 분산됩니다. 가장 빠른 결과물 하나에 집중하세요.' },
    en: { name: 'The Magician', en: 'The Magician', up: 'Every tool you need is already in hand; bind scattered talents into one execution.', rev: 'Too many ideas scatter your power. Focus on the single fastest deliverable.' } },
  { id: 2,  num: 'II',    sym: 'moon', mood: 1,
    ko: { name: '여사제', en: 'High Priestess', up: '서두르지 말고 한 걸음 물러나 판을 읽으세요. 답은 기록과 직관에 있습니다.', rev: '생각만 길어지면 타이밍을 놓칩니다. 확인한 사실 기준으로 작은 결정을 내리세요.' },
    en: { name: 'High Priestess', en: 'High Priestess', up: 'Do not hurry; step back and read the board. The answer is in records and intuition.', rev: 'Endless thinking misses the timing. Make a small decision on verified facts.' } },
  { id: 3,  num: 'III',   sym: 'leaf', mood: 2,
    ko: { name: '여황제', en: 'The Empress', up: '공들여 키운 것이 자라나는 흐름. 꾸준히 돌보는 관계와 자산이 열매를 맺습니다.', rev: '남이나 겉치레에 에너지를 과하게 쓰고 있어요. 내 몫부터 챙겨야 합니다.' },
    en: { name: 'The Empress', en: 'The Empress', up: 'What you have tended begins to grow; steadily cared-for relationships and assets bear fruit.', rev: 'Too much energy goes to others or appearances. Take care of your own share first.' } },
  { id: 4,  num: 'IV',    sym: 'crown', mood: 2,
    ko: { name: '황제', en: 'The Emperor', up: '규칙·구조·우선순위를 단단히 세우는 시기. 시스템으로 굴릴수록 안정됩니다.', rev: '고집과 통제가 마찰을 부릅니다. 바꿀 수 없는 변수는 내려놓으세요.' },
    en: { name: 'The Emperor', en: 'The Emperor', up: 'A time to set firm rules, structure and priorities; running on systems brings stability.', rev: 'Stubbornness and control stir friction. Put down variables you cannot change.' } },
  { id: 5,  num: 'V',     sym: 'pillar', mood: 1,
    ko: { name: '교황', en: 'The Hierophant', up: '검증된 방식·제도권·전문가의 조언이 큰 도움이 됩니다.', rev: '남들이 말하는 정답이 지금 내 상황엔 안 맞습니다. 내 기준의 길을 택하세요.' },
    en: { name: 'The Hierophant', en: 'The Hierophant', up: 'Proven methods, institutions and expert advice help greatly.', rev: 'The standard answer does not fit your situation now. Choose a path by your own criteria.' } },
  { id: 6,  num: 'VI',    sym: 'heart', mood: 2,
    ko: { name: '연인', en: 'The Lovers', up: '중요한 선택과 진짜 맞는 인연이 만납니다. 가치관이 겹치는 쪽을 고르세요.', rev: '마음과 조건이 엇갈릴 수 있습니다. 약속 전에 역할과 선을 분명히 하세요.' },
    en: { name: 'The Lovers', en: 'The Lovers', up: 'A key choice and a truly fitting tie meet. Pick the side whose values overlap yours.', rev: 'Heart and terms may diverge. Clarify roles and boundaries before committing.' } },
  { id: 7,  num: 'VII',   sym: 'arrow', mood: 2,
    ko: { name: '전차', en: 'The Chariot', up: '흔들리지 않는 추진력으로 벽을 돌파하는 국면. 단기 목표 달성에 강합니다.', rev: '속도는 빠른데 방향이 흔들립니다. 목적지를 다시 찍고 가세요.' },
    en: { name: 'The Chariot', en: 'The Chariot', up: 'A phase to break through walls with unwavering drive; strong for short-term goals.', rev: 'Fast but unsteady in direction. Re-mark the destination and set off.' } },
  { id: 8,  num: 'VIII',  sym: 'flame', mood: 2,
    ko: { name: '힘', en: 'Strength', up: '밀어붙이기보다 차분한 지구력이 이깁니다. 지금 버티는 힘이 큰 자산이 됩니다.', rev: '스스로를 너무 몰아세워 지친 신호. 잠시 숨을 고르면 다시 힘이 올라옵니다.' },
    en: { name: 'Strength', en: 'Strength', up: 'Calm endurance wins over force; the power to hold on now becomes a great asset.', rev: 'A sign of exhaustion from pushing yourself too hard. Rest briefly and strength returns.' } },
  { id: 9,  num: 'IX',    sym: 'lantern', mood: 0,
    ko: { name: '은둔자', en: 'The Hermit', up: '잡음을 줄이고 본질만 남기는 정리의 시간. 혼자 점검할수록 다음 수가 선명해집니다.', rev: '너무 혼자 껴안지 마세요. 필요한 도움 하나는 밖에서 빌려도 됩니다.' },
    en: { name: 'The Hermit', en: 'The Hermit', up: 'Time to cut noise and keep only the essence; reviewing alone sharpens your next move.', rev: 'Do not hold it all alone. Borrow one needed help from outside.' } },
  { id: 10, num: 'X',     sym: 'wheel', mood: 2,
    ko: { name: '운명의 수레바퀴', en: 'Wheel of Fortune', up: '흐름이 바뀌는 변곡점입니다. 준비해 둔 사람에게 뜻밖의 기회가 닿습니다.', rev: '지연이나 엇박자가 올 수 있으나, 이 구간만 넘기면 판이 다시 돌아갑니다.' },
    en: { name: 'Wheel of Fortune', en: 'Wheel of Fortune', up: 'A turning point in the flow; unexpected opportunity reaches those who prepared.', rev: 'Delays or missteps may come, but pass this stretch and the wheel turns again.' } },
  { id: 11, num: 'XI',    sym: 'scale', mood: 1,
    ko: { name: '정의', en: 'Justice', up: '공정한 정산과 문서·계약의 매듭. 정확하고 투명하게 처리하면 유리합니다.', rev: '기울어진 거래나 애매한 합의는 손해로 돌아옵니다. 숫자로 다시 확인하세요.' },
    en: { name: 'Justice', en: 'Justice', up: 'Fair settlement and tying up documents and contracts; accuracy and transparency favour you.', rev: 'Tilted deals or vague agreements return as losses. Re-check the numbers.' } },
  { id: 12, num: 'XII',   sym: 'eye', mood: 0,
    ko: { name: '매달린 사람', en: 'The Hanged Man', up: '관점을 뒤집어 볼 때 해법이 열립니다. 잠깐 멈춤이 손해를 막아 줍니다.', rev: '억지로 붙잡은 것이 발목을 잡고 있습니다. 미련 없이 정리할 대상을 고르세요.' },
    en: { name: 'The Hanged Man', en: 'The Hanged Man', up: 'Flip the viewpoint and the solution opens; a brief pause prevents loss.', rev: 'What you hold by force trips you up. Pick one thing to release cleanly.' } },
  { id: 13, num: 'XIII',  sym: 'crescent', mood: 0,
    ko: { name: '죽음', en: 'Death', up: '묵은 장이 끝나고 새 판이 열리는 신호. 비우는 속도가 곧 회복 속도입니다.', rev: '끝난 일을 계속 이어 붙이면 피로만 쌓입니다. 깔끔한 매듭이 시작입니다.' },
    en: { name: 'Death', en: 'Death', up: 'An old chapter ends and a new board opens; the speed of emptying is the speed of recovery.', rev: 'Dragging finished things on only piles up fatigue. A clean close is the beginning.' } },
  { id: 14, num: 'XIV',   sym: 'wave', mood: 1,
    ko: { name: '절제', en: 'Temperance', up: '무리한 확장보다 균형과 속도 조절. 두 가지 장점을 섞어 새 모델을 만들기 좋습니다.', rev: '한쪽으로 너무 쏠렸습니다. 돈·시간·감정의 배분을 다시 맞추세요.' },
    en: { name: 'Temperance', en: 'Temperance', up: 'Balance and pacing over aggressive expansion; blend two strengths into a new model.', rev: 'Too far to one side. Rebalance money, time and emotion.' } },
  { id: 15, num: 'XV',    sym: 'diamond', mood: -1,
    ko: { name: '악마', en: 'The Devil', up: '집착·고정비·불안이 선택을 묶고 있습니다. 무엇이 날 묶는지 정확히 보세요.', rev: '드디어 묵은 족쇄를 끊어 낼 기회. 정리 결단이 큰 자유를 가져옵니다.' },
    en: { name: 'The Devil', en: 'The Devil', up: 'Attachment, fixed costs and anxiety are tying your choices. See exactly what binds you.', rev: 'At last, a chance to break old shackles; a decisive clean-up brings great freedom.' } },
  { id: 16, num: 'XVI',   sym: 'bolt', mood: -1,
    ko: { name: '탑', en: 'The Tower', up: '오래된 균열이 드러나지만, 덕분에 튼튼한 구조로 다시 지을 수 있습니다.', rev: '큰 충격은 피할 수 있지만 작은 경고 신호를 미리 손보세요.' },
    en: { name: 'The Tower', en: 'The Tower', up: 'Old cracks surface, but thanks to that you can rebuild on sturdier structure.', rev: 'A major shock can be avoided, but fix the small warning signs early.' } },
  { id: 17, num: 'XVII',  sym: 'star', mood: 2,
    ko: { name: '별', en: 'The Star', up: '어두운 구간 뒤에 올라오는 희망과 회복. 꾸준히 밀고 가는 브랜드·콘텐츠가 빛납니다.', rev: '기대치를 낮추고 오늘 할 수 있는 작은 성과부터 다시 쌓아가세요.' },
    en: { name: 'The Star', en: 'The Star', up: 'Hope and recovery rising after a dark stretch; a steadily built brand or content shines.', rev: 'Lower expectations and rebuild from the small wins you can make today.' } },
  { id: 18, num: 'XVIII', sym: 'moon', mood: 0,
    ko: { name: '달', en: 'The Moon', up: '아직 정보가 다 드러나지 않았습니다. 단정하지 말고 검증된 사실만 믿으세요.', rev: '안개가 서서히 걷히고 있습니다. 막연한 불안의 정체가 생각보다 작습니다.' },
    en: { name: 'The Moon', en: 'The Moon', up: 'Not all information is out yet. Do not conclude; trust only verified facts.', rev: 'The fog is slowly lifting; the vague anxiety is smaller than it seemed.' } },
  { id: 19, num: 'XIX',   sym: 'sun', mood: 2,
    ko: { name: '태양', en: 'The Sun', up: '맑은 돌파와 가시적인 성과. 자신감 있게 드러내고 제안할수록 반응이 좋습니다.', rev: '성과는 오고 있으나 약간 늦어질 뿐입니다. 조급함만 빼면 충분합니다.' },
    en: { name: 'The Sun', en: 'The Sun', up: 'A clear breakthrough and visible results; showing and proposing boldly draws good response.', rev: 'Results are coming, only a little late. Dropping impatience is enough.' } },
  { id: 20, num: 'XX',    sym: 'bell', mood: 2,
    ko: { name: '심판', en: 'Judgement', up: '오랜 경험이 재평가받고 다음 단계로 부름받는 시기. 결산과 도약이 함께 옵니다.', rev: '지난 실수를 자책하는 데 쓰지 말고 다음 규칙으로 바꾸고 넘어가세요.' },
    en: { name: 'Judgement', en: 'Judgement', up: 'Long experience is revalued and you are called to the next stage; closing accounts and a leap come together.', rev: 'Do not spend energy blaming past mistakes; turn them into the next rule and move on.' } },
  { id: 21, num: 'XXI',   sym: 'globe', mood: 2,
    ko: { name: '세계', en: 'The World', up: '한 사이클이 완성되고 더 큰 무대로 넘어갑니다. 쌓아 온 자산이 하나로 연결됩니다.', rev: '마무리 디테일 하나가 남았습니다. 끝맺음을 챙기면 훨씬 깔끔합니다.' },
    en: { name: 'The World', en: 'The World', up: 'One cycle completes and you move to a larger stage; the assets built connect into one.', rev: 'One finishing detail remains. Tending the close makes it far cleaner.' } }
];


/* ============================================================
   FateLens v2.8 — strings (6탭 · 화투 · 트럼프 · 결단·전생 · 꿈·징조 · 풍수·택일 · GEO/FAQ 갱신)
   기존 S(data2.js/strings.js) 위에 덮어쓴다.
   ============================================================ */
Object.assign(S, {
  /* ---------- 홈 탭 6개 ---------- */
  'home.tab.tarot': { ko: '타로·화투·트럼프', en: 'Tarot · Hwatu · Trump' },
  'home.tab.iching': { ko: '결단·전생', en: 'Decision · Past life' },
  'home.tab.dream': { ko: '꿈·징조', en: 'Dreams · Omens' },
  'home.tab.fengshui': { ko: '풍수·택일', en: 'Feng shui · Dates' },
  'hero.kicker': { ko: '사주 · 궁합 · 타로·화투·트럼프 · 결단·전생 · 꿈·징조 · 풍수·택일', en: 'Saju · Compatibility · Tarot · Hwatu · Trump · Decision · Dreams · Feng shui' },
  'hero.lead': { ko: '사주 통합 리포트, 두 사람의 궁합, 타로·화투·트럼프 카드점, 주역 64괘 결단과 전생 카드, 꿈해몽과 행운 숫자, 풍수·택일까지 — 6개 탭에서 바로 시작하세요.', en: 'An integrated saju report, compatibility for two, tarot · hwatu · trump card readings, 64-hexagram decisions and past-life cards, dream readings with lucky numbers, feng shui and date selection — start in any of the six tabs.' },
  'hero.shortTarot': { ko: '타로·화투·트럼프', en: 'Tarot · Hwatu · Trump' },
  'hero.shortTarotSub': { ko: '타로 22 · 화투 48 · 트럼프 52', en: 'Tarot 22 · Hwatu 48 · Trump 52' },
  'hero.shortIching': { ko: '결단·전생', en: 'Decision · Past life' },
  'hero.shortIchingSub': { ko: '주역 64괘 동전점 · 전생 카드', en: '64 hexagrams · past-life card' },
  'hero.shortDream': { ko: '꿈·징조', en: 'Dreams · Omens' },
  'hero.shortDreamSub': { ko: '꿈해몽 104 · 행운 숫자 6개', en: '104 dreams · 6 lucky numbers' },
  'hero.shortFengshui': { ko: '풍수·택일', en: 'Feng shui · Dates' },
  'hero.shortFengshuiSub': { ko: '집 풍수 · 손 없는 날', en: 'Home feng shui · son-free days' },

  /* ---------- 타로·화투·트럼프 탭 ---------- */
  'tarot.title': { ko: '타로 · 화투 · 트럼프', en: 'Tarot · Hwatu · Trump' },
  'tarot.desc': { ko: '생년월일 입력 없이 바로! 타로 22장 · 화투 48장 · 트럼프 52장 — 위 세 갈래에서 카드를 눌러 오늘의 점을 봅니다.', en: 'No birth date needed — tarot 22, hwatu 48 and trump 52 cards: pick one of the three decks and tap a card for today’s reading.' },
  'tarot.deckAria': { ko: '카드 종류 선택', en: 'Choose a card deck' },
  'tarot.disclaimer': { ko: '타로·화투·트럼프 풀이는 전통 상징 기반 오락·참고용 콘텐츠입니다 (당첨·투자 보장 아님 · 의료·법률 자문 아님).', en: 'Tarot, hwatu and trump readings are traditional-symbol entertainment and reference content — no guarantee of winning or returns, and not medical or legal advice.' },

  'v28.deck.tarot': { ko: '타로', en: 'Tarot' },
  'v28.deck.hwatu': { ko: '화투점', en: 'Hwatu' },
  'v28.deck.trump': { ko: '트럼프', en: 'Trump' },

  'v28.hw.subAria': { ko: '화투점 종류', en: 'Hwatu spread' },
  'v28.hw.sub.pair': { ko: '오늘의 짝점 (2장)', en: 'Today’s pair (2 cards)' },
  'v28.hw.sub.four': { ko: '재물·인연·일·주의 (4장)', en: 'Wealth · Bond · Work · Caution (4)' },
  'v28.hw.drawPair': { ko: '오늘의 짝점 뽑기', en: 'Draw today’s pair' },
  'v28.hw.drawFour': { ko: '4장 펼치기', en: 'Lay out four cards' },
  'v28.hw.again': { ko: '다시 뽑기', en: 'Draw again' },
  'v28.hw.again2': { ko: '다시 뽑기', en: 'Draw again' },
  'v28.hw.disc': { ko: '화투점은 12달의 꽃과 계절 상징을 빌어 오늘의 마음가짐을 돌아보는 전통 민속 놀이 기반 오락 콘텐츠입니다 (도박·투자 권유 아님).', en: 'Hwatu readings are traditional folk-play entertainment that borrow the flowers and seasons of the twelve months to reflect on today’s mindset (not gambling or investment advice).' },

  'v28.tr.subAria': { ko: '트럼프점 종류', en: 'Trump card spread' },
  'v28.tr.sub.one': { ko: '오늘의 1장', en: 'Today’s single card' },
  'v28.tr.sub.four': { ko: '4장 펼침 (재물·인연·일·주의)', en: '4-card spread (wealth · bond · work · caution)' },
  'v28.tr.drawOne': { ko: '오늘의 카드 뽑기', en: 'Draw today’s card' },
  'v28.tr.drawFour': { ko: '4장 펼치기', en: 'Lay out four cards' },
  'v28.tr.again': { ko: '다시 뽑기', en: 'Draw again' },
  'v28.tr.again2': { ko: '다시 뽑기', en: 'Draw again' },
  'v28.tr.disc': { ko: '트럼프 카드점은 서양 플레잉 카드 52장의 문양·숫자 상징을 읽는 문화·오락 콘텐츠입니다 (도박·투자 권유 아님).', en: 'Trump card readings are cultural entertainment that read the suit and number symbols of a 52-card deck (not gambling or investment advice).' },

  /* ---------- 데이터 로딩 · 공용 페이월 ---------- */
  'v28.loading': { ko: '불러오는 중…', en: 'Loading…' },
  'v28.loadErr': { ko: '데이터를 불러오지 못했습니다. 연결을 확인해 주세요.', en: 'Could not load the data. Please check your connection.' },
  'v28.retry': { ko: '다시 시도', en: 'Try again' },
  'v28.pay.head': { ko: '상세 풀이 열기', en: 'Open the detailed reading' },
  'v28.pay.desc': { ko: '상세 조합 풀이와 맞춤 전략이 열립니다.', en: 'Opens the detailed combination readings and tailored strategy.' },
  'v28.pay.consent': { ko: '[필수] 개인정보 수집·이용 동의 (생년월일은 브라우저에서만 계산)', en: '[Required] Consent to collect and use personal data (birth dates are calculated only in your browser)' },
  'v28.pay.btn': { ko: '상세 풀이 보기', en: 'Open the detailed reading' },
  'v28.pay.rate': { ko: '단건 1,900원 · 월 구독 1,900원 · 연 구독 14,900원 — 구독·오너는 전 탭 전체 열람', en: '₩1,900 once · ₩1,900 a month · ₩14,900 a year — subscribers and owner unlock every tab' },
  'v28.lockNote': { ko: '상세 풀이는 단건 1,900원 · 구독 · 오너 모드에서 열립니다.', en: 'The full reading opens with a one-off payment, a subscription or owner mode.' },
  'v28.hubLink': { ko: '즐부허브 추천경매·강의 보기 →', en: 'See curated auctions & classes on Zlbu Hub →' },
  'v28.share.btn': { ko: '결과 공유하기', en: 'Share result' },
  'v28.share.copied': { ko: '공유 문구가 복사되었어요!', en: 'Share text copied!' },

  /* ---------- 결단·전생 탭 ---------- */
  'v28.ich.title': { ko: '결단·전생', en: 'Decision · Past life' },
  'v28.ich.desc': { ko: '동전 3개를 흔들어 64괘로 한 줄 결단을 묻고, 생년월일로 전생 기질 카드를 뽑습니다. 4문항·9문항 미니 체크도 바로.', en: 'Shake three coins for a one-line decision from the 64 hexagrams, draw a past-life card from your birth date, and try the 4- and 9-question mini checks.' },
  'v28.ich.coin.title': { ko: '주역 64괘 동전점', en: 'I Ching — 64 hexagrams coin toss' },
  'v28.ich.coin.tag': { ko: '질문 하나 · 1탭', en: 'One question · one tap' },
  'v28.ich.q.aria': { ko: '질문 유형 선택', en: 'Choose a question type' },
  'v28.ich.q.buy': { ko: '살까 / 말까', en: 'Buy / pass' },
  'v28.ich.q.contact': { ko: '연락 / 기다림', en: 'Reach out / wait' },
  'v28.ich.q.challenge': { ko: '도전 / 보류', en: 'Go / hold' },
  'v28.ich.toss': { ko: '동전 3개 흔들기', en: 'Shake three coins' },
  'v28.ich.coin.note': { ko: '동전 3개를 여섯 번 던져 효 6줄(괘)을 만듭니다. 앞면은 즐부(양), 뒷면은 ZLBU(음). 결과는 오락·참고용입니다.', en: 'Three coins are tossed to build the six lines of a hexagram. Front is Jubu (yang), back is ZLBU (yin). For entertainment and reference only.' },
  'v28.ich.meaningTag': { ko: '괘의 뜻', en: 'Meaning' },
  /* ---------- v2.9: 로그인 사용자 관상·손금 사진 선택 보관 / 1탭 삭제 ---------- */
  'photo.loginHint': { ko: '로그인하면 올린 사진과 판독 결과를 다른 기기에서도 그대로 불러올 수 있어요.', en: 'Log in and your photos and reading results follow you to any device.' },
  'vision.faceTitle': { ko: '관상 AI 자동 판독', en: 'Face — AI reading' },
  'vision.palmTitle': { ko: '손금 AI 자동 판독', en: 'Palm — AI reading' },
  'vision.analyzingFace': { ko: '관상 사진 특징을 자동 판독하는 중…', en: 'Reading your face photo…' },
  'vision.analyzingPalm': { ko: '손금 사진 특징을 자동 판독하는 중…', en: 'Reading your palm photo…' },
  'vision.again': { ko: '다시 올리기', en: 'Upload again' },
  'vision.remove': { ko: '삭제', en: 'Remove' },
  'vision.note': { ko: 'AI 자동 판독 · 전통 상법 DB 특징에 매칭된 결과 · 오락·참고용', en: 'AI reading · matched to the traditional trait DB · for entertainment and reference' },
  'vision.notDetected': { ko: '얼굴/손금이 잘 보이지 않아 다시 올려 주세요.', en: 'The face/palm is not clear in this photo. Please upload a bright, straight-on photo again.' },
  'vision.error': { ko: '사진을 판독하지 못했어요. 잠시 후 다시 올려 주세요.', en: 'Could not read the photo right now. Please try again in a moment.' },
  'photo.consent': { ko: '[선택] 내 계정에 관상·손금 사진 보관하기 — 체크하면 내 계정에 안전하게 보관해 다른 기기에서도 그대로 유지돼요', en: '[Optional] Keep my face & palm photos on my account — stored securely so they follow you to any device' },
  'photo.consentNote': { ko: '체크한 경우에만 내 계정에 비공개 보관 · 다른 기기에서도 복원 · 언제든 1탭 삭제', en: 'Stored privately on your account only when checked · restored on any device · delete in one tap anytime' },
  'photo.delete': { ko: '내 사진 바로 삭제', en: 'Delete my photos now' },
  'photo.deleted': { ko: '보관된 관상·손금 사진을 삭제했어요.', en: 'Your saved face & palm photos were deleted.' },
  'photo.saved': { ko: '내 계정에 사진과 판독 결과를 보관했어요.', en: 'Photos and reading results saved to your account.' },
  'photo.consentOn': { ko: '이제 올린 관상·손금 사진을 내 계정에 보관합니다.', en: 'Uploaded face & palm photos will now be kept on your account.' },
  'photo.consentOff': { ko: '사진 보관을 중단하고 계정에 저장된 사진을 지웠어요.', en: 'Photo storage turned off and saved photos deleted from your account.' },
  'photo.nothingSaved': { ko: '보관된 사진이 없어요.', en: 'No saved photos.' },
  /* ---------- v2.9: 방문자 배지 (즐부허브·trend 통일) ---------- */
  'visit.today': { ko: '오늘', en: 'Today' },
  'visit.total': { ko: '누적', en: 'Total' },
  'visit.aria': { ko: '방문자 수 · 통계', en: 'Visitor count · stats' },
  'visit.adminOnly': { ko: '관리자 전용 상세 통계입니다.', en: 'Detailed stats are for the administrator only.' },
  'photo.privacy': { ko: '사진을 올리면 AI가 관상·손금 특징을 자동 판독합니다. 판독을 위해 서버를 거쳐 구글 Gemini로 전송되며 판독 직후 저장하지 않아요. 로그인 후 아래 보관을 직접 선택한 경우에만 내 계정에 비공개로 보관합니다(1탭 삭제).', en: 'When you upload a photo, AI reads the face or palm traits automatically. It is sent via our server to Google Gemini for reading and is not stored afterwards. Only if you log in and opt in below is it kept privately on your account (delete in one tap).' },
  'faq.a4': { ko: '사진을 올리면 서버를 거쳐 구글 Gemini로 AI 자동 판독되며 판독 직후 저장하지 않습니다. 기본은 브라우저 메모리에서만 쓰이고 리포트 생성 직후 삭제되며, 로그인한 사용자가 [선택] 내 계정에 사진 보관을 직접 동의한 경우에만 내 계정(비공개 저장소)에 압축 보관됩니다. ‘내 사진 바로 삭제’ 1탭으로 언제든 지울 수 있습니다.', en: 'An uploaded photo goes via our server to Google Gemini for AI reading and is not stored afterwards. By default it is used in browser memory only and cleared right after the report; only if a logged-in user opts in to keep photos on their account is it kept compressed in a private account store. One tap on “Delete my photos now” removes it anytime.' },
  'v28.ich.prompt': { ko: '질문을 고르고 동전 3개를 흔들면, 64괘 중 하나로 오늘의 결단을 알려 드립니다.', en: 'Pick a question and shake three coins — one of the 64 hexagrams answers with today’s decision.' },
  'v28.ich.pl.title': { ko: '전생 기질 카드', en: 'Past-life temperament card' },
  'v28.ich.pl.tag': { ko: '조선시대 12종', en: '12 Joseon-era types' },
  'v28.ich.pl.share': { ko: '공유하기', en: 'Share' },
  'v28.ich.pl.edit': { ko: '생년월일 바꾸기', en: 'Change birth date' },
  'v28.ich.mini.title': { ko: '미니 자가체크', en: 'Mini self-checks' },
  'v28.ich.mini.tag': { ko: '4문항 · 9문항', en: '4 and 9 questions' },
  'v28.ich.mini.attach': { ko: '애착유형 4문항', en: 'Attachment 4 questions' },
  'v28.ich.mini.enn': { ko: '에니어그램 9문항', en: 'Enneagram 9 questions' },
  'v28.ich.disc': { ko: '전통 상징 기반 · 오락·참고용 (의료·투자 자문 아님)', en: 'Traditional symbolism · for entertainment and reference (not medical or investment advice)' },

  /* ---------- 꿈·징조 탭 ---------- */
  'v28.dr.title': { ko: '꿈·징조', en: 'Dreams · Omens' },
  'v28.dr.desc': { ko: '꿈을 문장으로 그대로 검색하세요(예: 친척의 죽음, 할머니가 돌아가신 꿈). 조사·동의어를 알아서 맞춰 길몽·흉몽과 어울리는 행운 숫자 6개를 바로 보여 줍니다. 오늘의 컬러·방위·피할 행동도 함께.', en: 'Type a dream in your own words (e.g. death of a relative, grandmother dying). It strips particles and matches synonyms to bring the reading and six lucky numbers at once, plus today’s colour, direction and what to skip.' },
  'v28.dr.search.title': { ko: '꿈해몽 1초 검색', en: 'Dream search in a second' },
  'v28.dr.search.tag': { ko: '104가지 꿈', en: '104 dreams' },
  'v28.dr.search.ph': { ko: '예: 친척의 죽음, 할머니가 돌아가신 꿈, 돼지', en: 'e.g. death of a relative, pig, exam' },
  'v28.dr.search.aria': { ko: '꿈 검색', en: 'Search dreams' },
  'v28.dr.search.btn': { ko: '찾기', en: 'Search' },
  'v28.dr.num.title': { ko: '행운 숫자 6개 (1~45)', en: 'Six lucky numbers (1–45)' },
  'v28.dr.num.sub': { ko: '고른 꿈의 숫자를 먼저 담고, 오늘 날짜와 내 사주 오행 숫자로 6개를 맞춥니다.', en: 'The chosen dream’s numbers go in first, then today’s date and your day-master element numbers fill the set to six.' },
  'v28.dr.num.reshuffle': { ko: '다시 조합', en: 'Reshuffle' },
  'v28.dr.num.pick': { ko: '꿈 고르기', en: 'Pick a dream' },
  'v28.dr.num.warn': { ko: '당첨을 보장하지 않는 오락·참고용입니다.', en: 'For entertainment and reference only — no guarantee of winning.' },
  'v28.dr.fun.line': { ko: '혹시 이 번호로 당첨되거나 좋은 날 잡아서 결혼하시면, 커피 한 잔·청첩장은 꼭 보내 주세요 ☕💌', en: 'If these numbers ever bring you a win or help pick your wedding date, send us a coffee or an invite! ☕💌' },
  'v28.dr.fun.note': { ko: '재미·참고용 · 당첨·결과 보장 아님', en: 'For fun only · No guarantees' },
  'v28.dr.omen.title': { ko: '오늘의 징조', en: 'Today’s omens' },
  'v28.dr.disc': { ko: '전통 상징 기반 · 오락·참고용 (당첨·수익 보장 아님)', en: 'Traditional symbolism · for entertainment and reference (no guarantee of winning or returns)' },

  /* ---------- 풍수·택일 탭 ---------- */
  'v28.fs.title': { ko: '풍수·택일', en: 'Feng shui · Dates' },
  'v28.fs.desc': { ko: '내 사주 오행에 맞는 집 방향·층수·색을 고르고, 실제 음력으로 계산한 손 없는 날과 개인 길일을 확인하세요.', en: 'Find the home direction, floor and colours that suit your saju element, and check son-free days and personal good dates from the real lunar calendar.' },
  'v28.fs.home.title': { ko: '내 사주 × 집 풍수', en: 'My saju × home feng shui' },
  'v28.fs.home.sub': { ko: '오행을 고르면(기본: 사주 탭의 용신) 맞는 방향·층수·색·배치를 한눈에 보여 줍니다.', en: 'Choose an element (default: your yong element from the Saju tab) to see the matching direction, floor, colours and placement at a glance.' },
  'v28.fs.el.aria': { ko: '오행 선택', en: 'Choose an element' },
  'v28.fs.date.title': { ko: '손 없는 날 · 개인 길일', en: 'Son-free days · personal good dates' },
  'v28.fs.date.tag': { ko: '2024~2036 음력', en: 'Lunar 2024–2036' },
  'v28.fs.purpose.aria': { ko: '목적 선택', en: 'Choose a purpose' },
  'v28.fs.disc': { ko: '전통 풍수·택일 기반 · 문화적 참고용 (투자 권유·수익 보장 아님)', en: 'Traditional feng shui and date selection · cultural reference (not investment advice or a guarantee of returns)' },

  /* ---------- GEO · FAQ 갱신 (정적 #about · JSON-LD 와 동일 문구) ---------- */
  'geo.aboutLead': { ko: 'FateLens(페이트 렌즈)는 사주·궁합·타로·화투점 48장·트럼프 카드점 52장·주역 64괘 결단·전생 기질 카드·꿈해몽 104개와 행운 숫자 6개·풍수와 음력 손 없는 날을 한 곳에서 바로 체험하는 무료 운세 웹앱입니다. 홈 탭은 사주 · 궁합 · 타로·화투·트럼프 · 결단·전생 · 꿈·징조 · 풍수·택일 6개이며, 유료 상세 풀이는 단건 1,900원(EN $1.99), 월 구독 1,900원·연 구독 14,900원이고 구독·오너는 전 탭 올패스입니다. 얼굴·손금 사진은 AI 판독 후 저장하지 않으며, 로그인 후 직접 선택한 경우에만 계정에 비공개 보관합니다.', en: 'FateLens is a free web app for saju, compatibility, tarot · hwatu (48 cards) · trump card readings (52 cards), I Ching decisions over the 64 hexagrams, past-life temperament cards, a 104-dream dictionary with six lucky numbers, feng shui and lunar son-free days — all in one place. The six home tabs are Saju · Compatibility · Tarot · Hwatu · Trump · Decision · Past life · Dreams · Omens · Feng shui · Dates. The detailed readings cost ₩1,900 once (about $1.99) or ₩1,900 a month / ₩14,900 a year; subscribers and the owner unlock every tab. Photos are not kept after AI reading and are stored privately on your account only if you opt in after logging in.' },
  'geo.feat1': { ko: '사주 원국·신강약·용신·합충형, 10년 대운 타임라인, 2026~2030 5개년 세운과 월간·연간 운세', en: 'Four Pillars chart, strength, yong element and relations, a 10-year luck-cycle timeline, the 2026–2030 five-year flow and monthly · annual readings' },
  'geo.feat2': { ko: '별자리 12궁 × 사주 × MBTI 16유형 교차 해석과 AI 시대 레버리지·대체 노출 점수', en: 'Zodiac 12 signs × saju × 16 MBTI types, with AI-era leverage and routine-replacement exposure scores' },
  'geo.feat3': { ko: '타로·화투·트럼프 탭 — 타로 메이저 아르카나 22장(오늘의 1장·3장 스프레드), 화투점 48장(오늘의 짝점 2장, 재물·인연·일·주의 4장, 고도리·홍단·청단·초단·삼광 조합), 트럼프 카드점 52장(오늘의 1장, 4장 펼침, 빨강·검정 비율·같은 숫자 짝 조합)', en: 'Tarot · Hwatu · Trump tab — tarot Major Arcana 22 (one card today, 3-card spread), hwatu 48 cards (today’s pair of 2, wealth · bond · work · caution 4-card spread, godori · hongdan · cheongdan · chodan · samgwang combinations), trump card reading 52 cards (one card today, 4-card spread, red–black ratio and same-rank pairs)' },
  'geo.feat4': { ko: '결단·전생 탭 — 주역 64괘 동전점(살까/말까·연락/기다림·도전/보류 한 줄 결단), 조선시대 전생 기질 카드 12종, 애착유형 4문항·에니어그램 9문항 미니 자가체크', en: 'Decision · Past life tab — I Ching 64-hexagram coin toss (one-line decision for buy/pass, reach out/wait, go/hold), 12 Joseon-era past-life temperament cards, attachment 4-question and Enneagram 9-question mini self-checks' },
  'geo.feat5': { ko: '꿈·징조 탭 — 자연어 스마트 꿈해몽 검색(104항목·키워드 525개, 조사·동의어 처리·즉시 결과·유사 꿈 풀이), 길몽·반길반흉·흉몽 배지, 꿈과 어울리는 행운 숫자 6개(1~45) 자동 매칭과 다시 조합, 오늘의 컬러·숫자·방위·피할 행동', en: 'Dreams · Omens tab — natural-language smart dream search (104 dreams, 525 keywords, particle & synonym handling, instant results, closest-theme fallback), auspicious · mixed · ominous badges, six lucky numbers (1–45) matched to the dream with reshuffle, today’s colour, numbers, direction and what to skip' },
  'geo.feat6': { ko: '풍수·택일 탭 — 용신 오행별 집 방향·층수·색·배치·소품 풍수, 실제 음력 표(2024~2036) 기반 손 없는 날(음력 9·10·19·20·29·30일)과 개인 길일 점수, 이사·매매계약·경매입찰·개업 3줄 체크리스트', en: 'Feng shui · Dates tab — home direction, floor, colours and placement for your yong element; son-free days (lunar 9·10·19·20·29·30) and a personal date score from a real lunar table (2024–2036); 3-line checklists for moving, sale contract, auction bid and opening' },
  'geo.feat7': { ko: '궁합 탭 — 두 사람의 이름·생년월일·성별·관계 유형(연인·부부·동업·가족)으로 사주 오행 상생상극, 일지 합충, 별자리 원소 케미와 핵심 3줄(재물·관계·주의점)', en: 'Compatibility tab — two people’s names, birth dates, gender and relationship type (lovers, spouses, partners, family) for element flow, day-branch combine-clash, zodiac chemistry and three key lines (wealth · bond · caution)' },
  'geo.feat8': { ko: '재물 영역의 부동산 · 경매 · 공매 궁합 — 일반매매·경매·공매·분양·재개발·임대수익 유형별 적합도와 입찰·계약·매도 유리 시기, 피할 함정', en: 'Property · auction · public-sale fit inside the wealth area — fit scores for general sale, auction/public sale, pre-sale/redevelopment and rental income, favourable timing for bids, contracts and sales, and pitfalls' },
  'geo.feat9': { ko: '한글 이름 성명학(발음오행)과 관상 16·손금 16특징 AI 자동 판독, 성경·사서(논어·맹자·대학·중용) 한 문장, 실행 체크리스트, 1080×1350 결과지 PNG 저장', en: 'Korean name sound-element reading, an AI reading from 16 face + 16 palm features, a line from the Bible and the classics (Analects · Mencius · Great Learning · Mean), an action checklist and a 1080×1350 PNG result card' },
  'geo.feat10': { ko: '상단 홈 화면에 설치·공유 버튼과 사주 / 궁합 / 타로·화투·트럼프 / 결단·전생 / 꿈·징조 / 풍수·택일 6개 홈 탭', en: 'Home-screen install and share buttons on top, and six home tabs: Saju / Compatibility / Tarot · Hwatu · Trump / Decision · Past life / Dreams · Omens / Feng shui · Dates' },
  'geo.feat11': { ko: '모든 탭 무료 체험 — 핵심 결과와 1줄 미리보기는 무료, 상세 조합 풀이·맞춤 전략·4장 전체 해석은 단건 1,900원 또는 구독·오너 올패스', en: 'Every tab is free to try — the core result and a one-line preview are free; detailed combination readings, tailored strategy and the full four-card reading open with ₩1,900 once or the subscription/owner all-pass' },
  'geo.feat12': { ko: '전문 용어 [?] 버튼 — 삼광·고도리·홍단·청단·초단·쌍피·건위천·효·손 없는 날·용신·소원 카드·스페이드 A 등을 쉬운 말로 풀어 주는 팝업', en: 'A [?] button on technical terms — samgwang, godori, hongdan, cheongdan, chodan, double-pi, Geonwi-cheon (Qian), yao lines, son-free day, yong element, wish card, Ace of Spades — explained in plain words in a pop-up' },
  'geo.t1r2c1': { ko: '6개 탭 기본 체험 · 핵심 결과 · 1줄 미리보기', en: 'Six tabs — free core result and one-line preview' },
  'geo.t1r2c2': { ko: '상세 조합 풀이 · 맞춤 전략 · 4장 전체 해석 · 약 3,000자 정밀 총평 (단건은 그 리포트, 구독·오너는 전 탭 올패스)', en: 'Detailed combination readings · tailored strategy · full four-card reading · about 3,000-character synthesis (one-off unlocks that report; subscription/owner unlocks every tab)' },
  'geo.t2r2c2': { ko: '전 탭 올패스 — 모든 탭의 상세 풀이·오늘의 상세 운세·월간/연간 업데이트', en: 'All-tab pass — detailed readings in every tab, daily detailed fortune, monthly/yearly updates' },
  'geo.t2r2c3': { ko: '1년 내내 전 탭 올패스로 볼 때', en: 'Reading all year with the all-tab pass' },
  'faq.a2': { ko: '무료입니다. 6개 탭(사주·궁합·타로·화투·트럼프·결단·전생·꿈·징조·풍수·택일)의 기본 체험과 핵심 결과, 1줄 미리보기는 모두 무료입니다. 상세 조합 풀이·맞춤 전략·4장 전체 해석과 유료 상세 총평은 단건 1,900원, 월 구독 1,900원, 연 구독 14,900원(약 35% 할인)이며 구독과 오너는 전 탭이 100% 열립니다. 결제는 페이앱 원화 결제(국내 카드)로 진행됩니다.', en: 'Yes — it is free. The core experience and results plus one-line previews are free across all six tabs (Saju · Compatibility · Tarot · Hwatu · Trump · Decision · Past life · Dreams · Omens · Feng shui · Dates). Detailed combination readings, tailored strategy, the full four-card reading and the paid in-depth synthesis are ₩1,900 once, ₩1,900 a month or ₩14,900 a year (about 35% off); subscribers and the owner unlock every tab 100%. Payment runs through PayApp in KRW (Korean cards).' },
  'faq.a5': { ko: '사주 탭은 총평·일간·월간·연간 4개 탭에 총 17개 섹션이 들어 있습니다. 총평은 재물→관계→특이사항 요약과 사주 원국·신강약·합충형, 별자리×사주×MBTI, 10년 대운, 과거 주요 사건, 타로 3장, 관상·손금 AI 자동 판독, 성명학(이름 입력 시), AI 시대 포지션, 예언 아카이브, 성경·사서삼경 조언, 체크리스트, 유료 상세 총평까지 다루고, 일간은 오늘의 운세와 시간대별 포인트, 월간은 12개월 흐름, 연간은 2026~2030 5개년 세운과 연도별 전략을 담습니다.', en: 'The Saju tab holds 17 sections across four tabs — Overview, Daily, Monthly and Yearly. Overview covers the wealth → relationships → notes summary, the Four Pillars chart with strength and relations, zodiac × saju × MBTI, the 10-year luck cycle, past turning points, 3 tarot cards, a face & palm AI reading, Korean name reading (if a name is entered), the AI-era position, the prophecy archive, a line from the Bible and the classics, a checklist and the paid in-depth synthesis. Daily shows today’s fortune with hour-by-hour notes, Monthly the 12-month flow, and Yearly the 2026–2030 flow and strategy.' },
  'faq.q6': { ko: '타로·화투·트럼프 카드는 어떻게 뽑나요?', en: 'How do I draw the tarot, hwatu and trump cards?' },
  'faq.a6': { ko: '타로·화투·트럼프 탭 위쪽 세그먼트에서 카드 종류를 고릅니다. 타로는 메이저 아르카나 22장에서 오늘의 1장 점괘카드 또는 과거·현재·미래 3장 스프레드를, 화투점은 48장에서 오늘의 짝점(2장) 또는 재물·인연·일·주의 4장 펼침을, 트럼프 카드점은 52장에서 오늘의 1장 또는 4장 펼침을 뽑습니다. 각각 정·역방향이나 조합(고도리·홍단·청단·초단·삼광, 빨강·검정 비율, 같은 숫자 짝)까지 해석합니다.', en: 'Choose the deck in the segmented control at the top of the Tarot · Hwatu · Trump tab. Tarot draws one card today or a past · present · future 3-card spread from the 22 Major Arcana; Hwatu draws today’s pair (2 cards) or the wealth · bond · work · caution 4-card spread from 48 cards; Trump draws one card today or a 4-card spread from 52 cards. Readings cover upright/reversed cards and combinations (godori · hongdan · cheongdan · chodan · samgwang, red–black ratio, same-rank pairs).' },
  'faq.q7': { ko: '무료와 유료 상세 풀이의 차이는 무엇인가요?', en: 'What is the difference between the free and the paid detailed reading?' },
  'faq.a7': { ko: '무료는 6개 탭의 기본 체험·핵심 결과·1줄 미리보기를 모두 보여 줍니다. 유료(단건 1,900원, 구독·오너는 전 탭 올패스)는 상세 조합 풀이, 4장 전체 해석, 재물·인연·주의 상세, 맞춤 전략, 전생·애착·에니어그램 상세, 오늘의 징조 상세, 개인 길일 점수와 Top 5 날짜, 그리고 사주 탭의 약 3,000자 정밀 총평(7축 교차 모듈 5개·2026~2030 월별 행동 로드맵)을 엽니다.', en: 'The free tier shows the core experience, core results and a one-line preview of every tab. The paid tier (₩1,900 once; subscribers and the owner get the all-tab pass) opens detailed combination readings, the full four-card reading, wealth · bond · caution detail, tailored strategy, past-life · attachment · Enneagram detail, today’s omen detail, personal date scores and a top-5 date list, plus the Saju tab’s ~3,000-character synthesis (5 crossed modules · 2026–2030 monthly roadmap).' },
  'faq.a8': { ko: '한 탭의 결과 하나를 깊게 볼 때는 단건 1,900원(그 리포트만 열림)이면 충분합니다. 6개 탭의 상세 풀이를 모두 열고 매일의 운세·업데이트가 필요하면 월 구독 1,900원, 1년 내내 쓰면 연 구독 14,900원(월 구독 대비 약 35% 할인)이 유리합니다. 구독과 오너는 모든 탭이 추가 결제 없이 100% 열립니다.', en: 'For one tab’s result in depth, ₩1,900 once (that report only) is enough. To open the detailed readings of all six tabs with daily fortune and updates, take the ₩1,900 monthly plan; for year-round use, ₩14,900 a year (about 35% off the monthly price) is better. Subscribers and the owner unlock every tab at 100% with no extra payment.' },
  'faq.q11': { ko: '화투점·트럼프 카드점·주역 동전점·꿈해몽·풍수·택일은 어떻게 보나요?', en: 'How do the hwatu, trump, I Ching, dream and feng shui · date readings work?' },
  'faq.a11': { ko: '결단·전생 탭은 주역 64괘 동전점(살까/말까·연락/기다림·도전/보류 한 줄 결단), 조선시대 전생 기질 카드 12종, 애착유형 4문항·에니어그램 9문항 미니 자가체크를 제공합니다. 꿈·징조 탭은 꿈해몽 104항목(키워드 525개) 자연어 스마트 검색(조사·동의어 처리, 입력 즉시 결과·유사 꿈 풀이), 길몽·반길반흉·흉몽 배지, 꿈과 어울리는 행운 숫자 6개(1~45) 자동 매칭과 다시 조합, 오늘의 컬러·숫자·방위·피할 행동을 보여 줍니다. 풍수·택일 탭은 용신 오행별 집 방향·층수·색·배치·소품과 실제 음력 표(2024~2036)로 계산한 손 없는 날·개인 길일 점수, 이사·매매계약·경매입찰·개업 체크리스트를 제공합니다. 모두 전통 상징 기반 오락·참고용이며 투자·당첨·수익을 보장하지 않습니다.', en: 'The Decision · Past life tab offers an I Ching 64-hexagram coin toss (one-line decision for buy/pass · reach out/wait · go/hold), 12 Joseon-era past-life temperament cards and attachment 4-question · Enneagram 9-question mini self-checks. The Dreams · Omens tab offers natural-language smart search of 104 dreams (525 keywords, particle and synonym handling, instant results with a closest-theme fallback), auspicious/mixed/ominous badges, six lucky numbers (1–45) matched to the dream with reshuffle, and today’s colour, numbers, direction and what to skip. The Feng shui · Dates tab offers home direction, floor, colours and placement for your yong element, son-free days and personal date scores from a real lunar table (2024–2036), and checklists for moving, sale contracts, auction bids and openings. All are traditional-symbol entertainment and reference — no guarantee of investment, winning or returns.' },
  'faq.q12': { ko: '구독하면 무엇이 열리나요?', en: 'What does a subscription unlock?' },
  'faq.a12': { ko: '월 구독 1,900원 또는 연 구독 14,900원이면 6개 탭(사주·궁합·타로·화투·트럼프·결단·전생·꿈·징조·풍수·택일)의 상세 풀이가 추가 결제 없이 100% 열립니다. 단건 1,900원은 결제한 그 리포트만, 구독과 오너는 전 탭 올패스입니다. 해석은 전통 상징 기반 오락·참고용이며 의료·투자·법률 자문이 아닙니다.', en: 'The ₩1,900 monthly or ₩14,900 yearly plan unlocks the detailed readings of all six tabs (Saju · Compatibility · Tarot · Hwatu · Trump · Decision · Past life · Dreams · Omens · Feng shui · Dates) at 100% with no extra payment. The ₩1,900 one-off opens only the report purchased; the subscription and the owner get the all-tab pass. Readings are traditional-symbol entertainment and reference, not medical, investment or legal advice.' }
});


/* ============================================================
   FateLens v2.0 — wisdom quotes, prophecy archive, reading-db subset
   (reading-db subset derived from research/reading-db.json — 16 face + 16 palm)
   ============================================================ */

const WISDOM = {
  general: {
    bibleRef: { ko: '잠언 16장 9절', en: 'Proverbs 16:9' },
    bible: { ko: '사람이 마음으로 자기의 길을 계획할지라도 그의 걸음을 인도하시는 이는 여호와시니라.', en: 'A man\'s heart plans his course, but the LORD directs his steps.' },
    bibleNote: { ko: '치밀하게 계획하되 통제할 수 없는 변수는 내려놓을 때 마음이 단단해집니다.', en: 'Plan carefully, and let go of variables you cannot control; that is when the mind grows firm.' },
    classicRef: { ko: '중용(中庸) 제20장', en: 'Doctrine of the Mean, ch. 20' },
    classic: { ko: '널리 배우고, 깊이 묻고, 신중히 생각하며, 밝게 분별하고, 독실히 행하라. (博學之 審問之 愼思之 明辨之 篤行之)', en: 'Study it extensively, inquire into it accurately, think over it carefully, sift it clearly, and practice it earnestly.' },
    classicNote: { ko: '지금 필요한 건 더 많은 정보가 아니라 분별한 하나를 끝까지 실행하는 힘입니다.', en: 'What you need now is not more information but the strength to carry one clear judgement through to the end.' },
    sishu: [
      { book: { ko: '논어', en: 'Analects' }, ref: { ko: '학이 제1장', en: 'Xue Er 1' }, quote: { ko: '배우고 때때로 익히면 또한 기쁘지 아니한가. (學而時習之 不亦說乎)', en: 'To learn, and at due times to practise what one has learned — is that not a pleasure?' }, note: { ko: '반복해서 몸에 익히는 시간이 지금 흐름을 여는 가장 확실한 방법입니다.', en: 'Time spent practising until it becomes second nature is the surest way to open the present flow.' } },
      { book: { ko: '맹자', en: 'Mencius' }, ref: { ko: '이루 상', en: 'Li Lou I' }, quote: { ko: '행하여 얻지 못함이 있으면 모두 자신에게서 구하라. (行有不得者 皆反求諸己)', en: 'When your actions do not meet with success, seek the cause in yourself in every case.' }, note: { ko: '결과가 안 풀릴수록 조건 탓보다 내 순서와 태도를 먼저 돌아봅니다.', en: 'When results stall, check your own order and attitude before blaming conditions.' } },
      { book: { ko: '대학', en: 'Great Learning' }, ref: { ko: '전 1장', en: 'Commentary ch. 1' }, quote: { ko: '그칠 바를 안 연후에 정함이 있으니, 정한 연후에 고요할 수 있다. (知止而后有定 定而后能靜)', en: 'Only after knowing where to stop can one be settled; only when settled can one be calm.' }, note: { ko: '멈출 선을 정하면 마음이 흔들리지 않고 하루의 리듬이 잡힙니다.', en: 'Fixing where to stop keeps the mind steady and sets the rhythm of the day.' } },
      { book: { ko: '중용', en: 'Doctrine of the Mean' }, ref: { ko: '제20장', en: 'Ch. 20' }, quote: { ko: '널리 배우고, 깊이 묻고, 신중히 생각하며, 밝게 분별하고, 독실히 행하라. (博學之 審問之 慎思之 明辨之 篤行之)', en: 'Study it extensively, inquire into it accurately, think over it carefully, sift it clearly, and practice it earnestly.' }, note: { ko: '지금 필요한 건 더 많은 정보가 아니라 분별한 하나를 끝까지 실행하는 힘입니다.', en: 'What you need now is not more information but the strength to carry one clear judgement through to the end.' } }
    ],
    extra: { book: { ko: '시경', en: 'Book of Songs' }, ref: { ko: '소아 소민', en: 'Minor Odes · Xiao Min' }, quote: { ko: '전전긍긍하기를 깊은 연못에 임하듯, 얇은 얼음을 밟듯 하라. (戰戰兢兢 如臨深淵 如履薄冰)', en: 'Trembling and cautious, as if on the brink of a deep abyss, as if treading on thin ice.' }, note: { ko: '변동이 큰 시기일수록 조심과 절제가 오래 남는 복을 지킵니다.', en: 'In times of great change, caution and restraint preserve the fortune that lasts.' } }
  },
  wealth: {
    bibleRef: { ko: '전도서 11장 2절', en: 'Ecclesiastes 11:2' },
    bible: { ko: '일곱에게나 여덟에게 나눠 줄지어다 무슨 재앙이 땅에 임할는지 네가 알지 못함이니라.', en: 'Give a portion to seven, yes, even to eight; for you do not know what evil will come on the earth.' },
    bibleNote: { ko: '한곳에 과하게 쏠린 고정비와 위험을 나누는 것이 긴 싸움에서 이기는 길입니다.', en: 'Dividing fixed costs and risk that pile on one spot is how you win the long game.' },
    classicRef: { ko: '논어(論語) 이인(里仁)', en: 'Analects · Li Ren' },
    classic: { ko: '군자는 의(義)에 밝고, 소인은 눈앞의 이익(利)에만 밝다. (君子喩於義 小人喩於利)', en: 'The superior man is clear about what is right; the petty man is clear only about gain.' },
    classicNote: { ko: '단기 요행보다 신뢰가 남는 구조가 결국 더 큰 현금흐름으로 돌아옵니다.', en: 'A structure that leaves trust behind returns more cash flow in the end than short-term luck.' },
    sishu: [
      { book: { ko: '논어', en: 'Analects' }, ref: { ko: '이인', en: 'Li Ren' }, quote: { ko: '군자는 의(義)에 밝고, 소인은 눈앞의 이익(利)에만 밝다. (君子喩於義 小人喩於利)', en: 'The superior man is clear about what is right; the petty man is clear only about gain.' }, note: { ko: '단기 요행보다 신뢰가 남는 구조가 결국 더 큰 현금흐름으로 돌아옵니다.', en: 'A structure that leaves trust behind returns more cash flow in the end than short-term luck.' } },
      { book: { ko: '맹자', en: 'Mencius' }, ref: { ko: '공손추 상', en: 'Gongsun Chou I' }, quote: { ko: '어진 사람은 활쏘기와 같아서 자세를 바로잡은 뒤에 쏘고, 맞히지 못해도 이긴 이를 원망하지 않는다. (仁者如射 射者正己而後發 發而不中 不怨勝己者 反求諸己而已矣)', en: 'The benevolent are like archers: they set themselves right before shooting, and if they miss they do not blame those who win, but seek it in themselves.' }, note: { ko: '단가·조건을 먼저 바로 세우고, 안 되면 남의 성공이 아니라 내 구조를 돌아봅니다.', en: 'Set price and terms straight first; if it fails, examine your own structure rather than the winner.' } },
      { book: { ko: '대학', en: 'Great Learning' }, ref: { ko: '전 10장', en: 'Commentary ch. 10' }, quote: { ko: '재산을 내는 데 큰 이치가 있다. 생산하는 이가 많고 쓰는 이가 적으며, 하는 일은 빠르고 쓰는 데는 넉넉하면 재물이 항상 족하다. (生財有大道 生之者衆 食之者寡 為之者疾 用之者舒 則財恒足矣)', en: 'There is a great way to produce wealth: many produce, few consume, the work is swift and the spending unhurried — then wealth is always sufficient.' }, note: { ko: '현금이 도는 속도와 고정비의 크기를 관리하는 일이 곧 재물의 핵심입니다.', en: 'Managing the speed of cash turnover and the size of fixed costs is the core of wealth.' } },
      { book: { ko: '중용', en: 'Doctrine of the Mean' }, ref: { ko: '제20장', en: 'Ch. 20' }, quote: { ko: '모든 일은 미리 준비하면 서고, 미리 준비하지 않으면 폐한다. (凡事豫則立 不豫則廢)', en: 'In all affairs, preparation brings success and lack of preparation brings failure.' }, note: { ko: '예비비와 출구 계획을 먼저 정해 두면 기회가 왔을 때 흔들리지 않습니다.', en: 'Set a reserve fund and an exit plan first, and you will not waver when opportunity arrives.' } }
    ],
    extra: { book: { ko: '역경', en: 'I Ching' }, ref: { ko: '곤괘 문언전', en: 'Kun hexagram · Wenyan commentary' }, quote: { ko: '선을 쌓는 집에는 반드시 남는 경사가 있다. (積善之家 必有餘慶)', en: 'A house that accumulates goodness is sure to have surplus blessings.' }, note: { ko: '평판과 신용은 가장 느리지만 가장 오래 남는 자산입니다.', en: 'Reputation and trust are the slowest but longest-lasting assets.' } }
  },
  love: {
    bibleRef: { ko: '잠언 17장 17절', en: 'Proverbs 17:17' },
    bible: { ko: '친구는 사랑이 끊어지지 아니하고 형제는 위급한 때를 위하여 났느니라.', en: 'A friend loves at all times, and a brother is born for adversity.' },
    bibleNote: { ko: '평소 말 많은 사람보다 어려울 때 선을 지키는 사람이 진짜 인연입니다.', en: 'The real bond is the one who keeps the line when things are hard, not the loudest in easy times.' },
    classicRef: { ko: '맹자(孟子) 공손추 하', en: 'Mencius · Gongsun Chou II' },
    classic: { ko: '하늘의 때는 땅의 이로움만 못하고, 땅의 이로움은 사람의 화합만 못하다. (天時不如地利 地利不如人和)', en: 'Timing is not equal to advantage of place, and advantage of place is not equal to harmony among people.' },
    classicNote: { ko: '시기와 조건이 맞아도 역할과 신뢰가 어긋나지 않는 파트너가 마지막 승부를 가릅니다.', en: 'Even with right timing and conditions, the partner whose roles and trust align decides the last match.' },
    sishu: [
      { book: { ko: '논어', en: 'Analects' }, ref: { ko: '이인', en: 'Li Ren' }, quote: { ko: '덕은 외롭지 않으니 반드시 이웃이 있다. (德不孤 必有鄰)', en: 'Virtue is never solitary; it always has neighbours.' }, note: { ko: '진심과 태도가 한결같으면 나를 알아보는 사람이 결국 가까이 남습니다.', en: 'When sincerity and conduct stay constant, those who recognise you end up close by.' } },
      { book: { ko: '맹자', en: 'Mencius' }, ref: { ko: '공손추 하', en: 'Gongsun Chou II' }, quote: { ko: '하늘의 때는 땅의 이로움만 못하고, 땅의 이로움은 사람의 화합만 못하다. (天時不如地利 地利不如人和)', en: 'Timing is not equal to advantage of place, and advantage of place is not equal to harmony among people.' }, note: { ko: '시기와 조건이 맞아도 역할과 신뢰가 어긋나지 않는 파트너가 마지막 승부를 가릅니다.', en: 'Even with right timing and conditions, the partner whose roles and trust align decides the last match.' } },
      { book: { ko: '대학', en: 'Great Learning' }, ref: { ko: '전 10장', en: 'Commentary ch. 10' }, quote: { ko: '윗사람에게서 싫은 것을 아랫사람에게 쓰지 말며, 앞사람에게서 싫은 것을 뒷사람에게 쓰지 말라. (所惡於上 毋以使下)', en: 'What you dislike in those above you, do not employ toward those below you.' }, note: { ko: '내가 겪기 싫은 것을 남에게 쓰지 않는 태도가 관계의 기본선입니다.', en: 'Not doing to others what you dislike done to you is the baseline of every bond.' } },
      { book: { ko: '중용', en: 'Doctrine of the Mean' }, ref: { ko: '제10장', en: 'Ch. 10' }, quote: { ko: '군자는 화합하되 흐름에 휩쓸리지 않고, 소인은 휩쓸리되 화합하지 못한다. (君子和而不流 小人流而不和)', en: 'The superior man is harmonious but does not drift; the petty man drifts and is not harmonious.' }, note: { ko: '관계에서 분위기에 휩쓸리지 않고 내 중심과 선을 지키는 것이 오래가는 비결입니다.', en: 'Keeping your centre and boundaries without being swept along is how bonds last.' } }
    ],
    extra: { book: { ko: '시경', en: 'Book of Songs' }, ref: { ko: '위풍 목과', en: 'Wey · Mu Gua' }, quote: { ko: '내게 목도를 던져 주면 나는 옥으로 보답한다. (投我以木桃 報之以瓊瑤)', en: 'She throws me a wood peach; I return it with a precious jade.' }, note: { ko: '받은 호의에 더 큰 정성을 돌려줄 때 인연이 깊어집니다.', en: 'A bond deepens when kindness received is returned with greater care.' } }
  },
  work: {
    bibleRef: { ko: '시편 37편 5절', en: 'Psalm 37:5' },
    bible: { ko: '네 길을 여호와께 맡기라 그를 의지하면 그가 이루시고.', en: 'Commit your way to the LORD; trust also in him, and he will do this.' },
    bibleNote: { ko: '묵은 장을 닫는 두려움 속에서 방향을 고정하고 한 걸음씩 내디딜 때 길이 열립니다.', en: 'The road opens when you fix your direction and step forward one pace at a time, even amid the fear of closing an old chapter.' },
    classicRef: { ko: '대학(大學) 경(經) 1장', en: 'Great Learning, ch. 1' },
    classic: { ko: '사물에는 근본과 말단이 있고, 일에는 끝과 시작이 있다. 먼저 할 것과 나중 할 것을 알면 도에 가까워진다. (物有本末 事有終始)', en: 'Things have their root and their branches; affairs have their end and their beginning. To know what comes first and what comes last is to be near the Way.' },
    classicNote: { ko: '한꺼번에 다 고치려 하지 말고, 가장 먼저 매듭지어야 할 한 가지부터 정리하세요.', en: 'Do not try to fix everything at once; settle first the one thing that must be tied off before all else.' },
    sishu: [
      { book: { ko: '논어', en: 'Analects' }, ref: { ko: '위령공', en: 'Wei Ling Gong' }, quote: { ko: '장인이 일을 잘하려면 반드시 먼저 그 연장을 날카롭게 한다. (工欲善其事 必先利其器)', en: 'A craftsman who would do his work well must first sharpen his tools.' }, note: { ko: '전환기일수록 새 도구·기술·자동화를 먼저 익혀 두는 사람이 이깁니다.', en: 'In a transition, whoever learns new tools, skills and automation first wins.' } },
      { book: { ko: '맹자', en: 'Mencius' }, ref: { ko: '고자 하', en: 'Gaozi II' }, quote: { ko: '하늘이 장차 큰 임무를 이 사람에게 내리려 할 때는 반드시 먼저 그 마음을 괴롭히고 근골을 수고롭게 한다. (天將降大任於是人也 必先苦其心志 勞其筋骨)', en: 'When Heaven is about to confer a great responsibility on a person, it first exercises the mind with suffering and the sinews with toil.' }, note: { ko: '지금의 시련은 더 큰 역할을 감당할 근육을 만드는 과정입니다.', en: 'The present trial is the making of the muscle to carry a larger role.' } },
      { book: { ko: '대학', en: 'Great Learning' }, ref: { ko: '경 1장', en: 'Classic ch. 1' }, quote: { ko: '사물에는 근본과 말단이 있고, 일에는 끝과 시작이 있다. 먼저 할 것과 나중 할 것을 알면 도에 가까워진다. (物有本末 事有終始 知所先後 則近道矣)', en: 'Things have their root and their branches; affairs have their end and their beginning. To know what comes first and what comes last is to be near the Way.' }, note: { ko: '한꺼번에 다 고치려 하지 말고, 가장 먼저 매듭지어야 할 한 가지부터 정리하세요.', en: 'Do not try to fix everything at once; settle first the one thing that must be tied off before all else.' } },
      { book: { ko: '중용', en: 'Doctrine of the Mean' }, ref: { ko: '제15장', en: 'Ch. 15' }, quote: { ko: '높은 곳에 오르려면 반드시 낮은 데서부터 시작하고, 먼 곳에 가려면 반드시 가까운 데서부터 출발한다. (登高必自卑 行遠必自邇)', en: 'To climb high one must begin from the low; to travel far one must start from what is near.' }, note: { ko: '큰 전환은 오늘의 작은 실행 한 걸음에서 시작됩니다.', en: 'A great transition begins with one small step of execution today.' } }
    ],
    extra: { book: { ko: '서경', en: 'Book of Documents' }, ref: { ko: '대우모', en: 'Counsels of Yu' }, quote: { ko: '가득 차면 손해를 부르고 겸손하면 이익을 얻는다. (滿招損 謙受益 時乃天道)', en: 'Fullness invites loss; humility receives benefit — this is the constant way of Heaven.' }, note: { ko: '실력이 커질수록 자세를 낮추고 배우는 사람이 오래 갑니다.', en: 'The higher your ability, the lower your posture — that is who lasts.' } }
  }
};

const TOPIC_ORDER = ['general', 'wealth', 'love', 'work'];

const PROPHECY = [
  {
    title: { ko: '고전·동양 상징', en: 'Classical · Eastern symbolism' },
    src: { ko: '전통 역법 · 비결서', en: 'Traditional calendar · prophecy texts' },
    body: { ko: '병오(2026)의 뜨거운 변동기에는 묵은 체제가 흔들리고, 정미(2027)부터 자리를 다시 나누며 무신(2028) 이후 새 질서가 자리 잡는다는 해석이 전해집니다.', en: 'Readings circulated from old calendars describe 2026 (Byeong-O, fire) as a hot shift that shakes old structures, 2027 (Jeong-Mi) as redistributing seats, and 2028 (Mu-Sin) onward as a new order settling in.' }
  },
  {
    title: { ko: '2026~2027 · 전환기', en: '2026–2027 · Transition' },
    src: { ko: '서양 예언가 회자 구절', en: 'Circulated Western prophetic quotes' },
    body: { ko: '노스트라다무스·바바 반가 등의 이름에 빗댄 온라인 해석에서는 이 시기를 ‘기술 격차 확대·경제 구조 재편·기존 권위의 재정비’ 키워드로 자주 묶습니다. (직접 입증된 미래 예언 아님)', en: 'Online readings invoking names such as Nostradamus and Baba Vanga often tie this period to “widening tech gaps, economic restructuring and reshuffled authority”. (Not verified predictions.)' }
  },
  {
    title: { ko: '2028~2030 · 재편기', en: '2028–2030 · Reorganisation' },
    src: { ko: '종합 비교 해석', en: 'Comparative reading' },
    body: { ko: 'AI·에너지·지역 격차가 본격화되는 시기로 거론되는 만큼, 개인 사주의 5개년 세운 그래프에서 점수가 올라가는 해에 집중 투자하는 전략과 맞물려 읽으면 재미있습니다.', en: 'Often cited as the period when AI, energy and regional gaps widen — interesting to read alongside a strategy of concentrating effort on the years where your own five-year luck graph rises.' }
  }
];

const READING = {
  groups: {
    face: {
      samjeong: { ko: '삼정(三停) — 상·중·하정', en: 'Three Zones — upper · middle · lower' },
      owon: { ko: '오관(五官) — 눈썹·눈·코·입·귀', en: 'Five Officials — brows · eyes · nose · mouth · ears' },
      oak: { ko: '오악(五嶽) — 이마·광대·턱', en: 'Five Peaks — forehead · cheekbones · jaw' },
      hyeongguk: { ko: '형국(形局) — 얼굴형·대칭', en: 'Face Form — shape · symmetry' }
    },
    palm: {
      three_major: { ko: '삼대주선 — 생명선·두뇌선·감정선', en: 'Three Major Lines — life · head · heart' },
      auxiliary: { ko: '보조선 — 운명선·태양선·결혼선·이중 생명선', en: 'Auxiliary Lines — fate · sun · marriage · double life' },
      mount: { ko: '손의 구(丘) — 금성구·월구·목성구', en: 'Mounts — Venus · Moon · Jupiter' },
      form: { ko: '손의 형태 — 잔선·손가락 비율', en: 'Hand Form — fine lines · finger ratio' }
    }
  },
  face: [
    { code: 'FACE_TRI_PARTITE_BALANCED', group: 'samjeong', legacy: 'balanced', hanja: '三停平等',
      name: { ko: '삼정 균형', en: 'Balanced Three Zones' },
      short: { ko: '상·중·하정 비율이 고르면 초·중·말년의 기복이 적고 한결같이 이어진다고 봅니다.', en: 'Even proportions across the upper, middle and lower zones are read as steady fortune with fewer ups and downs across life.' } },
    { code: 'FACE_FOREHEAD_BROAD', group: 'samjeong', legacy: 'wide', hanja: '天庭開闊 · 官祿宮',
      name: { ko: '상정 발달 — 넓고 둥근 이마', en: 'Broad, Rounded Forehead' },
      short: { ko: '이마는 관록궁·남악으로, 넓고 밝고 둥글면 기획·통찰이 밝고 초년운과 윗사람의 도움이 크다고 봅니다.', en: 'The forehead is the “Career Palace”; broad, bright and rounded is read as keen planning, insight and strong support early in life.' } },
    { code: 'FACE_FOREHEAD_NARROW', group: 'samjeong', legacy: '', hanja: '天庭窄陷',
      name: { ko: '좁거나 낮은 이마', en: 'Narrow or Low Forehead' },
      short: { ko: '초년 환경이 고되거나 스스로 일찍 고민을 짊어지는 대신, 몸으로 부딪혀 실무를 익히는 형으로 읽습니다.', en: 'Read as an early start and hands-on learning through direct experience rather than inherited ease.' } },
    { code: 'FACE_CHEEKBONE_STRONG', group: 'oak', legacy: 'wide', hanja: '顴骨高聳 · 東西岳',
      name: { ko: '광대 발달 (동·서악)', en: 'Prominent Cheekbones' },
      short: { ko: '광대가 균형 있게 솟으면 중년의 추진력과 사회 활동 반경이 넓다고 봅니다.', en: 'Balanced cheekbones are said to widen drive, authority and social reach in midlife.' } },
    { code: 'FACE_JAW_SQUARE_STRONG', group: 'oak', legacy: 'sharp', hanja: '地閣方圓 · 北岳',
      name: { ko: '넓고 방형인 턱 (지각)', en: 'Broad, Square Jaw' },
      short: { ko: '턱은 말년과 축적·포용을 상징합니다. 넓고 두툼하면 말년이 안정되고 사람을 거느리는 덕이 있다고 봅니다.', en: 'The jaw symbolizes later life and accumulation; broad and full is read as a stable later life and the trust to lead people.' } },
    { code: 'FACE_JAW_NARROW_POINTED', group: 'samjeong', legacy: 'sharp', hanja: '地閣尖削',
      name: { ko: '좁거나 뾰족한 턱', en: 'Narrow or Pointed Jaw' },
      short: { ko: '섬세하고 감수성이 높으며 예술적 감각이 있다고 보는 한편, 말년에는 여문 것을 지키는 데 신경 써야 한다고 읽습니다.', en: 'Read as sensitive, refined and artistic, with a reminder to tend carefully to what has been built later in life.' } },
    { code: 'FACE_ANGULAR_SHARP', group: 'hyeongguk', legacy: 'sharp', hanja: '骨格淸秀',
      name: { ko: '선명·각진 윤곽', en: 'Sharp, Angular Contour' },
      short: { ko: '골격이 또렷하면 결단력과 추진력이 있고 전문직·사업운이 강하다고 봅니다.', en: 'A clear bone structure is read as decisiveness and drive, favouring professional and business paths.' } },
    { code: 'FACE_ROUND_SOFT', group: 'hyeongguk', legacy: 'soft', hanja: '面如滿月',
      name: { ko: '둥글고 부드러운 인상', en: 'Round, Soft Features' },
      short: { ko: '얼굴이 만월처럼 둥글고 윤곽이 부드러우면 인덕과 복덕이 있고 사람을 끌어당긴다고 봅니다.', en: 'A full, rounded face with soft contours is read as warmth, popularity and good fortune.' } },
    { code: 'FACE_SYMMETRIC', group: 'hyeongguk', legacy: 'balanced', hanja: '左右均等',
      name: { ko: '좌우 대칭', en: 'Balanced Symmetry' },
      short: { ko: '좌우가 고르면 판단이 한쪽으로 치우치지 않고 오행이 균형을 이룬다고 봅니다.', en: 'Even symmetry is read as balanced judgement and evenly distributed five elements.' } },
    { code: 'BROW_CLEAR_LONG', group: 'owon', legacy: 'soft', hanja: '眉秀長 · 兄弟宮',
      name: { ko: '맑고 긴 눈썹', en: 'Clear, Long Brows' },
      short: { ko: '눈썹은 형제궁·보수관으로, 맑고 가지런하며 길면 지혜·기품·형제 인연이 좋다고 봅니다.', en: 'Brows are the “Sibling Palace”; clear, tidy and long brows are read as wisdom, grace and close kin ties.' } },
    { code: 'BROW_THICK_SHARP', group: 'owon', legacy: 'sharp', hanja: '濃眉 · 劍眉',
      name: { ko: '짙고 각진 눈썹', en: 'Thick, Sharp Brows' },
      short: { ko: '의지와 자존심이 강하고 결단이 빠르다고 봅니다. 지나치게 치켜올라가면 성급함을 주의합니다.', en: 'Read as strong will, pride and quick decisions; an overly steep angle cautions against haste.' } },
    { code: 'EYE_BRIGHT_CLEAR', group: 'owon', legacy: 'balanced', hanja: '眼明 · 田宅宮',
      name: { ko: '또렷한 눈빛', en: 'Bright, Clear Eyes' },
      short: { ko: '눈은 감찰관·전택궁으로, 흑백이 분명하고 광채가 있으면 총명·통찰과 재산을 지키는 힘이 있다고 봅니다.', en: 'Eyes are the “Observation Palace”; crisp, bright eyes are read as insight, intelligence and the ability to hold assets.' } },
    { code: 'NOSE_STRAIGHT_FULL', group: 'owon', legacy: 'balanced', hanja: '鼻樑端正 · 財帛宮',
      name: { ko: '반듯하고 풍만한 코', en: 'Straight, Full Nose' },
      short: { ko: '코는 심판관·재백궁으로, 콧대가 반듯하고 콧방울이 두툼하면 재물이 모이고 중년운이 풍요롭다고 봅니다.', en: 'The nose is the “Wealth Palace”; a straight bridge and full nostrils are read as gathered wealth and a prosperous midlife.' } },
    { code: 'NOSE_TIP_UP_VISIBLE', group: 'owon', legacy: '', hanja: '仰竈鼻',
      name: { ko: '들린 코끝', en: 'Upturned Nose Tip' },
      short: { ko: '콧구멍이 들려 보이면 재물이 새어 나가고 지출이 많다고 봅니다. 촬영 각도에 따른 착시가 흔합니다.', en: 'An upturned tip showing the nostrils is read as leaky finances and frequent spending; camera angle often distorts this.' } },
    { code: 'MOUTH_FIRM_UPTURNED', group: 'owon', legacy: 'soft', hanja: '口如四字 · 出納官',
      name: { ko: '단정하고 올라간 입꼬리', en: 'Firm Mouth, Upturned Corners' },
      short: { ko: '입은 출납관으로, 입술이 단정하고 입꼬리가 올라가면 언변·신뢰·관계운이 좋다고 봅니다.', en: 'The mouth is the “Gateway of Speech”; a firm shape with raised corners is read as eloquence, trust and good relationships.' } },
    { code: 'EAR_LARGE_THICK', group: 'owon', legacy: '', hanja: '耳大輪厚 · 采聽官',
      name: { ko: '크고 두툼한 귀', en: 'Large, Thick Ears' },
      short: { ko: '귀는 채청관으로, 크고 두툼하며 귓불이 길면 복과 수명, 자손운이 좋다고 봅니다.', en: 'Ears are the “Listening Palace”; large, thick ears with long lobes are read as fortune, longevity and family blessing.' } }
  ],
  palm: [
    { code: 'PALM_THREE_LINES_CLEAR', group: 'three_major', legacy: 'deep', hanja: '三才紋明',
      name: { ko: '선명한 3대주선', en: 'Clear Three Major Lines' },
      short: { ko: '생명선·두뇌선·감정선이 굵고 끊김 없이 이어지면 의지와 주관이 뚜렷하고 큰 흐름이 안정적이라고 봅니다.', en: 'Thick, unbroken Life, Head and Heart lines are read as strong will, clear self-direction and a steady course.' } },
    { code: 'PALM_LIFE_LINE_LONG', group: 'three_major', legacy: '', hanja: '地紋長圓',
      name: { ko: '길고 둥근 생명선', en: 'Long, Rounded Life Line' },
      short: { ko: '생명선이 손목까지 길고 둥글게 감싸면 활동력과 회복력이 좋고 근심이 적다고 봅니다.', en: 'A Life Line sweeping long and round to the wrist is read as vitality, recovery and fewer worries.' } },
    { code: 'PALM_LIFE_LINE_SHORT_BROKEN', group: 'three_major', legacy: '', hanja: '地紋短斷',
      name: { ko: '짧거나 끊긴 생명선', en: 'Short or Broken Life Line' },
      short: { ko: '체력이 약하거나 생활의 큰 변화(이사·직업 전환)를 겪기 쉽다고 읽습니다. 선이 끊겨 보이는 건 건조·각질·촬영 품질 탓이 흔합니다.', en: 'Read as lower stamina or major life changes such as moving or changing work; visible breaks often come from dry skin or photo quality.' } },
    { code: 'PALM_LIFE_LINE_DOUBLE', group: 'auxiliary', legacy: '', hanja: '雙地紋',
      name: { ko: '이중 생명선', en: 'Double Life Line' },
      short: { ko: '생명선 안쪽의 평행한 보조선으로, 위기를 넘기는 힘과 후원·회복력이 크다고 봅니다.', en: 'A parallel inner line, read as a strong shield for recovering from setbacks and receiving support.' } },
    { code: 'PALM_HEAD_LINE_LONG', group: 'three_major', legacy: 'long_head', hanja: '天紋長',
      name: { ko: '길게 뻗은 두뇌선', en: 'Long Head Line' },
      short: { ko: '두뇌선이 손바닥 반대편까지 길게 뻗으면 분석력·집중력·상상력이 풍부하고 두뇌 활동이 활발하다고 봅니다.', en: 'A Head Line running far across the palm is read as strong analysis, focus and imagination.' } },
    { code: 'PALM_HEAD_LINE_CURVED', group: 'three_major', legacy: '', hanja: '天紋彎曲',
      name: { ko: '아래로 휘는 두뇌선', en: 'Curved Head Line' },
      short: { ko: '월구 쪽으로 완만하게 휘면 상상력·감수성·공감이 풍부하고 사람 마음을 잘 헤아린다고 봅니다.', en: 'A gentle curve toward the Mount of Moon is read as imagination, sensitivity and empathy.' } },
    { code: 'PALM_HEART_LINE_LONG', group: 'three_major', legacy: '', hanja: '人紋長',
      name: { ko: '길게 올라간 감정선', en: 'Long Heart Line' },
      short: { ko: '감정선이 검지·중지 아래까지 길게 올라가면 정이 깊고 헌신적이며 이상적 관계를 지향한다고 봅니다.', en: 'A Heart Line rising to the index–middle finger is read as deep affection, devotion and idealism in love.' } },
    { code: 'PALM_HEART_LINE_SHORT', group: 'three_major', legacy: '', hanja: '人紋短',
      name: { ko: '짧은 감정선', en: 'Short Heart Line' },
      short: { ko: '감정 표현이 절제되고 이성적이며 독립적이라고 봅니다. 사랑보다 자기 일을 앞세우는 형으로 읽습니다.', en: 'Read as reserved, rational and independent, putting work and goals ahead of romance.' } },
    { code: 'PALM_FATE_LINE_CLEAR', group: 'auxiliary', legacy: 'wealth', hanja: '命運線 · 土星線',
      name: { ko: '또렷한 운명선', en: 'Clear Fate Line' },
      short: { ko: '손목에서 손바닥 중앙으로 올라가는 운명선이 또렷하면 목표의식과 직업운, 자기 길이 분명하다고 봅니다.', en: 'A clear line rising from the wrist to the palm\'s centre is read as a sense of purpose and a distinct career path.' } },
    { code: 'PALM_SUN_LINE_CLEAR', group: 'auxiliary', legacy: 'wealth', hanja: '太陽線 · 六秀紋',
      name: { ko: '또렷한 태양선(재물선)', en: 'Clear Sun Line (wealth)' },
      short: { ko: '약지 아래 세로로 서는 태양선이 또렷하면 재능·명예·대중 인기와 재물운이 좋다고 봅니다.', en: 'A clear vertical Sun line under the ring finger is read as talent, reputation and public recognition.' } },
    { code: 'PALM_MARRIAGE_LINE', group: 'auxiliary', legacy: '', hanja: '結婚線',
      name: { ko: '손날의 결혼선', en: 'Marriage Lines' },
      short: { ko: '새끼손가락 아래 손날의 짧은 가로선으로, 선명하고 하나면 깊은 인연이라 봅니다.', en: 'Short horizontal lines under the little finger; one clear line is read as a deep, lasting bond.' } },
    { code: 'PALM_MOUNT_VENUS', group: 'mount', legacy: '', hanja: '金星丘',
      name: { ko: '풍만한 금성구', en: 'Full Mount of Venus' },
      short: { ko: '엄지 아래 금성구가 탄력 있고 풍만하면 활력·정열·가족애와 인연운이 좋다고 봅니다.', en: 'A full, firm Mount of Venus at the thumb base is read as vitality, passion and close family ties.' } },
    { code: 'PALM_MOUNT_LUNA', group: 'mount', legacy: '', hanja: '太陰丘 · 月丘',
      name: { ko: '발달한 월구', en: 'Developed Mount of Moon' },
      short: { ko: '손날 아래 월구가 발달하면 상상력·공감·직관·예술적 감각이 풍부하다고 봅니다.', en: 'A developed Mount of Moon on the lower outer edge is read as imagination, empathy and artistic sense.' } },
    { code: 'PALM_MOUNT_JUPITER', group: 'mount', legacy: '', hanja: '木星丘',
      name: { ko: '발달한 목성구', en: 'Developed Mount of Jupiter' },
      short: { ko: '검지 아래 목성구가 볼록하고 탄력 있으면 리더십·야망·주도성이 있다고 봅니다.', en: 'A firm Mount of Jupiter under the index finger is read as leadership, ambition and initiative.' } },
    { code: 'PALM_FINE_LINES_MANY', group: 'form', legacy: 'branch', hanja: '細紋多',
      name: { ko: '잔선이 많은 손바닥', en: 'Many Fine Lines' },
      short: { ko: '잔선이 많으면 섬세하고 예민하며 생각이 많다고 봅니다. 상위 1~2가지에 집중하면 성과가 커집니다.', en: 'Many fine lines are read as delicate, sensitive and busy-minded; focusing on one or two priorities pays off.' } },
    { code: 'PALM_2D4D_LOW', group: 'form', legacy: '', hanja: '指長比',
      name: { ko: '약지가 검지보다 긴 손', en: 'Ring Finger Longer than Index' },
      short: { ko: '서양 손금에서는 추진력·경쟁심·활동적 기질로 읽습니다. 다만 2D:4D 호르몬 가설은 최근 대규모 메타분석에서 지지되지 않았습니다.', en: 'Western palmistry reads this as drive and competitiveness; note that the 2D:4D hormone hypothesis was not supported by a recent large meta-analysis.' } }
  ]
};


/* ============================================================
   FateLens v2.2 — Easy glossary (KR/EN)
   · plain-language one-liners for every saju / face / palm / name / tarot term
   · inline tappable terms + focus-card chips + bottom-sheet popover
   · collapsible "easy glossary" dictionary at the bottom of Overview
   ============================================================ */

const GLOSSARY_GROUPS = [
  { id: 'saju', ko: '사주 기본', en: 'Saju basics' },
  { id: 'balance', ko: '강약 · 균형', en: 'Strength & balance' },
  { id: 'flow', ko: '흐름 · 관계', en: 'Flow & relations' },
  { id: 'gods', ko: '십성 10종', en: 'Ten Gods (10)' },
  { id: 'face', ko: '관상 · 손금 · 성명학 · 타로', en: 'Face · palm · name · tarot' }
];

const GLOSSARY_LIST = [
  /* ---------- 사주 기본 / Saju basics ---------- */
  { id: 'saju', group: 'saju',
    ko: { term: '사주', hanja: '四柱', short: '태어난 연·월·일·시 네 기둥', desc: '태어난 해·달·날·시를 각각 한 기둥으로 적은 여덟 글자(사주팔자)입니다. 타고난 기질과 흐름을 보는 기본 표입니다.' },
    en: { term: 'Saju', hanja: '', short: 'your four pillars of birth', desc: 'The eight characters written as four pillars for birth year, month, day and hour — the base chart of the reading.' },
    match: { ko: ['사주'], en: ['saju'] } },
  { id: 'wonkuk', group: 'saju',
    ko: { term: '사주 원국', hanja: '原局', short: '태어난 순간의 사주 여덟 글자 전체', desc: '연주·월주·일주·시주 여덟 글자를 한 판에 놓은 원래의 사주 표입니다.' },
    en: { term: 'natal chart', hanja: '', short: 'the whole eight-character chart', desc: 'The complete original chart made of the year, month, day and hour pillars.' },
    match: { ko: ['사주 원국'], en: ['natal chart', 'four pillars chart'] } },
  { id: 'ilgan', group: 'saju', inline: true,
    ko: { term: '일간', hanja: '日干', short: '나를 뜻하는 기운', desc: '태어난 날의 천간(갑·을·병… 열 글자 중 하나)으로, 사주에서 나 자신을 대표하는 핵심 기운입니다.' },
    en: { term: 'Day master', hanja: '', short: 'the core energy that represents you', desc: 'The heavenly stem of your birth day — the core element that stands for you in the chart.' },
    match: { ko: ['일간'], en: ['day master'] } },
  { id: 'ilju', group: 'saju',
    ko: { term: '일주', hanja: '日柱', short: '나와 생활 터전을 보는 기둥', desc: '태어난 날의 천간과 지지 두 글자로, 나 자신과 가까운 생활 환경을 함께 봅니다.' },
    en: { term: 'Day pillar', hanja: '', short: 'the pillar for you and your daily base', desc: 'The two characters of your birth day — read for yourself and your close environment.' },
    match: { ko: ['일주'], en: ['day pillar'] } },
  { id: 'wolju', group: 'saju',
    ko: { term: '월주', hanja: '月柱', short: '태어난 달과 계절의 기둥', desc: '태어난 달의 절기를 기준으로 적은 기둥으로, 사회 활동과 청년기의 흐름을 봅니다.' },
    en: { term: 'Month pillar', hanja: '', short: 'the pillar for your birth month and season', desc: 'The pillar for your birth month by solar term — read for social life and your younger years.' },
    match: { ko: ['월주'], en: ['month pillar'] } },
  { id: 'yeonju', group: 'saju',
    ko: { term: '연주', hanja: '年柱', short: '태어난 해와 윗사람의 기둥', desc: '태어난 해의 기운으로, 어린 시절과 집안·윗사람의 도움을 봅니다.' },
    en: { term: 'Year pillar', hanja: '', short: 'the pillar for your birth year and elders', desc: 'The pillar for your birth year — read for early life and the support of family and elders.' },
    match: { ko: ['연주'], en: ['year pillar'] } },
  { id: 'siju', group: 'saju',
    ko: { term: '시주', hanja: '時柱', short: '태어난 시간의 기둥', desc: '태어난 시간의 기운으로, 후반기와 자식·결실의 흐름을 봅니다.' },
    en: { term: 'Hour pillar', hanja: '', short: 'the pillar for your birth hour', desc: 'The pillar for your birth hour — read for later life and the fruits you leave behind.' },
    match: { ko: ['시주'], en: ['hour pillar'] } },
  { id: 'sijin', group: 'saju',
    ko: { term: '시진', hanja: '時辰', short: '두 시간 단위로 나눈 옛 시간대', desc: '하루를 자·축·인… 열두 구간(약 2시간)으로 나눈 전통 시간 단위입니다.' },
    en: { term: 'Hour period', hanja: '', short: 'two-hour blocks used in old timekeeping', desc: 'The day split into twelve two-hour periods (Zi, Chou, Yin and so on).' },
    match: { ko: ['시진'], en: ['hour period'] } },
  { id: 'jintaeyang', group: 'saju',
    ko: { term: '진태양시 보정', hanja: '眞太陽時 補正', short: '실제 해의 위치로 맞춘 시간', desc: '표준시(동경 135°)와 실제 태양의 위치 차이를 반영해 −30분 구간으로 시진을 맞추는 보정입니다.' },
    en: { term: 'True-solar-time correction', hanja: '', short: 'birth time aligned to the real sun', desc: 'A −30-minute correction that aligns the hour period with the actual position of the sun rather than the standard meridian.' },
    match: { ko: ['진태양시 보정', '진태양시'], en: ['true-solar-time correction', 'true solar time'] } },
  { id: 'ohaeng', group: 'saju',
    ko: { term: '오행', hanja: '五行', short: '목·화·토·금·수 다섯 기운', desc: '세상을 이루는 다섯 기운입니다. 목은 성장, 화는 표현, 토는 중심, 금은 결단, 수는 흐름을 뜻합니다.' },
    en: { term: 'Five elements', hanja: '', short: 'Wood · Fire · Earth · Metal · Water', desc: 'The five energies: Wood grows, Fire expresses, Earth centres, Metal decides and Water flows.' },
    match: { ko: ['오행'], en: ['five elements'] } },
  { id: 'ilji', group: 'saju',
    ko: { term: '일지', hanja: '日支', short: '배우자·생활 터전을 보는 자리', desc: '태어난 날의 지지로, 나의 생활 터전과 가까운 인연의 자리를 봅니다.' },
    en: { term: 'Day branch', hanja: '', short: 'the seat of partner and daily base', desc: 'The earthly branch of your birth day — read for your home base and close ties.' },
    match: { ko: ['일지'], en: ['day branch'] } },
  { id: 'sipseong', group: 'saju',
    ko: { term: '십성', hanja: '十星', short: '나와 다른 기운의 관계를 열 이름으로 나눈 것', desc: '오행의 관계를 비견·겁재·식신… 열 가지 이름으로 나눠 성격과 운을 읽는 틀입니다.' },
    en: { term: 'Ten Gods', hanja: '', short: 'ten relationship names for other energies', desc: 'A framework that names how each element relates to your day master — Peer, Rob Wealth, Eating God and seven more.' },
    match: { ko: ['십성'], en: ['ten god'] } },
  { id: 'jibae', group: 'saju',
    ko: { term: '지배성', hanja: '支配星', short: '별자리를 이끄는 행성', desc: '별자리를 대표하는 수호 행성으로, 성향의 바탕을 봅니다.' },
    en: { term: 'Ruler', hanja: '', short: 'the planet that rules the sign', desc: 'The ruling planet that colours a zodiac sign and its underlying temperament.' },
    match: { ko: ['지배성'], en: [] } },

  /* ---------- 강약 · 균형 / Strength & balance ---------- */
  { id: 'gangyak', group: 'balance',
    ko: { term: '신강약', hanja: '身强弱', short: '사주가 강한지 약한지 보는 것', desc: '일간을 돕는 기운과 빼는 기운을 비교해 신강·신약·중화로 나누는 판단입니다.' },
    en: { term: 'strength balance', hanja: '', short: 'whether the chart leans strong or weak', desc: 'A comparison of energy that supports your day master with energy that drains it, sorted into Strong, Weak or Balanced.' },
    match: { ko: ['신강약'], en: ['strength balance'] } },
  { id: 'singang', group: 'balance', inline: true,
    ko: { term: '신강', hanja: '身强', short: '내 기운이 강한 편', desc: '일간을 돕는 기운이 많아 주관과 추진력이 강한 편인 사주입니다.' },
    en: { term: 'Strong', hanja: '身强', short: 'your core energy runs strong', desc: 'A chart with plenty of supporting energy — strong self-direction and drive.' },
    match: { ko: ['신강'], en: ['Strong (身强)'] } },
  { id: 'sinyak', group: 'balance', inline: true,
    ko: { term: '신약', hanja: '身弱', short: '내 기운이 부드러운 편', desc: '일간을 돕는 기운이 적어 유연하고 주변과의 조화가 중요한 사주입니다.' },
    en: { term: 'Weak', hanja: '身弱', short: 'your core energy runs soft', desc: 'A chart with less supporting energy — flexibility and harmony with others matter most.' },
    match: { ko: ['신약'], en: ['Weak (身弱)'] } },
  { id: 'junghwa', group: 'balance', inline: true,
    ko: { term: '중화', hanja: '中和', short: '기운이 치우치지 않고 고른 상태', desc: '치우침 없이 균형이 잡힌 사주로, 어느 쪽으로도 과하게 기울지 않습니다.' },
    en: { term: 'Balanced', hanja: '中和', short: 'energy held in even balance', desc: 'A chart that sits evenly — neither side is heavily overplayed.' },
    match: { ko: ['중화'], en: ['Balanced (中和)'] } },
  { id: 'yongsin', group: 'balance', inline: true,
    ko: { term: '용신', hanja: '用神', short: '내 균형을 채워 주는 핵심 기운', desc: '사주의 치우친 기운을 고르게 잡아 주는 핵심 오행입니다. 시간과 돈을 이 기운 쪽에 먼저 쓰면 흐름이 풀린다고 봅니다.' },
    en: { term: 'Yong element', hanja: '', short: 'the balancing element you need most', desc: 'The key element that evens out the chart. Time and money spent on this element first are said to open the flow.' },
    match: { ko: ['용신'], en: ['yong element', 'yong energy'] } },
  { id: 'huisin', group: 'balance',
    ko: { term: '희신', hanja: '喜神', short: '용신을 도와주는 보조 기운', desc: '용신을 옆에서 거들어 균형을 더 안정시키는 기운입니다.' },
    en: { term: 'Favourable element', hanja: '', short: 'a helper that supports the yong element', desc: 'An element that assists the yong element and steadies the balance further.' },
    match: { ko: ['희신'], en: [] } },
  { id: 'gisin', group: 'balance',
    ko: { term: '기신', hanja: '忌神', short: '균형을 흔드는 기운', desc: '사주의 균형을 더 기울게 만드는 기운으로, 과하게 쓰지 않도록 주의합니다.' },
    en: { term: 'Unfavourable element', hanja: '', short: 'an element that tips the balance', desc: 'An element that pushes the chart further off balance, best kept in check.' },
    match: { ko: ['기신'], en: [] } },

  /* ---------- 흐름 · 관계 / Flow & relations ---------- */
  { id: 'daeun', group: 'flow', inline: true,
    ko: { term: '대운', hanja: '大運', short: '10년 큰 흐름', desc: '10년마다 바뀌는 큰 운의 흐름입니다. 현재 대운과 다음 대운의 전환점을 함께 봅니다.' },
    en: { term: 'Luck cycle', hanja: '', short: 'the 10-year tide', desc: 'A major fortune cycle that changes every ten years; both the current and the next cycle matter.' },
    match: { ko: ['대운'], en: ['luck cycle'] } },
  { id: 'seun', group: 'flow', inline: true,
    ko: { term: '세운', hanja: '歲運', short: '그해 흐름', desc: '그해의 천간·지지로 보는 한 해의 운입니다. 2026~2030 5개년 점수가 이 흐름입니다.' },
    en: { term: 'Year pillar', hanja: '', short: 'the flow of a given year', desc: 'The fortune of one year read from that year’s stem and branch.' },
    match: { ko: ['세운'], en: [] } },
  { id: 'iljin', group: 'flow', inline: true,
    ko: { term: '일진', hanja: '日辰', short: '오늘의 기운', desc: '오늘 날짜의 천간·지지로 보는 하루의 기운입니다.' },
    en: { term: 'Day pillar', hanja: '', short: 'today’s energy', desc: 'The energy of today read from the day’s stem and branch.' },
    match: { ko: ['일진'], en: [] } },
  { id: 'wolgeon', group: 'flow', inline: true,
    ko: { term: '월건', hanja: '月建', short: '이달의 기운', desc: '그달의 절기 기준 지지로 보는 한 달의 기운입니다.' },
    en: { term: 'Month pillar', hanja: '', short: 'this month’s energy', desc: 'The energy of a month read from its solar-term branch.' },
    match: { ko: ['월건'], en: [] } },
  { id: 'hapchunghyeong', group: 'flow',
    ko: { term: '합충형', hanja: '合沖刑', short: '합쳐지고 부딪히고 어긋나는 기운 관계', desc: '사주 글자끼리 합(合)·충(冲)·형(刑)으로 맺는 관계를 묶어 이르는 말입니다.' },
    en: { term: 'Relations', hanja: '', short: 'how chart characters combine or clash', desc: 'The umbrella word for combinations, clashes and punishments among the characters in a chart.' },
    match: { ko: ['합충형'], en: [] } },
  { id: 'chung', group: 'flow', inline: true,
    ko: { term: '충', hanja: '冲', short: '정면으로 부딪히는 변화', desc: '지지 두 글자가 정반대로 마주 보며 이동·변동·마찰을 만드는 관계입니다.' },
    en: { term: 'clash', hanja: '', short: 'a head-on push that brings change', desc: 'Two branches facing each other directly — a relation read as movement, change and friction.' },
    match: { ko: ['일지 충', '충(冲)'], en: ['day-branch clash', 'day clash'] } },
  { id: 'hap', group: 'flow', inline: true,
    ko: { term: '합', hanja: '合', short: '서로 끌어당겨 모이는 기운', desc: '지지 두 글자가 서로 끌어당겨 하나로 묶이며 안정·협력·인연을 만드는 관계입니다.' },
    en: { term: 'combination', hanja: '', short: 'two energies pulled together', desc: 'Two branches drawn together into one — a relation read as stability, cooperation and bonds.' },
    match: { ko: ['일지 합', '합(合)'], en: ['day-branch combination'] } },
  { id: 'banhap', group: 'flow',
    ko: { term: '반합', hanja: '半合', short: '합이 되기 전 부분 결합', desc: '삼합(세 글자 결합)이 두 글자만 만나 절반의 힘으로 모이는 관계입니다.' },
    en: { term: 'half-combine', hanja: '', short: 'a partial pull toward combination', desc: 'Two of the three characters of a full combination meeting, giving half its strength.' },
    match: { ko: ['반합'], en: ['half-combine'] } },
  { id: 'insahyeong', group: 'flow', inline: true,
    ko: { term: '인사형', hanja: '寅巳刑', short: '문서·이동에서 주의가 필요한 마찰', desc: '인(寅)과 사(巳)가 만나 생기는 형(刑)으로, 문서·말·이동에서 서두르면 마찰이 생기기 쉽습니다.' },
    en: { term: 'Yin–Si punishment', hanja: '', short: 'friction over papers, words and moves', desc: 'A punishment formed by Yin and Si — rushing documents, words or travel easily stirs friction.' },
    match: { ko: ['인사형'], en: ['yin–si punishment', 'yin-si punishment'] } },
  { id: 'chuksulhyeong', group: 'flow',
    ko: { term: '축술형', hanja: '丑戌刑', short: '재고·관계에서 마찰이 생기기 쉬운 조합', desc: '축(丑)과 술(戌)이 만나 생기는 형으로, 재고 정리와 가까운 관계에서 마찰을 주의합니다.' },
    en: { term: 'Chou–Xu punishment', hanja: '', short: 'friction in stock and close ties', desc: 'A punishment formed by Chou and Xu — watch for friction in stock-taking and close relationships.' },
    match: { ko: ['축술형'], en: ['chou–xu punishment', 'chou-xu punishment'] } },
  { id: 'jamohyeong', group: 'flow',
    ko: { term: '자묘형', hanja: '子卯刑', short: '말과 행동이 어긋나기 쉬운 조합', desc: '자(子)와 묘(卯)가 만나 생기는 형으로, 말과 행동이 어긋나지 않게 살피는 것이 좋습니다.' },
    en: { term: 'Zi–Mao punishment', hanja: '', short: 'words and actions easily diverge', desc: 'A punishment formed by Zi and Mao — take care that words and actions stay aligned.' },
    match: { ko: ['자묘형'], en: ['zi–mao punishment', 'zi-mao punishment'] } },
  { id: 'jaochung', group: 'flow',
    ko: { term: '자오충', hanja: '子午沖', short: '정면 충돌, 변동이 큰 조합', desc: '자(子)와 오(午)가 마주 보는 충으로, 일정·거처·관계의 변동이 크게 일어나기 쉽습니다.' },
    en: { term: 'Zi–Wu clash', hanja: '', short: 'a head-on clash with big swings', desc: 'The Zi–Wu clash — schedules, residence and ties easily shift.' },
    match: { ko: ['자오충'], en: ['zi–wu clash', 'zi-wu clash'] } },
  { id: 'chukmichung', group: 'flow',
    ko: { term: '축미충', hanja: '丑未沖', short: '재고·생활 터전이 흔들리기 쉬운 조합', desc: '축(丑)과 미(未)가 마주 보는 충으로, 재고·생활 터전·가까운 관계의 변화를 주의합니다.' },
    en: { term: 'Chou–Wei clash', hanja: '', short: 'stock and home base easily shaken', desc: 'The Chou–Wei clash — watch for shifts in stock, home base and close ties.' },
    match: { ko: ['축미충'], en: ['chou–wei clash', 'chou-wei clash'] } },
  { id: 'insinchung', group: 'flow',
    ko: { term: '인신충', hanja: '寅申沖', short: '이동·변화가 큰 조합', desc: '인(寅)과 신(申)이 마주 보는 충으로, 이동·이직·거처 변경이 크게 일어나기 쉽습니다.' },
    en: { term: 'Yin–Shen clash', hanja: '', short: 'big moves and changes', desc: 'The Yin–Shen clash — travel, job moves and changes of residence easily follow.' },
    match: { ko: ['인신충'], en: ['yin–shen clash', 'yin-shen clash'] } },
  { id: 'myoyuchung', group: 'flow',
    ko: { term: '묘유충', hanja: '卯酉沖', short: '관계·약속이 흔들리기 쉬운 조합', desc: '묘(卯)와 유(酉)가 마주 보는 충으로, 약속과 가까운 인연의 변동을 주의합니다.' },
    en: { term: 'Mao–You clash', hanja: '', short: 'appointments and ties easily shaken', desc: 'The Mao–You clash — watch for shifts in promises and close ties.' },
    match: { ko: ['묘유충'], en: ['mao–you clash', 'mao-you clash'] } },
  { id: 'jinsulchung', group: 'flow',
    ko: { term: '진술충', hanja: '辰戌沖', short: '기반·거처가 흔들리기 쉬운 조합', desc: '진(辰)과 술(戌)이 마주 보는 충으로, 기반과 거처·문서의 변화를 주의합니다.' },
    en: { term: 'Chen–Xu clash', hanja: '', short: 'base and residence easily shaken', desc: 'The Chen–Xu clash — watch for shifts in your base, residence and papers.' },
    match: { ko: ['진술충'], en: ['chen–xu clash', 'chen-xu clash'] } },
  { id: 'sahaechung', group: 'flow',
    ko: { term: '사해충', hanja: '巳亥沖', short: '이동·계획이 틀어지기 쉬운 조합', desc: '사(巳)와 해(亥)가 마주 보는 충으로, 이동과 계획의 변동을 주의합니다.' },
    en: { term: 'Si–Hai clash', hanja: '', short: 'travel and plans easily disrupted', desc: 'The Si–Hai clash — watch for shifts in travel and plans.' },
    match: { ko: ['사해충'], en: ['si–hai clash', 'si-hai clash'] } },
  { id: 'jachukhap', group: 'flow',
    ko: { term: '자축합', hanja: '子丑合', short: '한 팀처럼 묶여 안정되는 조합', desc: '자(子)와 축(丑)이 합을 이루어 서로 돕고 안정되는 관계입니다.' },
    en: { term: 'Zi–Chou combine', hanja: '', short: 'bound together like a team', desc: 'Zi and Chou combining — a relation read as mutual support and stability.' },
    match: { ko: ['자축합'], en: ['zi–chou combine', 'zi-chou combine'] } },
  { id: 'inhaehap', group: 'flow',
    ko: { term: '인해합', hanja: '寅亥合', short: '서로 도와 성장하는 조합', desc: '인(寅)과 해(亥)가 합을 이루어 서로를 키워 주는 관계입니다.' },
    en: { term: 'Yin–Hai combine', hanja: '', short: 'growing by helping each other', desc: 'Yin and Hai combining — a relation read as mutual growth.' },
    match: { ko: ['인해합'], en: ['yin–hai combine', 'yin-hai combine'] } },
  { id: 'myosulhap', group: 'flow',
    ko: { term: '묘술합', hanja: '卯戌合', short: '마음이 맞아 힘이 모이는 조합', desc: '묘(卯)와 술(戌)이 합을 이루어 뜻이 맞고 힘이 모이는 관계입니다.' },
    en: { term: 'Mao–Xu combine', hanja: '', short: 'shared intent gathering strength', desc: 'Mao and Xu combining — a relation read as shared purpose and gathered strength.' },
    match: { ko: ['묘술합'], en: ['mao–xu combine', 'mao-xu combine'] } },
  { id: 'jinyuhap', group: 'flow',
    ko: { term: '진유합', hanja: '辰酉合', short: '신뢰와 실속이 맞는 조합', desc: '진(辰)과 유(酉)가 합을 이루어 신뢰와 실속이 함께 가는 관계입니다.' },
    en: { term: 'Chen–You combine', hanja: '', short: 'trust and substance aligned', desc: 'Chen and You combining — a relation read as trust aligned with practical gain.' },
    match: { ko: ['진유합'], en: ['chen–you combine', 'chen-you combine'] } },
  { id: 'sasinhap', group: 'flow',
    ko: { term: '사신합', hanja: '巳申合', short: '유연하게 손발이 맞는 조합', desc: '사(巳)와 신(申)이 합을 이루어 유연하게 호흡이 맞는 관계입니다.' },
    en: { term: 'Si–Shen combine', hanja: '', short: 'flexible and in step', desc: 'Si and Shen combining — a relation read as flexible teamwork.' },
    match: { ko: ['사신합'], en: ['si–shen combine', 'si-shen combine'] } },
  { id: 'omihap', group: 'flow',
    ko: { term: '오미합', hanja: '午未合', short: '따뜻하게 뭉치는 조합', desc: '오(午)와 미(未)가 합을 이루어 따뜻한 정과 안정을 만드는 관계입니다.' },
    en: { term: 'Wu–Wei combine', hanja: '', short: 'warm and closely knit', desc: 'Wu and Wei combining — a relation read as warmth and stability.' },
    match: { ko: ['오미합'], en: ['wu–wei combine', 'wu-wei combine'] } },

  /* ---------- 십성 10종 / Ten Gods ---------- */
  { id: 'bigyeon', group: 'gods',
    ko: { term: '비견', hanja: '比肩', short: '내 페이스·경쟁', desc: '나와 같은 기운으로, 자존심·독립심·내 방식대로 밀고 가는 힘을 뜻합니다.' },
    en: { term: 'Peer', hanja: '', short: 'own pace · rivalry', desc: 'Energy of the same kind as you — pride, independence and going at your own pace.' },
    match: { ko: ['비견'], en: ['peer'] } },
  { id: 'geopjae', group: 'gods',
    ko: { term: '겁재', hanja: '劫財', short: '지출·승부욕', desc: '경쟁과 큰 지출이 함께 오는 기운으로, 판을 키우지만 새는 돈을 조심해야 합니다.' },
    en: { term: 'Rob Wealth', hanja: '', short: 'spending · competitive drive', desc: 'Rivalry and big spending travel together — it widens the field but watch for leaks.' },
    match: { ko: ['겁재'], en: ['rob wealth'] } },
  { id: 'siksin', group: 'gods',
    ko: { term: '식신', hanja: '食神', short: '꾸준한 재능·밥그릇', desc: '꾸준히 만들어 결과로 남는 재능과 생활력, 안정된 먹거리를 뜻합니다.' },
    en: { term: 'Eating God', hanja: '', short: 'steady talent · livelihood', desc: 'Steady craft that stays as results — talent, livelihood and a reliable bowl of rice.' },
    match: { ko: ['식신'], en: ['eating god'] } },
  { id: 'sanggwan', group: 'gods',
    ko: { term: '상관', hanja: '傷官', short: '표현력·틀 깨기', desc: '기존 틀을 깨는 표현력과 개편의 기운입니다. 말이 앞서지 않게 조절이 필요합니다.' },
    en: { term: 'Hurting Officer', hanja: '', short: 'expression · breaking the mould', desc: 'The energy of expression and reworking old structures; keep words from running ahead of action.' },
    match: { ko: ['상관'], en: ['hurting officer'] } },
  { id: 'pyeonjae', group: 'gods',
    ko: { term: '편재', hanja: '偏財', short: '큰 돈·기회', desc: '유동적인 큰돈과 사업·거래 기회를 뜻합니다. 들어오고 나감이 큰 기운입니다.' },
    en: { term: 'Indirect Wealth', hanja: '', short: 'big money · opportunity', desc: 'Fluid, larger money and business openings — a flow with big comings and goings.' },
    match: { ko: ['편재'], en: ['indirect wealth'] } },
  { id: 'jeongjae', group: 'gods',
    ko: { term: '정재', hanja: '正財', short: '안정 수입', desc: '꼬박꼬박 들어오는 안정적인 수입과 저축·정산을 뜻합니다.' },
    en: { term: 'Direct Wealth', hanja: '', short: 'steady income', desc: 'Regular income, saving and clean settlement.' },
    match: { ko: ['정재'], en: ['direct wealth'] } },
  { id: 'pyeongwan', group: 'gods',
    ko: { term: '편관', hanja: '偏官', short: '압박·책임', desc: '압박과 시험, 책임이 몰리는 기운으로 버티면 권한과 실력이 커집니다.' },
    en: { term: 'Seven Killings', hanja: '', short: 'pressure · responsibility', desc: 'Pressure, tests and responsibility gather; enduring them grows authority and skill.' },
    match: { ko: ['편관'], en: ['seven killings'] } },
  { id: 'jeonggwan', group: 'gods',
    ko: { term: '정관', hanja: '正官', short: '직함·신뢰', desc: '직함·자리·질서와 신뢰를 뜻하며 평가와 평판에 좋은 기운입니다.' },
    en: { term: 'Direct Officer', hanja: '', short: 'title · trust', desc: 'Title, position, order and trust — good energy for recognition and reputation.' },
    match: { ko: ['정관'], en: ['direct officer'] } },
  { id: 'pyeonin', group: 'gods',
    ko: { term: '편인', hanja: '偏印', short: '직감·혼자 파고듦', desc: '기획·직감·특수 기술처럼 혼자 깊이 파고드는 기운입니다.' },
    en: { term: 'Indirect Resource', hanja: '', short: 'intuition · digging in alone', desc: 'Planning, intuition and niche skills — going deep on your own.' },
    match: { ko: ['편인'], en: ['indirect resource'] } },
  { id: 'jeongin', group: 'gods',
    ko: { term: '정인', hanja: '正印', short: '배움·도움', desc: '공부·문서·자격과 윗사람의 도움을 뜻하는 기운입니다.' },
    en: { term: 'Direct Resource', hanja: '', short: 'learning · support', desc: 'Study, documents, credentials and help from seniors.' },
    match: { ko: ['정인'], en: ['direct resource'] } },

  /* ---------- 관상 · 손금 · 성명학 · 타로 ---------- */
  { id: 'gwansang', group: 'face',
    ko: { term: '관상', hanja: '觀相', short: '얼굴 생김으로 성향과 흐름을 보는 법', desc: '동아시아 고전 상법의 상징을 정리해 얼굴의 비율과 특징으로 성향과 흐름을 읽는 방식입니다.' },
    en: { term: 'physiognomy', hanja: '', short: 'reading the face for traits and timing', desc: 'A traditional East Asian symbolic reading of face proportions and features.' },
    match: { ko: ['관상'], en: ['physiognomy'] } },
  { id: 'songeum', group: 'face',
    ko: { term: '손금', hanja: '手相', short: '손바닥 선으로 성향과 흐름을 보는 법', desc: '손바닥의 주선(생명·두뇌·감정선)과 보조선, 손의 구로 성향과 흐름을 읽는 방식입니다.' },
    en: { term: 'palmistry', hanja: '', short: 'reading the palm lines', desc: 'Reading the major lines, auxiliary lines and mounts of the palm.' },
    match: { ko: ['손금'], en: ['palmistry'] } },
  { id: 'samjeong', group: 'face',
    ko: { term: '삼정', hanja: '三停', short: '이마·코·턱 3등분 비율', desc: '얼굴을 이마(상정)·코와 볼(중정)·턱(하정) 세 구역으로 나눠 초년·중년·말년의 흐름을 봅니다.' },
    en: { term: 'Three Zones', hanja: '三停', short: 'forehead, nose and chin in thirds', desc: 'The face split into upper (forehead), middle (nose and cheeks) and lower (chin) zones, read for early, middle and later life.' },
    match: { ko: ['삼정'], en: ['three zones'] } },
  { id: 'ogwan', group: 'face',
    ko: { term: '오관', hanja: '五官', short: '눈썹·눈·코·입·귀 다섯 부위', desc: '얼굴의 다섯 감각 기관을 나눠 성향과 운을 읽습니다.' },
    en: { term: 'Five Officials', hanja: '五官', short: 'brows, eyes, nose, mouth and ears', desc: 'The five sense organs of the face, read for temperament and fortune.' },
    match: { ko: ['오관'], en: ['five officials'] } },
  { id: 'oak', group: 'face',
    ko: { term: '오악', hanja: '五嶽', short: '이마·광대·턱 등 얼굴의 봉우리', desc: '얼굴에서 솟은 다섯 부위로 추진력과 기반을 봅니다.' },
    en: { term: 'Five Peaks', hanja: '五嶽', short: 'the raised peaks of the face', desc: 'The five raised areas of the face, read for drive and foundation.' },
    match: { ko: ['오악'], en: ['five peaks'] } },
  { id: 'hyeongguk', group: 'face',
    ko: { term: '형국', hanja: '形局', short: '얼굴형과 좌우 대칭', desc: '얼굴 전체의 윤곽과 균형을 보는 구분입니다.' },
    en: { term: 'Face Form', hanja: '', short: 'face shape and symmetry', desc: 'The overall contour and balance of the face.' },
    match: { ko: ['형국'], en: ['face form'] } },
  { id: 'sipyigung', group: 'face',
    ko: { term: '십이궁', hanja: '十二宮', short: '관록궁·재백궁처럼 얼굴을 12영역으로 나눈 것', desc: '이마는 관록궁, 코는 재백궁처럼 얼굴 부위마다 초년·재물·인연 등 삶의 영역을 배정한 관상 구분입니다.' },
    en: { term: 'Twelve Palaces', hanja: '十二宮', short: 'twelve life areas mapped on the face', desc: 'A physiognomy map that assigns life areas such as career, wealth and ties to regions of the face.' },
    match: { ko: ['십이궁'], en: ['twelve palaces'] } },
  { id: 'saengmyeongseon', group: 'face',
    ko: { term: '생명선', hanja: '生命線', short: '엄지 아래를 감싸는 활력·체력의 선', desc: '엄지와 검지 사이에서 시작해 손목 쪽으로 감싸는 선으로, 활력과 회복력을 봅니다.' },
    en: { term: 'Life Line', hanja: '', short: 'the vitality line around the thumb', desc: 'The line curving from between thumb and index toward the wrist — read for vitality and recovery.' },
    match: { ko: ['생명선'], en: ['life line'] } },
  { id: 'dunoeseon', group: 'face',
    ko: { term: '두뇌선', hanja: '頭腦線', short: '생각·판단·집중력을 보는 선', desc: '손바닥을 가로지르는 선으로, 사고 방식과 집중력을 봅니다.' },
    en: { term: 'Head Line', hanja: '', short: 'the line for thought and focus', desc: 'The line crossing the palm — read for thinking style and concentration.' },
    match: { ko: ['두뇌선'], en: ['head line'] } },
  { id: 'gamjeongseon', group: 'face',
    ko: { term: '감정선', hanja: '感情線', short: '감정 표현과 인연을 보는 선', desc: '새끼손가락 아래에서 검지 쪽으로 뻗는 선으로, 감정 표현과 인연을 봅니다.' },
    en: { term: 'Heart Line', hanja: '', short: 'the line for feeling and ties', desc: 'The upper line running toward the index finger — read for emotional style and bonds.' },
    match: { ko: ['감정선'], en: ['heart line'] } },
  { id: 'unmyeongseon', group: 'face',
    ko: { term: '운명선', hanja: '命運線', short: '손목에서 중앙으로 오르는 목표·직업의 선', desc: '손목에서 손바닥 중앙으로 올라가는 세로선으로, 목표의식과 직업운을 봅니다.' },
    en: { term: 'Fate Line', hanja: '', short: 'the vertical line for purpose and career', desc: 'The vertical line rising from the wrist toward the centre of the palm — read for purpose and career.' },
    match: { ko: ['운명선'], en: ['fate line'] } },
  { id: 'taeyangseon', group: 'face',
    ko: { term: '태양선', hanja: '太陽線', short: '약지 아래 재능·명예의 세로선', desc: '약지 아래에 서는 세로선으로, 재능·명예·인기와 재물운을 봅니다.' },
    en: { term: 'Sun Line', hanja: '', short: 'the ring-finger line for talent and fame', desc: 'The vertical line under the ring finger — read for talent, reputation and money.' },
    match: { ko: ['태양선'], en: ['sun line'] } },
  { id: 'gyeolhonseon', group: 'face',
    ko: { term: '결혼선', hanja: '結婚線', short: '새끼손가락 아래 손날의 짧은 선', desc: '새끼손가락 아래 손날에 있는 짧은 가로선으로, 가까운 인연의 결을 봅니다.' },
    en: { term: 'Marriage Line', hanja: '', short: 'short lines on the edge below the little finger', desc: 'Short horizontal lines on the side of the palm under the little finger, read for close bonds.' },
    match: { ko: ['결혼선'], en: ['marriage line'] } },
  { id: 'geumseonggu', group: 'face',
    ko: { term: '금성구', hanja: '金星丘', short: '엄지 아래 활력·정열의 살집', desc: '엄지 아래 도톰한 부분으로, 활력과 정열·가족애를 봅니다.' },
    en: { term: 'Mount of Venus', hanja: '', short: 'the fleshy base of the thumb', desc: 'The pad at the base of the thumb — read for vitality, passion and family closeness.' },
    match: { ko: ['금성구'], en: ['mount of venus'] } },
  { id: 'wolgu', group: 'face',
    ko: { term: '월구', hanja: '月丘', short: '손날 아래 상상력·직관의 살집', desc: '손날 아래쪽의 도톰한 부분으로, 상상력과 직관·공감을 봅니다.' },
    en: { term: 'Mount of Moon', hanja: '', short: 'the outer lower palm', desc: 'The pad on the lower outer edge of the palm — read for imagination, intuition and empathy.' },
    match: { ko: ['월구'], en: ['mount of moon'] } },
  { id: 'mokseonggu', group: 'face',
    ko: { term: '목성구', hanja: '木星丘', short: '검지 아래 리더십·야망의 살집', desc: '검지 아래의 도톰한 부분으로, 리더십과 야망·주도성을 봅니다.' },
    en: { term: 'Mount of Jupiter', hanja: '', short: 'the pad under the index finger', desc: 'The pad under the index finger — read for leadership, ambition and initiative.' },
    match: { ko: ['목성구'], en: ['mount of jupiter'] } },
  { id: 'bareumohaeng', group: 'face',
    ko: { term: '발음오행', hanja: '發音五行', short: '이름 한글 발음을 오행으로 나눈 것', desc: '이름 글자의 첫소리(초성)를 목·화·토·금·수로 나눠 서로 돕는 흐름인지 보는 성명학 기법입니다.' },
    en: { term: 'sound elements', hanja: '', short: 'a Korean name split into five elements', desc: 'A name-reading method that maps the initial consonants of Korean syllables to the five elements.' },
    match: { ko: ['발음오행'], en: ['sound elements'] } },
  { id: 'seongmyeonghak', group: 'face',
    ko: { term: '성명학', hanja: '姓名學', short: '이름의 소리와 기운으로 운을 보는 법', desc: '이름의 발음과 글자에 담긴 기운이 사주를 돕는지 보는 전통 학문입니다.' },
    en: { term: 'name reading', hanja: '', short: 'reading a name’s sound and energy', desc: 'A traditional study of whether a name supports the chart.' },
    match: { ko: ['성명학'], en: ['name reading'] } },
  { id: 'jeongbanghyang', group: 'face',
    ko: { term: '정방향', hanja: '正方向', short: '카드를 바로 세워 읽는 방향', desc: '뽑은 카드를 바로 세워 놓고 긍정적인 흐름을 읽는 방향입니다.' },
    en: { term: 'Upright', hanja: '', short: 'the card read upright', desc: 'A drawn card placed upright, read for its forward flow.' },
    match: { ko: ['정방향'], en: ['upright'] } },
  { id: 'yeokbanghyang', group: 'face',
    ko: { term: '역방향', hanja: '逆方向', short: '카드를 거꾸로 놓고 읽는 방향', desc: '카드를 거꾸로 놓았을 때로, 흐름이 막히거나 안쪽을 돌아보라는 신호로 읽습니다.' },
    en: { term: 'Reversed', hanja: '', short: 'the card read upside down', desc: 'A card drawn reversed, read as a blocked flow or an inward check.' },
    match: { ko: ['역방향'], en: ['reversed'] } },
  { id: 'tarot', group: 'face',
    ko: { term: '타로', hanja: 'Tarot', short: '카드 3장으로 흐름을 보는 것', desc: '메이저 아르카나 22장 중 3장을 뽑아 현재 흐름·장애와 전환·향후 방향을 읽습니다.' },
    en: { term: 'Tarot', hanja: '', short: 'three cards for the flow ahead', desc: 'Three cards drawn from the 22 Major Arcana, read for present flow, obstacle and next direction.' },
    match: { ko: ['타로'], en: ['tarot'] } },
  { id: 'majorarcana', group: 'face',
    ko: { term: '메이저 아르카나', hanja: 'Major Arcana', short: '타로 22장의 큰 카드', desc: '바보부터 세계까지 22장으로, 인생의 큰 장면과 흐름을 상징합니다.' },
    en: { term: 'Major Arcana', hanja: '', short: 'the 22 great cards of tarot', desc: 'The 22 cards from The Fool to The World, symbolising the big scenes of a life.' },
    match: { ko: ['메이저 아르카나'], en: ['major arcana'] } },
  { id: 'grandsynthesis', group: 'face', inline: true,
    ko: { term: 'Grand Synthesis', hanja: '', short: '7축 교차 해석', desc: '사주·별자리·MBTI·이름·타로·관상·손금을 교차해 한 번에 정리한 정밀 총평입니다.' },
    en: { term: 'Grand Synthesis', hanja: '', short: 'the seven-lens cross-reading', desc: 'An in-depth synthesis crossing saju, zodiac, MBTI, name, tarot, face and palm.' },
    match: { ko: ['Grand Synthesis'], en: ['grand synthesis'] } },
  { id: 'suhwagyeje', group: 'face',
    ko: { term: '수화기제', hanja: '水火旣濟', short: '물과 불이 서로 균형을 이루는 조합', desc: '차가운 현실 감각(수)과 뜨거운 추진력(화)이 서로를 살려 균형을 이루는 드문 조합입니다.' },
    en: { term: 'water–fire balance', hanja: '', short: 'cool sense and hot drive in balance', desc: 'A rare pairing where cool real-world sense and hot drive keep each other in balance.' },
    match: { ko: ['수화기제'], en: ['water–fire balance', 'water-fire balance'] } }
];

const GLOSSARY_MAP = {};
GLOSSARY_LIST.forEach(g => { GLOSSARY_MAP[g.id] = g; });
let GLOSSARY_TOTAL = GLOSSARY_LIST.length;

function glossEntry(id) { return GLOSSARY_MAP[id] || null; }
function glossField(id, field) {
  const g = GLOSSARY_MAP[id];
  if (!g) return '';
  const d = g[lang] || g.ko;
  return d[field] || '';
}

/* ---------- popover / bottom sheet ---------- */
function openGloss(id, trigger) {
  const g = GLOSSARY_MAP[id];
  if (!g) return;
  const d = g[lang] || g.ko;
  const sheet = $('gloss-sheet');
  if (!sheet) return;
  const grp = GLOSSARY_GROUPS.find(x => x.id === g.group);
  const catEl = $('gloss-sheet-cat');
  const titleEl = $('gloss-sheet-title');
  const shortEl = $('gloss-sheet-short');
  const descEl = $('gloss-sheet-desc');
  if (catEl) catEl.textContent = grp ? T(grp.ko, grp.en) : '';
  if (titleEl) titleEl.textContent = (d.term || '') + (d.hanja && d.hanja !== d.term ? ' ' + d.hanja : '');
  if (shortEl) shortEl.textContent = d.short || '';
  if (descEl) descEl.textContent = d.desc || '';
  sheet.hidden = false;
  sheet.dataset.term = id;
  document.body.classList.add('gloss-open');
  const okBtn = sheet.querySelector('.gloss-ok');
  if (okBtn) { try { okBtn.focus({ preventScroll: true }); } catch (_) { okBtn.focus(); } }
  if (trigger && trigger.setAttribute) trigger.setAttribute('aria-expanded', 'true');
}
function closeGloss() {
  const sheet = $('gloss-sheet');
  if (!sheet || sheet.hidden) return;
  sheet.hidden = true;
  document.body.classList.remove('gloss-open');
}
function initGlossaryUI() {
  if (initGlossaryUI._done) return;
  initGlossaryUI._done = true;
  document.addEventListener('click', e => {
    const t = e.target && e.target.closest ? e.target.closest('.gloss-term, .gloss-chip') : null;
    if (t) {
      e.preventDefault();
      openGloss(t.dataset.term, t);
      return;
    }
    if (e.target && e.target.closest && e.target.closest('[data-gloss-close]')) closeGloss();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeGloss(); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGlossaryUI);
else initGlossaryUI();

/* ---------- collapsible glossary dictionary (Overview bottom) ---------- */
function glossDictHtml() {
  const groupsHtml = GLOSSARY_GROUPS.map(grp => {
    const items = GLOSSARY_LIST.filter(g => g.group === grp.id);
    if (!items.length) return '';
    const rows = items.map(g => {
      const d = g[lang] || g.ko;
      return `<details class="gd-item"><summary><b>${escapeHtml(d.term)}</b>${d.hanja && d.hanja !== d.term ? `<em class="gd-hanja">${escapeHtml(d.hanja)}</em>` : ''}<span class="gd-short">${escapeHtml(d.short)}</span></summary><p class="gd-desc">${escapeHtml(d.desc)}</p></details>`;
    }).join('');
    return `<div class="gd-group"><h5 class="gd-group-title">${escapeHtml(T(grp.ko, grp.en))}</h5><div class="gd-grid">${rows}</div></div>`;
  }).join('');
  return `<details class="report-block gloss-dict" id="gloss-dict">
    <summary class="gd-summary"><span class="gd-head"><span class="gd-ico" aria-hidden="true">📖</span>${T('용어 쉬운 사전', 'Easy Glossary')}</span><small>${T(`사주·관상·손금 용어 ${GLOSSARY_TOTAL}개를 쉬운 한 줄로 정리 · 눌러서 펼치기`, `${GLOSSARY_TOTAL} saju, face and palm terms explained plainly · tap to open`)}</small></summary>
    <div class="gd-body">
      <p class="gd-lead">${T('리포트에 나오는 전문 용어를 누르면 쉬운 설명이 열립니다. 본문의 점선 밑줄 용어를 눌러도 같은 설명 카드가 뜹니다.', 'Tap a term to open its plain-language explanation. Dotted-underlined terms in the report open the same card.')}</p>
      ${groupsHtml}
    </div>
  </details>`;
}

/* ---------- inline glossary decoration ---------- */
const GLOSS_SKIP_SELECTOR = [
  'script', 'style', 'noscript', 'svg', 'canvas', 'button', 'summary', 'option', 'select', 'textarea', 'label',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  '.no-gloss', '.gloss-term', '.gloss-chip', '.gloss-chip-row', '.gloss-dict', '.gloss-sheet',
  '.paywall-blur', '.paywall-overlay', '.pillar-top', '.pillar-god', '.daeun-gz', '.daeun-age',
  '.sw-gz', '.sw-yr', '.sw-score', '.mo-label', '.mo-score', '.chip', '.today-pill', '.kw-chips',
  '.st-head', '.rm-head', '.past-head', '.past-basis', '.tarot-mini-role', '.tarot-mini-orient',
  '.archetype', '.report-meta', '.score-strip', '.report-tabs', '.owner-bar', '.brand',
  '.face-preview-grid', '.feat-preview-card'
].join(',');

function glossEscRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

function glossLangPatterns(langKey) {
  const pairs = [];
  GLOSSARY_LIST.forEach(g => {
    const list = (g.match && g.match[langKey]) || [];
    list.forEach(t => {
      if (!t) return;
      let pat = glossEscRe(t);
      if (/^[A-Za-z]/.test(t)) pat = '(?<![A-Za-z])' + pat + '(?![A-Za-z])';
      pairs.push({ pat, id: g.id, len: t.length, lit: t });
    });
  });
  pairs.sort((a, b) => b.len - a.len);
  const byLower = new Map();
  pairs.forEach(p => { const k = p.lit.toLowerCase(); if (!byLower.has(k)) byLower.set(k, p.id); });
  const ids = new Set(pairs.map(p => p.id));
  return { pairs, byLower, totalIds: ids.size };
}

function escGlossText(s) {
  return String(s).replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
}

function decorateGlossary(root) {
  if (!root) return;
  const langKey = lang === 'ko' ? 'ko' : 'en';
  const { pairs, byLower, totalIds } = glossLangPatterns(langKey);
  if (!pairs.length) return;
  const re = new RegExp(pairs.map(p => '(' + p.pat + ')').join('|'), langKey === 'en' ? 'gi' : 'g');

  // remember focus-card text before decoration (for chip rows)
  const cardTexts = Array.from(root.querySelectorAll('.focus-card')).map(el => ({ el, text: el.textContent || '' }));

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = node.parentElement;
      if (!p) return NodeFilter.FILTER_REJECT;
      if (p.closest(GLOSS_SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  const used = new Set();
  const wrapped = [];
  const hintDone = new Set();

  for (const node of nodes) {
    const text = node.nodeValue;
    re.lastIndex = 0;
    let m;
    let last = 0;
    let out = '';
    let changed = false;
    while ((m = re.exec(text)) !== null) {
      if (m[0] === '') { re.lastIndex++; continue; }
      const raw = m[0];
      const id = byLower.get(raw.toLowerCase());
      if (!id) continue;
      if (used.has(id)) continue;
      const g = GLOSSARY_MAP[id];
      if (!g) continue;
      const d = g[langKey] || g.ko;
      const rest = text.slice(m.index + raw.length);
      const followedByParen = /^\s*\(/.test(rest);
      const showHint = !!g.inline && !hintDone.has(id) && !followedByParen;
      out += escGlossText(text.slice(last, m.index));
      out += `<button type="button" class="gloss-term" data-term="${id}" aria-haspopup="dialog" aria-expanded="false" aria-label="${escGlossText(d.term)} — ${escGlossText(T('설명 보기', 'see explanation'))}">${escGlossText(raw)}`;
      if (showHint) {
        out += `<span class="gloss-inline">(${escGlossText(d.short)})</span>`;
        hintDone.add(id);
      }
      out += `</button>`;
      last = m.index + raw.length;
      used.add(id);
      wrapped.push(id);
      changed = true;
      if (used.size >= totalIds) break;
    }
    if (!changed) continue;
    out += escGlossText(text.slice(last));
    const frag = document.createRange().createContextualFragment(out);
    node.parentNode.replaceChild(frag, node);
  }

  // per-card tappable term chips (terms that appear in the card)
  cardTexts.forEach(({ el, text }) => {
    const ids = [];
    GLOSSARY_LIST.forEach(g => {
      if (ids.length >= 6) return;
      const pats = (g.match && g.match[langKey]) || [];
      if (!pats.length) return;
      const hit = pats.some(t => {
        let pat = glossEscRe(t);
        if (/^[A-Za-z]/.test(t)) pat = '(?<![A-Za-z])' + pat + '(?![A-Za-z])';
        try { return new RegExp(pat, langKey === 'en' ? 'i' : '').test(text); } catch (_) { return false; }
      });
      if (hit) ids.push(g.id);
    });
    if (!ids.length) return;
    const row = document.createElement('div');
    row.className = 'gloss-chip-row';
    row.innerHTML = `<span class="gcr-label">${escapeHtml(T('용어', 'Terms'))}</span>` +
      ids.map(id => {
        const d = GLOSSARY_MAP[id][langKey] || GLOSSARY_MAP[id].ko;
        return `<button type="button" class="gloss-chip" data-term="${id}" aria-haspopup="dialog" aria-label="${escapeHtml(d.term)} — ${escapeHtml(T('설명 보기', 'see explanation'))}">${escapeHtml(d.term)}<span class="gc-q" aria-hidden="true">?</span></button>`;
      }).join('');
    el.appendChild(row);
  });

  window.__fateGloss = { wrapped: wrapped.slice(), count: wrapped.length };
}

/* ---------- honest 3-state face/palm descriptor ---------- */
function facePalmState(d) {
  const f = (d && d.faceFeatures) || [];
  const p = (d && d.palmFeatures) || [];
  if (f.length || p.length) return 'features';
  if (d && (d.faceUploaded || d.palmUploaded)) return 'photo';
  return 'none';
}
function axisInfoOf(d) {
  const f = (d && d.faceFeatures) || [];
  const p = (d && d.palmFeatures) || [];
  const labels = [];
  labels.push(T('사주', 'Saju'));
  labels.push(T('별자리', 'Zodiac'));
  labels.push(T('MBTI', 'MBTI'));
  if (d && d.nameInfo) labels.push(T('이름', 'Name'));
  labels.push(T('타로', 'Tarot'));
  if (f.length) labels.push(T('관상', 'Face'));
  if (p.length) labels.push(T('손금', 'Palm'));
  return { count: labels.length, labels };
}

/* ============================================================
   FateLens v2.8 — 화투 · 트럼프 · 주역 · 택일 용어 (v28 [?] 버튼)
   기존 GLOSSARY_LIST 뒤에 추가 — 인라인 자동 매칭(match)은 두지 않는다.
   ============================================================ */
GLOSSARY_GROUPS.push({ id: 'folk', ko: '화투 · 트럼프 · 주역 · 택일', en: 'Hwatu · Trump · I Ching · dates' });
[
  { id: 'hwatu', group: 'folk',
    ko: { term: '화투', hanja: '花鬪', short: '12달 × 4장 = 48장의 놀이딱지', desc: '1월부터 12월까지 달마다 꽃·동물 그림이 있는 4장씩, 모두 48장인 전통 놀이 카드입니다. 화투점은 같은 달 패를 맞추며 그날의 흐름을 읽던 집안 놀이(재수떼기·운수떼기)에서 출발했습니다.' },
    en: { term: 'Hwatu', hanja: '', short: '48 flower cards — 12 months × 4', desc: 'A traditional 48-card deck with four cards for each of the twelve months. Hwatu readings grew out of a household card-matching pastime (jaesu-ttigi) for reading the day’s flow.' } },
  { id: 'gwangcard', group: 'folk',
    ko: { term: '광', hanja: '光', short: '가장 높은 등급의 빛 패 (5장)', desc: '1·3·8·11·12월에 한 장씩, 모두 5장. 화투에서 가장 높은 등급(20끗)으로 귀인·전환점·큰 기회를 뜻합니다.' },
    en: { term: 'Gwang (light card)', hanja: '', short: 'the highest rank — five light cards', desc: 'One each in months 1, 3, 8, 11 and 12 — five cards in all. The top rank (20 points) and read as a benefactor, a turning point or a big opening.' } },
  { id: 'yeolkkeut', group: 'folk',
    ko: { term: '열끗', hanja: '', short: '동물·상징이 그려진 10끗 패 (9장)', desc: '2·4·5·6·7·8·9·10·12월의 그림 패 9장. 활동·이동·만남·변화의 기운을 뜻하며, 새 세 장(2·4·8월)을 모으면 고도리가 됩니다.' },
    en: { term: 'Yeol-kkeut (picture card)', hanja: '', short: 'ten-point picture cards (nine)', desc: 'Nine picture cards in months 2, 4, 5, 6, 7, 8, 9, 10 and 12. They read as movement, travel, meetings and change; the three bird cards (Feb, Apr, Aug) make Godori.' } },
  { id: 'ttiband', group: 'folk',
    ko: { term: '띠', hanja: '', short: '띠 모양 종이의 5끗 패 (10장)', desc: '5끗 짜리 띠 패 10장. 홍단(1·2·3월)·청단(6·9·10월)·초단(4·5·7월) 세 장씩과 어느 단에도 들지 않는 12월 비띠가 있습니다. 인연·계약·문서·약속의 기운을 뜻합니다.' },
    en: { term: 'Tti (ribbon card)', hanja: '', short: 'five-point ribbon cards (ten)', desc: 'Ten ribbon cards of five points: hongdan (Jan–Mar), cheongdan (Jun, Sep, Oct), chodan (Apr, May, Jul) and the unaffiliated December ribbon. They read as ties, contracts, documents and promises.' } },
  { id: 'picard', group: 'folk',
    ko: { term: '피', hanja: '皮', short: '식물만 그려진 0끗 패 (24장)', desc: '그림 없이 달의 식물만 그려진 0끗 패 24장. 홀로는 점수가 없지만 모이면 힘이 되며, 평범한 일상·기다림·조용한 축적의 기운을 뜻합니다. 두 장으로 계산하는 쌍피가 2장 있습니다.' },
    en: { term: 'Pi (plain card)', hanja: '', short: 'zero-point plain cards (24)', desc: 'Twenty-four plain cards with only the month’s plant: worth nothing alone but strong when they gather. They read as ordinary routine, waiting and quiet saving; two of them are double-pi cards.' } },
  { id: 'ssangpi', group: 'folk',
    ko: { term: '쌍피', hanja: '', short: '피 두 장으로 계산하는 특별한 피', desc: '11월 오동 쌍피와 12월 비 쌍피 두 장. 피 두 장으로 계산해 점수에서 유리하며, ‘두 배로 돌아오는 작은 복’으로 읽습니다.' },
    en: { term: 'Ssang-pi (double card)', hanja: '', short: 'a plain card worth two pi', desc: 'The November paulownia double-pi and the December rain double-pi. Each counts as two pi, read as a small blessing that returns doubled.' } },
  { id: 'samedal', group: 'folk',
    ko: { term: '같은 달 짝', hanja: '', short: '같은 달 패 두 장이 나란히', desc: '두 장이 같은 달이면 ‘짝’으로 보고 그 달의 메시지가 두 배로 선명해진다고 읽습니다. 같은 달 넉 장(사약)이 나오면 더 큰 보너스(+8)가 붙습니다.' },
    en: { term: 'Same-month pair', hanja: '', short: 'two cards of the same month', desc: 'When two cards share a month they make a pair and that month’s message reads twice as clear. All four cards of one month (yak) earn a larger bonus (+8).' } },
  { id: 'samgwang', group: 'folk',
    ko: { term: '삼광', hanja: '三光', short: '광 세 장을 모은 조합 (비광 없으면 3점)', desc: '광 세 장을 모은 조합. 12월 비광이 없으면 3점, 비광이 섞이면 비삼광으로 2점입니다. 큰 기회가 세 방향에서 함께 열린다는 뜻으로 읽습니다.' },
    en: { term: 'Samgwang — three gwang', hanja: '', short: 'three light cards — 3 points without bigwang', desc: 'Three gwang cards together: 3 points without the December bigwang, 2 points (bisamgwang) when it is included. Read as a big opening arriving from three sides at once.' } },
  { id: 'godori', group: 'folk',
    ko: { term: '고도리', hanja: '', short: '새 열끗 세 장(2·4·8월) — 5점', desc: '2월 꾀꼬리, 4월 두견새, 8월 기러기 세 열끗을 모은 조합으로 5점. 새가 날아오르듯 소식·만남·이동이 겹쳐 오는 흐름을 뜻합니다.' },
    en: { term: 'Godori — the three birds', hanja: '', short: 'the three bird cards (Feb, Apr, Aug) — 5 points', desc: 'The February warbler, April cuckoo and August geese: five points. Read as news, meetings and movement arriving together, like birds taking flight.' } },
  { id: 'hongdan', group: 'folk',
    ko: { term: '홍단', hanja: '紅短', short: '1·2·3월 붉은 띠 세 장 — 3점', desc: '1·2·3월의 붉은 띠 세 장을 모은 조합으로 3점. 새해의 좋은 소식이 약속·계약·문서로 이어지는 흐름을 뜻합니다.' },
    en: { term: 'Hongdan — red ribbon set', hanja: '', short: 'Jan–Mar red ribbons — 3 points', desc: 'The January, February and March red ribbons: three points. Good news of the new year carries into promises, contracts and documents.' } },
  { id: 'cheongdan', group: 'folk',
    ko: { term: '청단', hanja: '靑短', short: '6·9·10월 푸른 띠 세 장 — 3점', desc: '6·9·10월의 푸른 띠 세 장을 모은 조합으로 3점. 여름에서 가을로 이어지는 성실한 약속과 정산의 흐름을 뜻합니다.' },
    en: { term: 'Cheongdan — blue ribbon set', hanja: '', short: 'Jun · Sep · Oct blue ribbons — 3 points', desc: 'The June, September and October blue ribbons: three points. Steady promises and settling, carried from summer into autumn.' } },
  { id: 'chodan', group: 'folk',
    ko: { term: '초단', hanja: '草短', short: '4·5·7월 연한 띠 세 장 — 3점', desc: '4·5·7월의 연한 붉은 띠 세 장을 모은 조합으로 3점. 봄에서 여름으로 자라나는 새 일과 배움의 흐름을 뜻합니다.' },
    en: { term: 'Chodan — plain red ribbon set', hanja: '', short: 'Apr · May · Jul ribbons — 3 points', desc: 'The April, May and July plain ribbons: three points. New work and learning growing from spring into summer.' } },
  { id: 'juyeok', group: 'folk',
    ko: { term: '주역 64괘', hanja: '周易 六十四卦', short: '음(― ―)과 양(―) 6줄로 만든 64가지 괘', desc: '음·양을 나타내는 효 여섯 줄을 아래부터 위로 쌓아 만든 64가지 괘입니다. 각 괘에는 결단의 한 줄(살까/말까·연락/기다림·도전/보류)과 재물·인연·주의 풀이가 있습니다.' },
    en: { term: 'I Ching — 64 hexagrams', hanja: '', short: '64 patterns built from six yin/yang lines', desc: 'Sixty-four hexagrams, each made of six lines stacked from the bottom up. Each carries a one-line decision (buy/pass · reach out/wait · go/hold) and wealth, bond and caution readings.' } },
  { id: 'geonwicheon', group: 'folk',
    ko: { term: '건위천', hanja: '乾爲天', short: '주역 64괘의 첫 번째 괘 — 하늘', desc: '여섯 효가 모두 양(―)인 괘로 주역 64괘의 첫 번째입니다. 하늘처럼 굳센 창조의 기운, 주도권과 개척을 뜻합니다.' },
    en: { term: 'Geonwi-cheon (Qian, The Creative)', hanja: '乾爲天', short: 'the first of the 64 hexagrams — Heaven', desc: 'The first hexagram: all six lines yang. Creative force like heaven — initiative, pioneering and taking the lead.' } },
  { id: 'hyo', group: 'folk',
    ko: { term: '효', hanja: '爻', short: '괘를 이루는 여섯 줄', desc: '괘를 이루는 한 줄 한 줄을 효라고 합니다. 아래(초효)부터 위(상효)로 여섯 줄을 쌓아 하나의 괘를 만들고, 양(―)은 단단함, 음(― ―)은 유연함을 뜻합니다.' },
    en: { term: 'Yao (line)', hanja: '爻', short: 'one of the six lines of a hexagram', desc: 'Each line of a hexagram is a yao. Six lines are stacked from the bottom (first) to the top; a solid line is yang and a broken line is yin.' } },
  { id: 'sonnouneunnal', group: 'folk',
    ko: { term: '손 없는 날', hanja: '', short: '음력 9·10·19·20·29·30일', desc: '음력 날짜 끝자리가 9나 0인 날 — 음력 9·10·19·20·29·30일(그 달이 29일까지면 29일)입니다. 한국 민속에서 이사·개업·수리 같은 큰일을 피해 가며 좋은 날로 봅니다. 이 앱은 2024~2036년 실제 음력 표로 계산합니다.' },
    en: { term: 'Son-free day', hanja: '', short: 'lunar 9 · 10 · 19 · 20 · 29 · 30', desc: 'Days whose lunar date ends in 9 or 0: lunar 9, 10, 19, 20, 29 and 30 (29 if the month ends at 29). Korean folk custom treats them as good days for moving, opening or repairs. The app calculates them from a real lunar table for 2024–2036.' } },
  { id: 'sowoncard', group: 'folk',
    ko: { term: '소원 카드', hanja: '', short: '하트 9 — 바라는 일에 문이 열리는 카드', desc: '영어권 카드점에서 가장 밝게 읽는 하트 9. 바라는 일에 문이 열리는 자리로 보고, 4장 펼침에서도 보너스(+3)가 붙습니다.' },
    en: { term: 'Wish card — Nine of Hearts', hanja: '', short: 'the brightest card — an opening for what you wish', desc: 'The Nine of Hearts, read as the brightest card in English-language cartomancy: an opening for what you wish for. It adds a bonus (+3) in the four-card spread.' } },
  { id: 'spadea', group: 'folk',
    ko: { term: '스페이드 A', hanja: '', short: '전환의 카드 — 끝맺음과 새 시작의 문', desc: '끝맺음과 새 시작의 문. 겁주는 카드가 아니라 정리하고 매듭짓는 카드로 읽습니다.' },
    en: { term: 'Ace of Spades', hanja: '', short: 'the turning card — an ending and a new door', desc: 'The door between an ending and a new start: a card of clearing and tying off, not of fear.' } },
  { id: 'colorman', group: 'folk',
    ko: { term: '컬러 밸런스', hanja: '', short: '펼친 카드의 빨강 : 검정 비율', desc: '펼친 카드의 빨강(♥♦) 대 검정(♣♠) 비율. 빨강 우세는 열린 공기, 검정 우세는 노력과 점검, 반반은 내 선택에 달린 결과로 첫인상만 봅니다. 카드 개별 뜻이 우선입니다.' },
    en: { term: 'Colour balance', hanja: '', short: 'the red : black ratio of a spread', desc: 'The red (♥♦) to black (♣♠) ratio of the cards laid out: red majority is an open air, black majority is effort and review, an even split leaves it to your choice. Just a first impression — individual cards come first.' } },
  { id: 'cartomancy', group: 'folk',
    ko: { term: '카르토맨시 (트럼프 카드점)', hanja: '', short: '플레잉 카드 52장으로 읽는 서양 카드점', desc: '표준 52장(♥♦♣♠ × A~K) 플레잉 카드의 문양·숫자 상징을 읽는 서양 카드점입니다. 하트=감정·관계, 다이아=돈·재물, 클로버=일·행동, 스페이드=주의·전환으로 읽습니다.' },
    en: { term: 'Cartomancy (playing-card reading)', hanja: '', short: 'reading the 52-card playing deck', desc: 'Western divination with a standard 52-card deck (♥♦♣♠ × A–K): Hearts = emotion and relationships, Diamonds = money, Clubs = work and action, Spades = caution and transition.' } }
].forEach(function (g) { GLOSSARY_LIST.push(g); GLOSSARY_MAP[g.id] = g; });
GLOSSARY_TOTAL = GLOSSARY_LIST.length;


/* ============================================================
   FateLens v2.0 — app core (part 1)
   ============================================================ */
const STEMS = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const STEMS_KR = ['갑','을','병','정','무','기','경','신','임','계'];
const STEM_EL = ['wood','wood','fire','fire','earth','earth','metal','metal','water','water'];
const STEM_POL = [0,1,0,1,0,1,0,1,0,1];
const BR = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const BR_KR = ['자','축','인','묘','진','사','오','미','신','유','술','해'];
const BR_EL = ['water','earth','wood','wood','earth','fire','fire','earth','metal','metal','earth','water'];
const BR_MAIN_STEM = [9,5,0,1,4,2,3,5,6,7,4,8];

/* Normalize bilingual data records so L(record.field) works everywhere */
Object.keys(EL_META).forEach(k => {
  const e = EL_META[k];
  e.name = { ko: e.ko.name, en: e.en.name };
  e.short = { ko: e.ko.short, en: e.en.short };
  e.desc = { ko: e.ko.desc, en: e.en.desc };
  e.yong = { ko: e.ko.yong, en: e.en.yong };
});
Object.keys(DAY_MASTER_INFO).forEach(k => {
  const d0 = DAY_MASTER_INFO[k];
  DAY_MASTER_INFO[k] = {
    name: { ko: d0.ko.name, en: d0.en.name },
    img: { ko: d0.ko.img, en: d0.en.img },
    tag: { ko: d0.ko.tag, en: d0.en.tag },
    trait: { ko: d0.ko.trait, en: d0.en.trait }
  };
});
ZODIAC.forEach(z => {
  z.name = { ko: z.ko.name, en: z.en.name };
  z.el = { ko: z.ko.el, en: z.en.el };
  z.ruler = { ko: z.ko.ruler, en: z.en.ruler };
  z.trait = { ko: z.ko.trait, en: z.en.trait };
});
Object.keys(MBTI_DATA).forEach(k => {
  const m0 = MBTI_DATA[k];
  MBTI_DATA[k] = {
    title: { ko: m0.ko.title, en: m0.en.title },
    money: { ko: m0.ko.money, en: m0.en.money },
    love: { ko: m0.ko.love, en: m0.en.love },
    trap: { ko: m0.ko.trap, en: m0.en.trap }
  };
});

const PILLAR_LABEL = {
  hour: { ko: '시주', en: 'Hour' },
  day: { ko: '일주', en: 'Day' },
  month: { ko: '월주', en: 'Month' },
  year: { ko: '연주', en: 'Year' }
};
const STRENGTH_LABEL = {
  strong: { ko: '신강(身强)', en: 'Strong (身强)' },
  weak: { ko: '신약(身弱)', en: 'Weak (身弱)' },
  balanced: { ko: '중화(中和)', en: 'Balanced (中和)' }
};
const MONTH_SHORT_EN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

let lang = 'ko';
let gender = 'M', mbti = ['E','N','T','J'], topic = 'general';
let deckOrder = [], picked = [];
let faceUploaded = false, palmUploaded = false;
let selectedFace = new Set();
let selectedPalm = new Set();
let photoState = { face: null, palm: null };
let lastReportText = '';
let lastData = null;
let currentStep = 1;

const $ = id => document.getElementById(id);
const T = (ko, en) => (lang === 'ko' ? ko : en);
function L(o) {
  if (o == null) return '';
  if (typeof o === 'string') return o;
  return o[lang] != null ? o[lang] : (o.ko || '');
}
function Sget(key, vars) {
  let s = S[key] ? L(S[key]) : key;
  if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}
function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[ch]));
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0);
}

/* ---------- ten gods ---------- */
function tenGod(dayStem, targetStem) {
  const dEl = Math.floor(dayStem / 2);
  const tEl = Math.floor(targetStem / 2);
  const samePol = (dayStem % 2) === (targetStem % 2);
  const diff = (tEl - dEl + 5) % 5;
  return [
    samePol ? '비견' : '겁재',
    samePol ? '식신' : '상관',
    samePol ? '편재' : '정재',
    samePol ? '편관' : '정관',
    samePol ? '편인' : '정인'
  ][diff];
}
function godName(g) { return lang === 'ko' ? g : (TEN_GOD[g] ? TEN_GOD[g].en : g); }
function cardName(card) { return lang === 'ko' ? card.ko.name : card.en.name; }
function godDesc(g) { return lang === 'ko' ? TEN_GOD[g].ko : TEN_GOD[g].enDesc; }

/* ---------- pillars ---------- */
function calcDayPillar(y, m, d) {
  const anchor = Date.UTC(2000, 0, 1); // 戊午 = 54
  const target = Date.UTC(y, m - 1, d);
  const idx = ((54 + Math.round((target - anchor) / 86400000)) % 60 + 60) % 60;
  return { stem: idx % 10, br: idx % 12, idx };
}
function monthBranchForDate(m, d) {
  const md = m * 100 + d;
  let mBr = 1;
  if (md >= 204 && md < 306) mBr = 2;
  else if (md >= 306 && md < 405) mBr = 3;
  else if (md >= 405 && md < 506) mBr = 4;
  else if (md >= 506 && md < 606) mBr = 5;
  else if (md >= 606 && md < 707) mBr = 6;
  else if (md >= 707 && md < 808) mBr = 7;
  else if (md >= 808 && md < 908) mBr = 8;
  else if (md >= 908 && md < 1008) mBr = 9;
  else if (md >= 1008 && md < 1107) mBr = 10;
  else if (md >= 1107 && md < 1207) mBr = 11;
  else if (md >= 1207 || md < 106) mBr = 0;
  return mBr;
}
function monthPillar(yr, mo) {
  const mBr = monthBranchForDate(mo, 15);
  const sYear = (mo === 1) ? yr - 1 : yr; // Jan (before Ipchun) belongs to the previous solar year
  const yStem = (((sYear - 1984) % 60 + 60) % 60) % 10;
  const yinStart = [2, 4, 6, 8, 0][yStem % 5];
  const mStem = (yinStart + ((mBr - 2 + 12) % 12)) % 10;
  return { mStem, mBr };
}

const REL_PAIRS = [
  [0, 1, '자축합(土)', 'Zi–Chou combine (Earth)', 'accent'],
  [2, 11, '인해합(木)', 'Yin–Hai combine (Wood)', 'accent'],
  [3, 10, '묘술합(火)', 'Mao–Xu combine (Fire)', 'accent'],
  [4, 9, '진유합(金)', 'Chen–You combine (Metal)', 'accent'],
  [5, 8, '사신합(水)', 'Si–Shen combine (Water)', 'accent'],
  [6, 7, '오미합(土)', 'Wu–Wei combine (Earth)', 'accent'],
  [1, 9, '축유 반합(金)', 'Chou–You half-combine (Metal)', 'accent'],
  [2, 6, '인오 반합(火)', 'Yin–Wu half-combine (Fire)', 'accent'],
  [8, 0, '신자 반합(水)', 'Shen–Zi half-combine (Water)', 'accent'],
  [11, 3, '해묘 반합(木)', 'Hai–Mao half-combine (Wood)', 'accent'],
  [0, 6, '자오충', 'Zi–Wu clash', 'warn'],
  [1, 7, '축미충', 'Chou–Wei clash', 'warn'],
  [2, 8, '인신충', 'Yin–Shen clash', 'warn'],
  [3, 9, '묘유충', 'Mao–You clash', 'warn'],
  [4, 10, '진술충', 'Chen–Xu clash', 'warn'],
  [5, 11, '사해충', 'Si–Hai clash', 'warn'],
  [2, 5, '인사형(문서·이동 주의)', 'Yin–Si punishment (documents · moves)', 'warn'],
  [1, 10, '축술형(재고·관계 마찰)', 'Chou–Xu punishment (stock · friction)', 'warn'],
  [0, 3, '자묘형', 'Zi–Mao punishment', 'warn']
];
function detectRelations(branches) {
  const rels = [];
  const present = branches.filter(b => b !== null);
  const has = (a, b) => present.includes(a) && present.includes(b);
  REL_PAIRS.forEach(([a, b, ko, en, cls]) => {
    if (has(a, b)) rels.push({ ko, en, cls });
  });
  return rels.slice(0, 4);
}

function calcSaju(dateStr, timeVal, genderVal) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const afterIpchun = (m > 2) || (m === 2 && d >= 4);
  const sYear = afterIpchun ? y : y - 1;
  const yIdx = ((sYear - 1984) % 60 + 60) % 60;
  const yStem = yIdx % 10, yBr = yIdx % 12;

  const mBr = monthBranchForDate(m, d);
  const yinStart = [2, 4, 6, 8, 0][yStem % 5];
  const mStem = (yinStart + ((mBr - 2 + 12) % 12)) % 10;
  const dayP = calcDayPillar(y, m, d);

  let hPillar = null;
  if (timeVal !== 'unknown') {
    const hBr = Number(timeVal);
    const ziStart = [0, 2, 4, 6, 8][dayP.stem % 5];
    hPillar = { stem: (ziStart + hBr) % 10, br: hBr };
  }

  const pillars = [
    { key: 'hour', p: hPillar },
    { key: 'day', p: { stem: dayP.stem, br: dayP.br }, isDay: true },
    { key: 'month', p: { stem: mStem, br: mBr } },
    { key: 'year', p: { stem: yStem, br: yBr } }
  ];

  const elCount = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  let support = 0, drain = 0;
  const dEl = STEM_EL[dayP.stem];
  const genMap = { wood: 'water', fire: 'wood', earth: 'fire', metal: 'earth', water: 'metal' };
  pillars.forEach(item => {
    if (!item.p) return;
    [STEM_EL[item.p.stem], BR_EL[item.p.br]].forEach((el, idx) => {
      elCount[el]++;
      const weight = item.key === 'month' && idx === 1 ? 2 : 1;
      if (el === dEl || el === genMap[dEl]) support += weight;
      else drain += weight;
    });
  });

  const isStrong = support >= drain;
  let strengthKey = isStrong ? 'strong' : (support <= drain - 3 ? 'weak' : 'balanced');
  const yongEl = isStrong
    ? Object.entries(elCount).filter(([k]) => k !== dEl && k !== genMap[dEl]).sort((a, b) => a[1] - b[1])[0][0]
    : genMap[dEl];

  const isYangYear = STEM_POL[yStem] === 0;
  const forward = (isYangYear && genderVal === 'M') || (!isYangYear && genderVal === 'F');
  const dayInTerm = ((d - 4) % 30 + 30) % 30;
  const startAge = Math.max(1, Math.min(10, Math.round((forward ? (30 - dayInTerm) : dayInTerm) / 3) || 1));

  const curAge = 2026 - y;
  const daeun = [];
  for (let k = 1; k <= 6; k++) {
    const step = forward ? k : -k;
    const ds = (mStem + step + 100) % 10;
    const db = (mBr + step + 120) % 12;
    const a0 = startAge + (k - 1) * 10;
    daeun.push({
      stem: ds, br: db,
      godStem: tenGod(dayP.stem, ds),
      godBr: tenGod(dayP.stem, BR_MAIN_STEM[db]),
      a0, a1: a0 + 9, yr0: y + a0, yr1: y + a0 + 9,
      current: curAge >= a0 && curAge <= a0 + 9
    });
  }

  // 5-year Sewoon (2026~2030)
  const sewoon = [2026, 2027, 2028, 2029, 2030].map(yr => {
    const idx = ((yr - 1984) % 60 + 60) % 60;
    const ys = idx % 10, yb = idx % 12;
    const gs = tenGod(dayP.stem, ys);
    const gb = tenGod(dayP.stem, BR_MAIN_STEM[yb]);
    const clash = ((yb - dayP.br + 12) % 12 === 6);
    const elGood = (STEM_EL[ys] === yongEl || BR_EL[yb] === yongEl);
    let score = 62 + (elGood ? 18 : 0) + (['정인','편인','정재','편재','정관'].includes(gs) ? 10 : 0) - (clash ? 14 : 0) - (['겁재','편관'].includes(gs) ? 8 : 0);
    score = Math.max(38, Math.min(95, score));
    return { yr, ys, yb, gs, gb, clash, elGood, score };
  });

  const rels = detectRelations([hPillar ? hPillar.br : null, dayP.br, mBr, yBr]);
  return { y, m, d, dayStem: dayP.stem, dayBr: dayP.br, pillars, elCount, strengthKey, yongEl, forward, daeun, sewoon, rels };
}

/* ---------- Today's fortune ---------- */
const TODAY_ADVICE = {
  '비견': { ko: '내 페이스대로 밀고 가기 좋은 날. 남과의 비교·경쟁은 내려놓으세요.', en: 'A good day to move at your own pace; drop comparison and rivalry.' },
  '겁재': { ko: '지출과 경쟁이 튀는 날. 큰 결제·보증은 하루 미루세요.', en: 'Spending and rivalry surface today; postpone big payments or guarantees by a day.' },
  '식신': { ko: '꾸준히 만들고 정리한 것이 결과로 남는 날. 실무·생산에 집중하세요.', en: 'What you make and tidy steadily stays as results; focus on craft and output.' },
  '상관': { ko: '틀을 깨는 아이디어가 오르는 날. 말은 부드럽게, 실행은 과감하게.', en: 'Mould-breaking ideas rise; keep words gentle and execution bold.' },
  '편재': { ko: '기회와 거래가 움직이는 날. 작은 제안·연락을 먼저 건네보세요.', en: 'Opportunity and deals move; make the small proposal or call first.' },
  '정재': { ko: '수입·정산이 반듯하게 쌓이는 날. 장부와 계약을 정리하기 좋습니다.', en: 'Income and settlement stack up cleanly; good for tidying accounts and contracts.' },
  '편관': { ko: '압박과 책임이 몰리는 날. 우선순위 하나만 잡고 버티면 실력이 됩니다.', en: 'Pressure and responsibility pile up; hold one priority and endurance turns into skill.' },
  '정관': { ko: '질서와 신뢰가 힘을 발휘하는 날. 약속과 서류를 단정히 챙기세요.', en: 'Order and trust work for you; tend promises and paperwork neatly.' },
  '편인': { ko: '새 도구·기획이 꿰뚫는 날. 배움과 아이디어 메모에 시간을 쓰세요.', en: 'New tools and ideas cut through; spend time learning and noting ideas.' },
  '정인': { ko: '공부·문서·조력자의 도움이 채워지는 날. 도움을 청하고 배움에 투자하세요.', en: 'Study, documents and helpers fill up; ask for help and invest in learning.' }
};
const GOD_GOOD = { '정인': 8, '편인': 4, '정재': 7, '편재': 6, '정관': 7, '식신': 8, '상관': 3, '비견': 3, '겁재': -5, '편관': -4 };
const SIX_HARMONY = [[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]];

function computeToday(saju) {
  const now = new Date();
  const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
  const p = calcDayPillar(y, m, d);
  const god = tenGod(saju.dayStem, p.stem);
  let score = 62 + (GOD_GOOD[god] || 0);
  const diffBr = ((p.br - saju.dayBr) + 12) % 12;
  let rel = 'none';
  if (diffBr === 6) { score -= 9; rel = 'clash'; }
  else if (SIX_HARMONY.some(([a, b]) => (p.br === a && saju.dayBr === b) || (p.br === b && saju.dayBr === a))) { score += 6; rel = 'combine'; }
  const elGood = (STEM_EL[p.stem] === saju.yongEl || BR_EL[p.br] === saju.yongEl);
  if (elGood) score += 6;
  if (STEM_EL[p.stem] === saju.yongEl && BR_EL[p.br] === saju.yongEl) score += 3;
  score = Math.max(32, Math.min(96, Math.round(score)));
  const cardIdx = hashStr(`${y}-${m}-${d}-${saju.dayStem}-${saju.dayBr}`) % 22;
  const rev = (hashStr(`${y}-${m}-${d}-rev-${saju.dayStem}`) % 100) < 30;
  return { y, m, d, p, god, score, rel, elGood, card: TAROT[cardIdx], rev };
}
function todayAdviceString(today) {
  let s = L(TODAY_ADVICE[today.god]);
  if (today.rel === 'clash') s += ' ' + T('일지 충(冲)이 겹쳐 이동·계약·감정 충돌을 줄이세요.', 'A clash with your day branch — limit travel, contracts and emotional collisions.');
  else if (today.rel === 'combine') s += ' ' + T('일지 합이 들어와 약속·협업·관계에 좋습니다.', 'A combination with your day branch favours appointments, collaboration and relationships.');
  return s;
}

/* ---------- Monthly & annual ---------- */
function computeMonthly(saju, yr, curMonth) {
  const out = [];
  for (let mo = 1; mo <= 12; mo++) {
    const { mStem, mBr } = monthPillar(yr, mo);
    const gs = tenGod(saju.dayStem, mStem);
    const gb = tenGod(saju.dayStem, BR_MAIN_STEM[mBr]);
    const clash = ((mBr - saju.dayBr + 12) % 12 === 6);
    const elGood = (STEM_EL[mStem] === saju.yongEl || BR_EL[mBr] === saju.yongEl);
    const gGood = { '정인': 9, '편인': 4, '정재': 8, '편재': 8, '정관': 8, '식신': 8, '상관': 3, '비견': 2, '겁재': -6, '편관': -5 };
    let sc = 60 + (gGood[gs] || 0) + (elGood ? 10 : 0) - (clash ? 11 : 0) + (['정재','편재','식신','정인'].includes(gb) ? 4 : 0);
    sc = Math.max(35, Math.min(95, Math.round(sc)));
    out.push({ mo, mStem, mBr, gs, gb, clash, elGood, score: sc, isNow: mo === curMonth });
  }
  return out;
}
const GOD_THEME = {
  '비견': { ko: '동료·경쟁·독립심이 커지는 해 — 내 이름으로 하는 일에 힘이 실립니다.', en: 'Peers, competition and independence grow — work under your own name gains force.' },
  '겁재': { ko: '판이 커지고 지출도 함께 커지는 해 — 경쟁과 새는 돈을 먼저 막으세요.', en: 'The field widens and so does spending — plug leaks and rivalry first.' },
  '식신': { ko: '꾸준한 생산·콘텐츠·실무가 결과로 남는 해 — 쌓는 만큼 남습니다.', en: 'Steady production, content and craft remain as results — what you build stays.' },
  '상관': { ko: '묵은 틀을 깨고 전환하는 해 — 표현과 개편이 기회가 됩니다.', en: 'A year to break old moulds and pivot — expression and reorganisation become opportunity.' },
  '편재': { ko: '거래·사업·기회가 넓어지는 해 — 유동 자금 관리가 핵심입니다.', en: 'Deals, business and opportunity widen — managing liquid funds is key.' },
  '정재': { ko: '수입과 정착이 단단해지는 해 — 저축·계약을 정리하기 좋습니다.', en: 'Income and settling firm up — a good year to tidy savings and contracts.' },
  '편관': { ko: '압박·시험·책임이 몰리는 해 — 버티면 권한과 실력이 커집니다.', en: 'Pressure, tests and responsibility gather — endurance grows authority and skill.' },
  '정관': { ko: '자리·직함·신뢰가 잡히는 해 — 반듯한 평가와 인연이 옵니다.', en: 'Position, title and trust settle — fair evaluation and ties arrive.' },
  '편인': { ko: '기획·특수 기술·새 도구로 돌파하는 해 — 배움이 무기입니다.', en: 'A year breaking through with planning, niche skills and new tools — learning is the weapon.' },
  '정인': { ko: '공부·문서·조력자가 채워지는 해 — 자격·계약·후원에 좋습니다.', en: 'Study, documents and helpers fill up — good for qualifications, contracts and sponsors.' }
};
function yearTone(score) {
  if (score >= 76) return { ko: '확장기', en: 'Expansion' };
  if (score >= 56) return { ko: '안정기', en: 'Steady' };
  return { ko: '조정기', en: 'Caution' };
}

/* ---------- Past turning points (v2.9 — 연도·나이 오름차순 + 건강·가족 테마) ---------- */
const PAST_CATS = {
  money: { ko: '재물·수입', en: 'Wealth · income' },
  love: { ko: '관계·인연', en: 'Relationships' },
  doc: { ko: '문서·자격', en: 'Documents · study' },
  turn: { ko: '전환·이동', en: 'Turn · move' },
  health: { ko: '건강·질병·수술', en: 'Health · illness · surgery' },
  family: { ko: '부모님·가족 큰 변동', en: 'Parents · family change' }
};
const PAST_XING = [[2, 5], [1, 10], [0, 3]]; /* 인사형 · 축술형 · 자묘형 */
function pastHasXing(a, b) {
  if (a == null || b == null) return false;
  return PAST_XING.some(p => (a === p[0] && b === p[1]) || (a === p[1] && b === p[0]));
}
function computePastEvents(saju) {
  const curYear = new Date().getFullYear();
  const birthYear = saju.y;
  const pillarOf = k => (saju.pillars || []).filter(p => p.key === k && p.p)[0];
  const yP = pillarOf('year'), mP = pillarOf('month');
  const yearBr = yP ? yP.p.br : null, monthBr = mP ? mP.p.br : null;
  const all = [];
  for (let yr = birthYear + 1; yr < curYear; yr++) {
    const age = yr - birthYear + 1;
    if (age < 5) continue;
    const idx = ((yr - 1984) % 60 + 60) % 60;
    const ys = idx % 10, yb = idx % 12;
    const gs = tenGod(saju.dayStem, ys);
    const gb = tenGod(saju.dayStem, BR_MAIN_STEM[yb]);
    const clash = ((yb - saju.dayBr + 12) % 12 === 6);
    const yearClash = yearBr != null && ((yb - yearBr + 12) % 12 === 6);
    const monthClash = monthBr != null && ((yb - monthBr + 12) % 12 === 6);
    const xing = pastHasXing(yb, saju.dayBr) || pastHasXing(yb, monthBr) || pastHasXing(yb, yearBr);
    const du = saju.daeun.find(d => age >= d.a0 && age <= d.a1);
    const duGod = du ? du.godStem : null;
    const duStart = !!(du && age === du.a0);
    const elGood = (STEM_EL[ys] === saju.yongEl || BR_EL[yb] === saju.yongEl);
    /* 귀인·조력(용신 오행 + 인성) = 돌봄·회복의 힘 */
    const noble = !!(elGood && ['정인', '편인'].includes(gs));
    const cats = { money: 0, love: 0, doc: 0, turn: 0, health: 0, family: 0 };
    if (['편재','정재'].includes(gs) || ['편재','정재'].includes(gb)) cats.money += 2;
    if (elGood && ['편재','정재','식신'].includes(gs)) cats.money += 1;
    if (clash) cats.love += 1;
    if (['비견','겁재'].includes(gs) || ['비견','겁재'].includes(duGod)) cats.love += 1;
    if (['정인','편인'].includes(gs) || ['정인','편인'].includes(duGod)) cats.doc += 2;
    if (['상관','편관'].includes(gs)) cats.turn += 2;
    if (clash) cats.turn += 2;
    if (duStart) cats.turn += 2;
    /* 건강·질병·수술 — 충·형 + 편관/겁재/상관 기운 (조심·돌봄·회복 관점) */
    if (age >= 12) {
      if (clash) cats.health += 2;
      if (xing) cats.health += 2;
      if (['편관','겁재','상관'].includes(gs)) cats.health += 1;
      if (['편관','겁재'].includes(gb)) cats.health += 1;
      if (elGood && ['정인','식신'].includes(gs)) cats.health += 1;
    }
    /* 부모님·가족 큰 변동(사별·건강) — 부모·가정궁(연주·월주)의 충·형 + 전환 대운 */
    if (yearClash || monthClash) cats.family += 2;
    if (xing) cats.family += 1;
    if (['정인','편인'].includes(gs) || ['정인','편인'].includes(duGod)) cats.family += 1;
    if (duStart) cats.family += 1;
    const catKeys = Object.keys(cats).filter(k => cats[k] > 0).sort((a, b) => cats[b] - cats[a]);
    if (!catKeys.length) continue;
    const cat = catKeys[0];
    const intensity = Object.keys(cats).reduce((s, k) => s + cats[k], 0) + (elGood ? 1 : 0) + (clash ? 1 : 0);
    if (intensity <= 0) continue;
    all.push({ yr, age, ys, yb, gs, gb, clash, xing, yearClash, monthClash, noble, duGod, duStart, elGood, cat, intensity, cats });
  }
  /* 주제별 대표 1건씩 → 총 6건, 연도·나이 오름차순(어린 시절 → 20대 → 30대 → 40대 → 최근) */
  const chosen = [];
  const seen = new Set();
  ['money','love','doc','turn','health','family'].forEach(c => {
    const best = all.filter(e => e.cat === c).sort((a, b) => b.intensity - a.intensity || b.yr - a.yr)[0];
    if (best && !seen.has(best.yr)) { chosen.push(best); seen.add(best.yr); }
  });
  const rest = all.filter(e => !seen.has(e.yr)).sort((a, b) => b.intensity - a.intensity || b.yr - a.yr);
  for (const e of rest) {
    if (chosen.length >= 6) break;
    chosen.push(e); seen.add(e.yr);
  }
  return chosen.sort((a, b) => a.yr - b.yr || a.age - b.age).slice(0, 6);
}
function pastDesc(e) {
  const g = godName(e.gs);
  if (e.cat === 'money') return T(`${g} 세운${e.duGod ? ` × ${godName(e.duGod)} 대운` : ''}이 겹쳐 수입·거래·자산에 변화가 생기기 쉬운 해`, `${g} year pillar${e.duGod ? ` × ${godName(e.duGod)} luck cycle` : ''} overlapping — income, deals or assets likely shifted`);
  if (e.cat === 'love') return T(`${g}${e.clash ? ' · 일지 충' : ''} — 관계·동거·이별·이동처럼 인연의 결이 바뀌기 쉬운 해`, `${g}${e.clash ? ' · day-branch clash' : ''} — ties, cohabitation, partings or moves easily shifted`);
  if (e.cat === 'doc') return T('정인·편인 기운 — 시험·계약·문서·자격·스승의 인연이 움직이는 해', 'Resource energy — exams, contracts, documents, qualifications or mentors moved');
  if (e.cat === 'health') return T(`건강 관리에 유의하면 좋은 해 — ${e.clash || e.xing ? '일지 충·형' : '기운의 변화'}${e.duGod ? `과 ${godName(e.duGod)} 대운` : ''}이 겹쳐 무리한 일정·수면 부족·수술·검진 같은 몸의 변동이 생기기 쉬운 때.${e.noble ? ' 곁에 도와주는 귀인이 있어 회복은 빠릅니다.' : ''} 정기 검진과 휴식으로 미리 돌보면 가볍게 넘어갑니다.`, `A year to look after your health — ${e.clash || e.xing ? 'a day-branch clash or punishment' : 'a shift in energy'}${e.duGod ? ` with a ${godName(e.duGod)} luck cycle` : ''} overlapping: long hours, poor sleep, a check-up or procedure may come up.${e.noble ? ' A helpful benefactor is near, so recovery is quick.' : ''} Regular check-ups and rest keep it light.`);
  if (e.cat === 'family') return T(`부모님·가족의 건강과 큰 변동을 곁에서 돌보면 좋은 해 — ${e.yearClash || e.monthClash ? '부모·가족 궁의 충' : '가정궁 기운의 변화'}${e.xing ? '과 형' : ''}${e.duStart ? ', 전환 대운' : ''}이 겹쳐 부모님의 건강·사별·이사·돌봄 같은 가족의 큰 변화가 생기기 쉬운 때. 평소보다 자주 안부를 전하고 검진·돌봄을 챙기면 마음이 놓입니다.`, `A year to care for parents and family through change — ${e.yearClash || e.monthClash ? 'a clash in the parents/family palace' : 'a shift in the family palace'}${e.xing ? ' and a punishment' : ''}${e.duStart ? ', with a luck-cycle change' : ''}: a parent's health, a parting, a move or caregiving may need attention. Check in more often and tend check-ups and care.`);
  return T(`${e.clash ? '일지 충(冲)과 ' : ''}${e.duStart ? '대운 전환과 ' : ''}${g} — 직업·거처·방향이 바뀌기 쉬운 전환의 해`, `${e.clash ? 'day-branch clash + ' : ''}${e.duStart ? 'luck-cycle change + ' : ''}${g} — a turning year for work, residence or direction`);
}

/* ---------- Zodiac ---------- */
function getZodiac(m, d) {
  const md = m * 100 + d;
  if (md >= 120 && md <= 218) return ZODIAC[1];
  if (md >= 219 && md <= 320) return ZODIAC[2];
  if (md >= 321 && md <= 419) return ZODIAC[3];
  if (md >= 420 && md <= 520) return ZODIAC[4];
  if (md >= 521 && md <= 621) return ZODIAC[5];
  if (md >= 622 && md <= 722) return ZODIAC[6];
  if (md >= 723 && md <= 822) return ZODIAC[7];
  if (md >= 823 && md <= 922) return ZODIAC[8];
  if (md >= 923 && md <= 1022) return ZODIAC[9];
  if (md >= 1023 && md <= 1122) return ZODIAC[10];
  if (md >= 1123 && md <= 1221) return ZODIAC[11];
  return ZODIAC[0];
}
function zodiacSvg(z, stroke) {
  return `<svg viewBox="0 0 32 32" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${z.path}"/></svg>`;
}

/* ---------- Tarot symbols ---------- */
function drawSymbol(sym, stroke) {
  const map = {
    sun: `<circle cx="30" cy="40" r="10" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M30 22v5M30 53v5M12 40h5M43 40h5M18 28l3.5 3.5M38.5 48.5L42 52M42 28l-3.5 3.5M21.5 48.5L18 52" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    moon: `<path d="M36 26a15 15 0 1 0 0 28 11 11 0 1 1 0-28z" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`,
    star: `<path d="M30 20l4.5 11.5L46 36l-11.5 4.5L30 52l-4.5-11.5L14 36l11.5-4.5z" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`,
    leaf: `<path d="M18 52c0-18 14-30 26-30 0 18-12 30-26 30zm0 0l18-18" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    crown: `<path d="M14 48l3-19 13 9 13-9 3 19z" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`,
    pillar: `<path d="M18 25h24M22 25v27M38 25v27M16 52h28M30 25v27" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    heart: `<path d="M30 51S15 41 15 31a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 10-15 20-15 20z" fill="none" stroke="${stroke}" stroke-width="2"/>`,
    arrow: `<path d="M30 55V23M20 33l10-10 10 10" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    flame: `<path d="M30 20c8 10 13 16 13 23a13 13 0 0 1-26 0c0-6 4-11 7-15 0 5 3 7 3 7 2-5 3-10 3-15z" fill="none" stroke="${stroke}" stroke-width="2"/>`,
    lantern: `<rect x="22" y="29" width="16" height="22" rx="3" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M26 29v-5h8v5M30 35v8" stroke="${stroke}" stroke-width="2"/>`,
    wheel: `<circle cx="30" cy="40" r="14" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M30 26v28M16 40h28M20 30l20 20M40 30L20 50" stroke="${stroke}" stroke-width="1.6"/>`,
    scale: `<path d="M30 22v30M18 29h24M18 29l-5 12h10zM42 29l-5 12h10z" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>`,
    eye: `<path d="M12 40s7-11 18-11 18 11 18 11-7 11-18 11-18-11-18-11z" fill="none" stroke="${stroke}" stroke-width="2"/><circle cx="30" cy="40" r="4.5" fill="none" stroke="${stroke}" stroke-width="2"/>`,
    crescent: `<path d="M30 21l15 29H15z" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`,
    wave: `<path d="M13 36c5-7 11-7 17 0s12 7 17 0M13 46c5-7 11-7 17 0s12 7 17 0" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    diamond: `<path d="M30 20l14 20-14 20-14-20z" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`,
    bolt: `<path d="M34 19L19 42h11l-4 17 15-23H30z" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`,
    bell: `<path d="M30 22a9 9 0 0 1 9 9v10l4 5H17l4-5V31a9 9 0 0 1 9-9zM27 51h6" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`,
    globe: `<circle cx="30" cy="40" r="14" fill="none" stroke="${stroke}" stroke-width="2"/><ellipse cx="30" cy="40" rx="6" ry="14" fill="none" stroke="${stroke}" stroke-width="1.6"/><path d="M16 40h28" stroke="${stroke}" stroke-width="1.6"/>`
  };
  return map[sym] || map.star;
}
function cardSvg(card, rev) {
  return `<svg viewBox="0 0 60 84" aria-hidden="true" style="${rev ? 'transform:rotate(180deg);' : ''}">
      <rect x="2" y="2" width="56" height="80" rx="6" fill="#f7f1e1" stroke="#b9964f" stroke-width="2"/>
      <rect x="6" y="6" width="48" height="72" rx="3" fill="none" stroke="rgba(29,78,71,0.35)" stroke-width="1"/>
      ${drawSymbol(card.sym, '#1d4e47')}
      <text x="30" y="72" text-anchor="middle" font-size="9" font-family="serif" fill="#5e4b25">${card.num}</text>
    </svg>`;
}

/* ---------- Cross reading builders ---------- */
function crossElementText(dmEl, zodiac) {
  const zEl = zodiac.elKey;
  const dmName = L(EL_META[dmEl].name), zElName = L(zodiac.el);
  const dmShort = T(EL_META[dmEl].ko.short, EL_META[dmEl].en.short);
  if (dmEl === zEl) {
    return T(`사주의 <strong>${dmName}</strong>과 별자리의 <strong>${zElName}</strong>이 같은 결로 겹칩니다. 색깔이 매우 선명한 대신, 한쪽으로 쏠리지 않게 균형추(용신)가 중요합니다.`,
      `Your saju <strong>${dmName}</strong> and zodiac <strong>${zElName}</strong> share the same tone. The colour is vivid; a counterweight (yong element) matters so it does not tilt to one side.`);
  }
  if ((dmEl === 'fire' && zEl === 'water') || (dmEl === 'water' && zEl === 'fire')) {
    return T(`사주의 <strong>${dmName}</strong>와 별자리의 <strong>${zElName}</strong>이 교차하는 <strong>수화기제(水火旣濟)형</strong>입니다. 차가운 현실 감각과 뜨거운 추진력을 동시에 쓰는 드문 조합이에요.`,
      `Saju <strong>${dmName}</strong> and zodiac <strong>${zElName}</strong> cross in a <strong>water–fire balance</strong> pattern: cool real-world sense and hot drive used at once — a rare pairing.`);
  }
  if ((dmEl === 'fire' && zEl === 'earth') || (dmEl === 'earth' && zEl === 'fire')) {
    return T('아이디어의 불꽃(화)과 현실 축적(토)이 맞물려, 구상한 것을 실제 수익과 자산으로 내려놓는 힘이 좋습니다.',
      'The spark of ideas (fire) and real accumulation (earth) mesh, giving a strong ability to turn plans into actual income and assets.');
  }
  if ((dmEl === 'wood' && zEl === 'metal') || (dmEl === 'metal' && zEl === 'wood')) {
    return T('확장하는 힘(목)과 다듬고 정산하는 힘(금)이 긴장하며 균형을 잡습니다. 선택과 집중을 잘하면 완성도가 확 올라갑니다.',
      'The expanding force (wood) and the refining, settling force (metal) balance in tension; good focus raises the finish sharply.');
  }
  return T(`사주의 <strong>${dmName}</strong>에 별자리의 <strong>${zElName}</strong> 성향이 더해져, 위기 때 다른 관점으로 우회하는 유연성이 강점으로 작동합니다.`,
    `Saju <strong>${dmName}</strong> plus zodiac <strong>${zElName}</strong> gives the flexibility to detour from another angle in a crisis.`);
}
function tarotSynergy(picks) {
  const score = picks.reduce((s, p) => s + (p.rev ? -Math.abs(p.card.mood || 1) : p.card.mood), 0);
  const names = lang === 'ko'
    ? picks.map(p => `「${p.card.ko.name}」`).join(' → ')
    : picks.map(p => '“' + p.card.en.name + '”').join(' → ');
  if (score >= 4) return T(`${names} 조합은 <strong>상승 돌파형</strong>입니다. 지금 시작한 방향에 힘이 실리고 있으니, 핵심 1~2개에 화력을 모으세요.`,
    `${names} is an <strong>upward breakthrough</strong> combination. Force is behind the direction you have started, so concentrate fire on the top one or two priorities.`);
  if (score <= -1) return T(`${names} 조합은 <strong>비움과 재정비형</strong>입니다. 억지로 밀어붙이기보다 묵은 고정비·관계를 정리하면 흐름이 바로 가벼워집니다.`,
    `${names} is an <strong>emptying and reset</strong> combination. Rather than forcing it, clearing old fixed costs and ties lightens the flow at once.`);
  return T(`${names} 조합은 <strong>전환 조율형</strong>입니다. 기존 것 하나를 덜어낸 자리에서 새 기회가 열리는 흐름이니 속도를 조절하세요.`,
    `${names} is a <strong>transition and tuning</strong> combination. New opportunity opens where one old thing is set down — control the pace.`);
}
function buildAiOutlook(dmEl, zodiac, mStr, elCount) {
  const leverageBase = 62
    + (['N','T'].includes(mStr[1]) || mStr[2] === 'T' ? 12 : 4)
    + (['fire','wood'].includes(dmEl) ? 8 : 5)
    + (elCount.metal + elCount.water >= 3 ? 6 : 0);
  const leverage = Math.max(58, Math.min(96, leverageBase));
  const replaceRisk = Math.max(18, Math.min(68, 100 - leverage + (mStr[3] === 'J' ? 2 : 6)));

  let role = T('AI와 현장을 잇는 하이브리드 실무가', 'Hybrid practitioner linking AI with the field');
  let best = T('사람의 신뢰·현장 판단이 필요한 일에 AI 자동화를 얹어 1인 생산성을 몇 배로 키우는 구조',
    'Layering AI automation onto work that needs human trust and on-site judgement to multiply one-person output');
  let handoff = T('반복 문서 정리·기초 리서치·초안 작성·단순 데이터 비교는 AI에게 넘기고 최종 판단만 직접 쥐기',
    'Hand repetitive document sorting, basic research, first drafts and simple comparisons to AI; keep final judgement yourself');
  let move = T('2027~2028년 안에 “내 이름 + 검증된 결과물”이 남는 채널이나 자동화된 지식자산 1개를 고정하기',
    'By 2027–2028, lock in one channel or automated knowledge asset that leaves “your name + verified results” behind');

  if (mStr[1] === 'N' && mStr[2] === 'T') {
    role = T('AI를 지휘해 시스템을 짓는 설계자형', 'Architect who commands AI to build systems');
    best = T('데이터·분석·콘텐츠 파이프라인·수익 모델 설계처럼 큰 구조를 짜고 AI 에이전트를 부리는 역할',
      'Designing large structures — data, analytics, content pipelines, revenue models — and directing AI agents');
    handoff = T('실무 반복 제작·초안·코딩·QA 검수 80%를 자동화하고, 본인은 전략·단가·최종 결정에만 집중하기',
      'Automate 80% of repetitive production, drafts, coding and QA; focus only on strategy, pricing and final calls');
  } else if (mStr[2] === 'F') {
    role = T('AI가 못 흉내 내는 공감·신뢰 큐레이터형', 'Empathy and trust curator AI cannot imitate');
    best = T('상담·교육·돌봄·커뮤니티·브랜드 스토리텔링처럼 사람의 온도와 맥락이 돈이 되는 영역',
      'Counselling, education, care, community and brand storytelling — where human warmth and context become money');
    handoff = T('일정 관리·자료 요약·홍보 초안은 AI에 맡기고, 고객과 직접 마주하는 시간에 몰입하기',
      'Give scheduling, summaries and promo drafts to AI; pour yourself into direct client time');
  } else if (mStr[1] === 'S' && mStr[2] === 'T') {
    role = T('실무·정산·현장을 통제하는 오퍼레이터형', 'Operator who controls the field, settlement and paperwork');
    best = T('계약·권리분석·설비·품질 점검처럼 오차 비용이 커서 인간 책임이 끝까지 남는 현장 실무',
      'On-site work where error costs are high and human accountability remains — contracts, rights analysis, equipment, quality checks');
    handoff = T('서류 대조·표 정리·알림 추적은 자동화하고, 현장 확인과 협상 테이블을 직접 장악하기',
      'Automate document comparison, tables and reminder tracking; personally own site checks and the negotiation table');
  }
  if (['earth','metal'].includes(zodiac.elKey)) {
    move = T('감정적 과열보다 “현금이 남는 구조·고정비 통제” 기준으로 AI 도구를 고르면 격차가 빠르게 벌어집니다.',
      'Choose AI tools by whether they leave cash and control fixed costs, not by emotional hype — the gap opens quickly.');
  }
  return { leverage, replaceRisk, role, best, handoff, move };
}

/* ---------- Nameology (Hangul sound elements + Latin initials supplement) ---------- */
const CHO_LIST = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const CHO_EL = {
  'ㄱ':'wood','ㄲ':'wood','ㅋ':'wood',
  'ㄴ':'fire','ㄷ':'fire','ㄸ':'fire','ㄹ':'fire','ㅌ':'fire',
  'ㅇ':'earth','ㅎ':'earth',
  'ㅅ':'metal','ㅆ':'metal','ㅈ':'metal','ㅉ':'metal','ㅊ':'metal',
  'ㅁ':'water','ㅂ':'water','ㅃ':'water','ㅍ':'water'
};
function analyzeName(name, yongEl) {
  const clean = (name || '').replace(/[^가-힣]/g, '');
  if (!clean) return null;
  const gen = { wood:'fire', fire:'earth', earth:'metal', metal:'water', water:'wood' };
  const chars = clean.split('').map(ch => {
    const code = ch.charCodeAt(0) - 0xAC00;
    const cho = CHO_LIST[Math.floor(code / 588)];
    return { ch, cho, el: CHO_EL[cho] || 'earth' };
  });
  let smooth = 0;
  for (let i = 0; i < chars.length - 1; i++) {
    if (gen[chars[i].el] === chars[i + 1].el || chars[i].el === chars[i + 1].el) smooth++;
  }
  const helpsYong = chars.some(c => c.el === yongEl);
  const score = Math.min(96, 68 + smooth * 10 + (helpsYong ? 12 : 0));
  const flow = chars.map(c => `${c.ch}(${lang === 'ko' ? EL_META[c.el].ko.short : EL_META[c.el].en.short})`).join(' → ');
  const yongName = L(EL_META[yongEl].name);
  const yongShort = T(EL_META[yongEl].ko.short, EL_META[yongEl].en.short);
  const summary = helpsYong
    ? T(`이름의 발음오행이 사주의 용신(<strong>${yongName}</strong>)을 직접 보완합니다. 부를수록 부족한 기운을 채워 주는 상생 흐름이에요.`,
      `The name's sound elements directly reinforce your yong element (<strong>${yongName}</strong>): a generating flow that fills what is lacking each time it is called.`)
    : T(`이름의 발음 흐름은 무난하나, 용신(<strong>${yongName}</strong>) 기운을 별도 호(닉네임)·브랜드 컬러로 보강하면 시너지가 더 커집니다.`,
      `The name's sound flow is fair, but reinforcing your yong element (<strong>${yongName}</strong>) through a nickname or brand colour adds synergy.`);
  return { kind: 'hangul', clean, chars, flow, score, helpsYong, summary, yongShort };
}
const LATIN_GROUPS = [
  ['A','B','C','D','E','wood'], ['F','G','H','I','J','fire'], ['K','L','M','N','O','earth'],
  ['P','Q','R','S','T','metal'], ['U','V','W','X','Y','Z','water']
];
function latinLetterEl(ch) {
  for (const [a, , , ,, el] of LATIN_GROUPS) {
    const start = a.charCodeAt(0);
    const group = LATIN_GROUPS.find(g => g[5] === el)[0];
    // group spans 5 letters (U-Z spans 6)
    const order = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(ch);
    if (order >= 0) {
      if (order < 5) return 'wood';
      if (order < 10) return 'fire';
      if (order < 15) return 'earth';
      if (order < 20) return 'metal';
      return 'water';
    }
  }
  return 'earth';
}
function analyzeLatinName(name, yongEl) {
  const tokens = (name || '').toUpperCase().split(/[^A-Z]+/).filter(Boolean);
  if (!tokens.length) return null;
  let letters;
  if (tokens.length > 1) {
    letters = tokens.slice(0, 4).map(t => t[0]);
  } else {
    const t = tokens[0];
    letters = t.length >= 3 ? t.slice(0, 3).split('') : t.split('');
  }
  const gen = { wood:'fire', fire:'earth', earth:'metal', metal:'water', water:'wood' };
  const chars = letters.map(ch => ({ ch, el: latinLetterEl(ch) }));
  let smooth = 0;
  for (let i = 0; i < chars.length - 1; i++) {
    if (gen[chars[i].el] === chars[i + 1].el || chars[i].el === chars[i + 1].el) smooth++;
  }
  const helpsYong = chars.some(c => c.el === yongEl);
  const score = Math.min(96, 66 + smooth * 10 + (helpsYong ? 12 : 0));
  const flow = chars.map(c => `${c.ch} (${lang === 'ko' ? EL_META[c.el].ko.short : EL_META[c.el].en.short})`).join(' → ');
  const yongName = L(EL_META[yongEl].name);
  const summary = T(`영문 이름은 한글 발음오행의 전통이 없어, 이니셜의 상징 오행으로 보완 안내를 드립니다. ${helpsYong ? `이니셜 흐름이 용신(<strong>${yongName}</strong>)을 직접 보완합니다.` : `용신(<strong>${yongName}</strong>) 기운을 브랜드 컬러·닉네임·활동 방향으로 보강해 보세요.`} (한글 이름이 있다면 한글 모드에서 정확한 발음오행 분석이 됩니다.)`,
    `English names have no Korean sound-element tradition, so this is a symbolic supplement from the initials. ${helpsYong ? `The initials directly reinforce your yong element (<strong>${yongName}</strong>).` : `Reinforce your yong element (<strong>${yongName}</strong>) through brand colour, nickname or activity direction.`} (For a Korean name, switch to KR mode for the full sound-element reading.)`);
  return { kind: 'latin', clean: letters.join(''), chars, flow, score, helpsYong, summary, yongShort: T(EL_META[yongEl].ko.short, EL_META[yongEl].en.short) };
}

/* ---------- Photo image analysis (on-device only) ---------- */
function analyzeImage(img) {
  const W = 220;
  const ratio = img.naturalHeight / img.naturalWidth || 1;
  const H = Math.max(40, Math.round(W * ratio));
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return { bright: { key: 'mid', val: 0 }, sharp: { key: 'mid', val: 0 }, w: img.naturalWidth, h: img.naturalHeight };
  ctx.drawImage(img, 0, 0, W, H);
  let data;
  try { data = ctx.getImageData(0, 0, W, H).data; } catch (_) { return { bright: { key: 'mid', val: 0 }, sharp: { key: 'mid', val: 0 }, w: img.naturalWidth, h: img.naturalHeight }; }
  const gray = new Float32Array(W * H);
  let sum = 0;
  for (let i = 0; i < W * H; i++) {
    const g = 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];
    gray[i] = g; sum += g;
  }
  const mean = sum / (W * H);
  let lapSum = 0, lapSq = 0, n = 0;
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      const lap = 4 * gray[i] - gray[i - 1] - gray[i + 1] - gray[i - W] - gray[i + W];
      lapSum += lap; lapSq += lap * lap; n++;
    }
  }
  const lapMean = n ? lapSum / n : 0;
  const variance = n ? Math.max(0, lapSq / n - lapMean * lapMean) : 0;
  let bKey = 'good';
  if (mean < 75) bKey = 'low'; else if (mean > 205) bKey = 'high';
  let sKey = 'good';
  if (variance < 14) sKey = 'low'; else if (variance < 45) sKey = 'mid';
  return { bright: { key: bKey, val: Math.round(mean) }, sharp: { key: sKey, val: Math.round(variance) }, w: img.naturalWidth, h: img.naturalHeight };
}


/* ============================================================
   FateLens v2.0 — UI glue: static i18n, date selects, feature chips,
   photo guide + quality, premium tarot cards & deck
   ============================================================ */

/* ---------- i18n static application ---------- */
let currentMode = 'saju';
function applyStaticI18n() {
  document.documentElement.lang = lang;
  document.title = lang === 'ko'
    ? 'FateLens 페이트렌즈 | 사주·궁합·타로·화투·트럼프·결단·전생·꿈·풍수·택일 통합 운세'
    : 'FateLens (페이트렌즈) | Saju · Compatibility · Tarot · Hwatu · Trump · Dreams · Feng shui';
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', lang === 'ko'
    ? 'FateLens(페이트렌즈·페이트 렌즈)는 사주·궁합·타로·화투점 48장·트럼프 카드점 52장·주역 64괘 결단·전생 기질 카드·꿈해몽 104개와 행운 숫자 6개·풍수와 음력 손 없는 날을 한 곳에서 바로 체험하는 무료 운세 웹앱입니다. 홈 탭은 사주·궁합·타로·화투·트럼프·결단·전생·꿈·징조·풍수·택일 6개이며, 유료 상세 풀이는 단건 1,900원(EN $1.99)·월 1,900원·연 14,900원, 구독·오너는 전 탭 올패스. 사진은 AI 판독 후 저장하지 않으며, 로그인 후 직접 선택한 경우에만 계정에 비공개 보관합니다.'
    : 'FateLens (페이트렌즈 · 페이트 렌즈) — saju, compatibility, tarot (22), hwatu (48), trump card readings (52), I Ching 64 hexagrams, past-life cards, 104 dreams with six lucky numbers, feng shui and lunar son-free dates — six free tabs in one app. Detailed readings ₩1,900 once (about $1.99), ₩1,900 a month or ₩14,900 a year; subscribers and the owner unlock every tab.');
  const ogt = document.querySelector('meta[property="og:title"]');
  if (ogt) ogt.setAttribute('content', lang === 'ko' ? 'FateLens 페이트렌즈 | 사주·궁합·타로·화투·트럼프·결단·전생·꿈·풍수·택일 통합 운세' : 'FateLens (페이트렌즈) | Saju · Compatibility · Tarot · Hwatu · Trump · Dreams · Feng shui');
  const ogd = document.querySelector('meta[property="og:description"]');
  if (ogd) ogd.setAttribute('content', lang === 'ko' ? 'FateLens(페이트렌즈·페이트 렌즈)는 사주·궁합·타로·화투점 48장·트럼프 카드점 52장·주역 64괘 결단·전생 기질 카드·꿈해몽 104개와 행운 숫자 6개·풍수와 음력 손 없는 날을 한 곳에서 바로 체험하는 무료 운세 웹앱입니다. 홈 탭은 사주·궁합·타로·화투·트럼프·결단·전생·꿈·징조·풍수·택일 6개이며, 유료 상세 풀이는 단건 1,900원(EN $1.99)·월 1,900원·연 14,900원, 구독·오너는 전 탭 올패스. 사진은 AI 판독 후 저장하지 않으며, 로그인 후 직접 선택한 경우에만 계정에 비공개 보관합니다.' : 'FateLens (페이트렌즈 · 페이트 렌즈) — saju, compatibility, tarot (22), hwatu (48), trump card readings (52), I Ching 64 hexagrams, past-life cards, 104 dreams with six lucky numbers, feng shui and lunar son-free dates — six free tabs in one app. Detailed readings ₩1,900 once (about $1.99), ₩1,900 a month or ₩14,900 a year; subscribers and the owner unlock every tab.');
  const ogl = document.querySelector('meta[property="og:locale"]');
  if (ogl) ogl.setAttribute('content', lang === 'ko' ? 'ko_KR' : 'en_US');
  const twt = document.querySelector('meta[name="twitter:title"]');
  if (twt) twt.setAttribute('content', lang === 'ko' ? 'FateLens 페이트렌즈 | 사주·궁합·타로·화투·트럼프·결단·전생·꿈·풍수·택일 통합 운세' : 'FateLens (페이트렌즈) | Saju · Compatibility · Tarot · Hwatu · Trump · Dreams · Feng shui');
  const twd = document.querySelector('meta[name="twitter:description"]');
  if (twd) twd.setAttribute('content', lang === 'ko' ? 'FateLens(페이트렌즈·페이트 렌즈)는 사주·궁합·타로·화투점 48장·트럼프 카드점 52장·주역 64괘 결단·전생 기질 카드·꿈해몽 104개와 행운 숫자 6개·풍수와 음력 손 없는 날을 한 곳에서 바로 체험하는 무료 운세 웹앱입니다. 홈 탭은 사주·궁합·타로·화투·트럼프·결단·전생·꿈·징조·풍수·택일 6개이며, 유료 상세 풀이는 단건 1,900원(EN $1.99)·월 1,900원·연 14,900원, 구독·오너는 전 탭 올패스. 사진은 AI 판독 후 저장하지 않으며, 로그인 후 직접 선택한 경우에만 계정에 비공개 보관합니다.' : 'FateLens (페이트렌즈 · 페이트 렌즈) — saju, compatibility, tarot (22), hwatu (48), trump card readings (52), I Ching 64 hexagrams, past-life cards, 104 dreams with six lucky numbers, feng shui and lunar son-free dates — six free tabs in one app. Detailed readings ₩1,900 once (about $1.99), ₩1,900 a month or ₩14,900 a year; subscribers and the owner unlock every tab.');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (el.id === 'face-preview' || el.id === 'palm-preview') return; // handled by refreshPhotoLabels
    const key = el.getAttribute('data-i18n');
    if (S[key]) el.textContent = L(S[key]);
  });
  const deckStatusEl = $('deck-status');
  if (deckStatusEl) deckStatusEl.textContent = Sget('s2.deck', { n: picked.length });
  const taroStatusEl = $('taro-three-status');
  if (taroStatusEl) taroStatusEl.textContent = Sget('tarot.three.deck', { n: (typeof taroThreePicked !== 'undefined' && taroThreePicked.length) || 0 });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (S[key]) el.setAttribute('placeholder', L(S[key]));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (S[key]) el.setAttribute('aria-label', L(S[key]));
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    if (S[key]) el.setAttribute('alt', L(S[key]));
  });
  const bh = $('brand-han');
  if (bh) { bh.textContent = L(S['brand.han']); bh.style.display = lang === 'ko' ? '' : 'none'; }
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    const active = btn.getAttribute('data-lang-btn') === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  refreshPhotoLabels();
  relabelDateSelects();
  if (typeof relabelCompatSelects === 'function') relabelCompatSelects();
  if (typeof v28RenderPageLectureHook === 'function') v28RenderPageLectureHook();
}

function refreshPhotoLabels() {
  const fp = $('face-preview'), pp = $('palm-preview');
  if (fp) {
    fp.innerHTML = photoState.face
      ? `<img src="${photoState.face.dataUrl}" alt="${escapeHtml(L(S['photo.faceDone']))}"><span>${escapeHtml(L(S['photo.faceDone']))}</span>`
      : `👤 ${escapeHtml(L(S['photo.face']))}`.replace('👤 👤', '👤');
  }
  if (pp) {
    pp.innerHTML = photoState.palm
      ? `<img src="${photoState.palm.dataUrl}" alt="${escapeHtml(L(S['photo.palmDone']))}"><span>${escapeHtml(L(S['photo.palmDone']))}</span>`
      : `✋ ${escapeHtml(L(S['photo.palm'])).replace('✋ ', '')}`;
  }
  // keep leading emoji for the empty state labels
  if (fp && !photoState.face) fp.textContent = L(S['photo.face']);
  if (pp && !photoState.palm) pp.textContent = L(S['photo.palm']);
}

/* ---------- Date selects ---------- */
function getDateStr() {
  const y = $('in-year').value;
  const m = String($('in-month').value).padStart(2, '0');
  const d = String($('in-day').value).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function yearLabel(y) { return lang === 'ko' ? `${y}년` : String(y); }
function monthLabel(m) { return lang === 'ko' ? `${m}월` : MONTH_SHORT_EN[m - 1]; }
function dayLabel(d) { return lang === 'ko' ? `${d}일` : String(d); }
function populateDateSelects(defY, defM, defD) {
  const ySel = $('in-year');
  const mSel = $('in-month');
  if (!ySel.options.length) {
    for (let y = 2026; y >= 1940; y--) {
      const opt = document.createElement('option');
      opt.value = String(y);
      opt.textContent = yearLabel(y);
      ySel.appendChild(opt);
    }
  }
  if (!mSel.options.length) {
    for (let m = 1; m <= 12; m++) {
      const opt = document.createElement('option');
      opt.value = String(m);
      opt.textContent = monthLabel(m);
      mSel.appendChild(opt);
    }
  }
  if (defY) ySel.value = String(defY);
  if (defM) mSel.value = String(defM);
  syncDayOptions(defD);
}
function relabelDateSelects() {
  const ySel = $('in-year'), mSel = $('in-month'), dSel = $('in-day');
  if (!ySel) return;
  Array.from(ySel.options).forEach(o => { o.textContent = yearLabel(o.value); });
  Array.from(mSel.options).forEach(o => { o.textContent = monthLabel(Number(o.value)); });
  const keep = dSel.value;
  Array.from(dSel.options).forEach(o => { o.textContent = dayLabel(Number(o.value)); });
  dSel.value = keep;
}
function syncDayOptions(keepDay) {
  const y = Number($('in-year').value) || 1992;
  const m = Number($('in-month').value) || 5;
  const maxDay = new Date(y, m, 0).getDate();
  const dSel = $('in-day');
  const prev = keepDay || Number(dSel.value) || 14;
  dSel.innerHTML = '';
  for (let d = 1; d <= maxDay; d++) {
    const opt = document.createElement('option');
    opt.value = String(d);
    opt.textContent = dayLabel(d);
    dSel.appendChild(opt);
  }
  dSel.value = String(Math.min(prev, maxDay));
}
function updateLivePreview() {
  const dStr = getDateStr();
  if (!dStr) return;
  const [y, m, d] = dStr.split('-').map(Number);
  const z = getZodiac(m, d);
  const dp = calcDayPillar(y, m, d);
  $('lp-zodiac').textContent = `${L(z.name)} (${L(z.el)})`;
  $('lp-day').textContent = L(DAY_MASTER_INFO[dp.stem].name);
}

/* ---------- Step switching ---------- */
function setStep(n, opts) {
  currentStep = n;
  [1, 2, 3].forEach(i => {
    $('step-' + i).classList.toggle('hidden', i !== n);
    $('pill-' + i).classList.toggle('active', i === n);
    $('pill-' + i).classList.toggle('done', i < n);
  });
  if (typeof syncHeroMode === 'function') syncHeroMode();
  if (!(opts && opts.keepScroll)) window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Feature chips (reading-db) ---------- */
function chipCountLabel(side) {
  const n = side === 'face' ? selectedFace.size : selectedPalm.size;
  return Sget('feat.selected', { n });
}
function chipGroupHtml(side) {
  const list = READING[side];
  const sel = side === 'face' ? selectedFace : selectedPalm;
  const groups = READING.groups[side];
  const headKey = side === 'face' ? 'feat.faceHead' : 'feat.palmHead';
  let html = `<div class="feat-trait-head"><strong>${escapeHtml(L(S[headKey]))}</strong><span id="${side}-count">${chipCountLabel(side)}</span></div>`;
  Object.keys(groups).forEach(gk => {
    const items = list.filter(f => f.group === gk);
    if (!items.length) return;
    html += `<div class="trait-group"><div class="trait-group-label">${escapeHtml(L(groups[gk]))}</div><div class="trait-chips">` +
      items.map(f => `<button type="button" class="trait-chip${sel.has(f.code) ? ' selected' : ''}" data-side="${side}" data-code="${f.code}" aria-pressed="${sel.has(f.code) ? 'true' : 'false'}">${escapeHtml(L(f.name))}</button>`).join('') +
      `</div></div>`;
  });
  return html;
}
function renderChips() {
  const fc = $('face-chips'), pc = $('palm-chips');
  if (!fc || !pc) return;
  fc.innerHTML = chipGroupHtml('face');
  pc.innerHTML = chipGroupHtml('palm');
  document.querySelectorAll('.trait-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const side = btn.dataset.side, code = btn.dataset.code;
      const sel = side === 'face' ? selectedFace : selectedPalm;
      if (sel.has(code)) sel.delete(code);
      else {
        if (sel.size >= 6) { toast(L(S['feat.max'])); return; }
        sel.add(code);
      }
      const on = sel.has(code);
      btn.classList.toggle('selected', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      const cnt = $(side + '-count');
      if (cnt) cnt.textContent = chipCountLabel(side);
      // live-update the gold feature guide overlay on uploaded photos
      if (photoState.face || photoState.palm) renderPhotoGuides();
    });
  });
}

/* ---------- Photo guide + on-device quality ---------- */
const FACE_OVERLAY_SVG = `<svg viewBox="0 0 112 132" aria-hidden="true"><ellipse cx="56" cy="64" rx="33" ry="45" fill="none" stroke="#e1c17e" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M25 55h62M25 82h62" stroke="#e1c17e" stroke-width="1" stroke-opacity="0.6"/><path d="M56 19v90" stroke="#e1c17e" stroke-width="0.8" stroke-opacity="0.35"/><path d="M14 14h10M14 14v10M98 14h-10M98 14v10M14 118h10M14 118v-10M98 118h-10M98 118v-10" stroke="#e1c17e" stroke-width="1.4"/></svg>`;
const PALM_OVERLAY_SVG = `<svg viewBox="0 0 112 132" aria-hidden="true"><path d="M34 122V86c-6-10-6-26 2-34 4-4 8-4 10-1 0-12 1-22 5-26 3-3 7-1 8 3l3 20c1-8 3-16 6-19 4-3 8 1 8 5l1 16c2-6 5-11 8-12 4-1 6 3 6 7l-1 26c0 20-8 34-24 36-8 1-16 1-22-5z" fill="none" stroke="#e1c17e" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M34 66c10-8 16-10 26-16M36 80c10-6 22-6 34-2M44 96c8-4 20-4 28 0" stroke="#e1c17e" stroke-width="1" stroke-opacity="0.65"/></svg>`;

/* ---------- Selected-feature gold guide overlay (reference positions) ---------- */
const FEAT_GUIDE = {
  face: {
    FACE_TRI_PARTITE_BALANCED: { l: { ko: '삼정', en: 'Three Zones' }, lines: ['M24 49H88', 'M24 79H88'], dots: [[56, 34], [56, 64], [56, 94]], lbl: [56, 13, 'middle'] },
    FACE_FOREHEAD_BROAD: { l: { ko: '이마', en: 'Forehead' }, lines: ['M34 40 Q56 20 78 40'], dots: [[56, 30]], lbl: [88, 24, 'end'] },
    FACE_FOREHEAD_NARROW: { l: { ko: '이마', en: 'Forehead' }, lines: ['M40 38H72', 'M44 42H68'], dots: [[56, 38]], lbl: [88, 30, 'end'] },
    FACE_CHEEKBONE_STRONG: { l: { ko: '광대', en: 'Cheek' }, lines: ['M30 62 Q36 58 42 62', 'M70 62 Q76 58 82 62'], dots: [[36, 64], [76, 64]], lbl: [8, 56, 'start'] },
    FACE_JAW_SQUARE_STRONG: { l: { ko: '턱', en: 'Jaw' }, lines: ['M32 82 L40 100 H72 L80 82'], dots: [[36, 91], [76, 91]], lbl: [56, 116, 'middle'] },
    FACE_JAW_NARROW_POINTED: { l: { ko: '턱', en: 'Jaw' }, lines: ['M38 84 L56 106 L74 84'], dots: [[56, 106]], lbl: [56, 116, 'middle'] },
    FACE_ANGULAR_SHARP: { l: { ko: '윤곽', en: 'Contour' }, lines: ['M56 20 L82 38 L80 78 L56 106 L32 78 L30 38 Z'], dots: [[56, 20], [82, 38], [56, 106], [30, 38]], lbl: [56, 116, 'middle'] },
    FACE_ROUND_SOFT: { l: { ko: '윤곽', en: 'Contour' }, lines: ['M24 64 A32 44 0 1 1 88 64 A32 44 0 1 1 24 64'], dots: [[56, 20], [88, 64], [56, 108], [24, 64]], lbl: [56, 116, 'middle'] },
    FACE_SYMMETRIC: { l: { ko: '대칭', en: 'Symmetry' }, lines: ['M56 20V108'], dots: [[44, 56], [68, 56]], lbl: [56, 116, 'middle'] },
    BROW_CLEAR_LONG: { l: { ko: '눈썹', en: 'Brow' }, lines: ['M34 48 Q43 43 52 47', 'M60 47 Q69 43 78 48'], dots: [[34, 48], [78, 48]], lbl: [90, 42, 'end'] },
    BROW_THICK_SHARP: { l: { ko: '눈썹', en: 'Brow' }, lines: ['M35 46 L51 41', 'M61 41 L77 46'], dots: [[35, 46], [77, 46]], lbl: [90, 38, 'end'] },
    EYE_BRIGHT_CLEAR: { l: { ko: '눈', en: 'Eye' }, lines: ['M42 56 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0', 'M64.5 56 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0'], dots: [[44.5, 56], [67, 56]], lbl: [94, 56, 'end'] },
    NOSE_STRAIGHT_FULL: { l: { ko: '코', en: 'Nose' }, lines: ['M56 50V75'], dots: [[52, 73], [60, 73]], lbl: [88, 70, 'end'] },
    NOSE_TIP_UP_VISIBLE: { l: { ko: '코끝', en: 'Nose tip' }, lines: ['M50 74 Q56 79 62 74', 'M56 68V74'], dots: [[56, 74], [56, 68]], lbl: [88, 84, 'end'] },
    MOUTH_FIRM_UPTURNED: { l: { ko: '입', en: 'Mouth' }, lines: ['M46 87 Q56 93 66 87'], dots: [[46, 87], [66, 87]], lbl: [56, 100, 'middle'] },
    EAR_LARGE_THICK: { l: { ko: '귀', en: 'Ear' }, lines: ['M24 56 Q17 64 24 74', 'M88 56 Q95 64 88 74'], dots: [[20, 64], [92, 64]], lbl: [10, 48, 'start'] }
  },
  palm: {
    PALM_THREE_LINES_CLEAR: { l: { ko: '3대주선', en: '3 lines' }, lines: ['M78 54 C66 50 54 51 43 57', 'M44 64 C56 62 68 64 79 70', 'M52 60 C42 73 41 89 47 104'], dots: [[78, 54], [44, 64], [47, 104]], lbl: [56, 18, 'middle'] },
    PALM_LIFE_LINE_LONG: { l: { ko: '생명선', en: 'Life' }, lines: ['M52 58 C40 72 38 92 47 110'], dots: [[52, 58], [47, 110]], lbl: [8, 84, 'start'] },
    PALM_LIFE_LINE_SHORT_BROKEN: { l: { ko: '생명선', en: 'Life' }, lines: ['M50 60 C44 68 43 77 45 84', 'M47 89 C49 94 50 98 52 100'], dots: [[50, 60], [52, 100]], lbl: [8, 84, 'start'] },
    PALM_LIFE_LINE_DOUBLE: { l: { ko: '이중 생명선', en: 'Double life' }, lines: ['M52 58 C40 72 38 92 47 110', 'M58 60 C48 74 46 92 53 108'], dots: [[58, 60], [53, 108]], lbl: [8, 74, 'start'] },
    PALM_HEAD_LINE_LONG: { l: { ko: '두뇌선', en: 'Head' }, lines: ['M40 63 C58 61 74 66 88 70'], dots: [[40, 63], [88, 70]], lbl: [104, 82, 'end'] },
    PALM_HEAD_LINE_CURVED: { l: { ko: '두뇌선', en: 'Head' }, lines: ['M42 63 C56 62 66 68 76 86'], dots: [[42, 63], [76, 86]], lbl: [104, 96, 'end'] },
    PALM_HEART_LINE_LONG: { l: { ko: '감정선', en: 'Heart' }, lines: ['M80 52 C66 47 52 48 38 55'], dots: [[80, 52], [38, 55]], lbl: [106, 40, 'end'] },
    PALM_HEART_LINE_SHORT: { l: { ko: '감정선', en: 'Heart' }, lines: ['M80 53 C72 50 64 51 58 54'], dots: [[80, 53], [58, 54]], lbl: [106, 40, 'end'] },
    PALM_FATE_LINE_CLEAR: { l: { ko: '운명선', en: 'Fate' }, lines: ['M58 116 C58 98 60 76 62 52'], dots: [[58, 116], [62, 52]], lbl: [30, 124, 'end'] },
    PALM_SUN_LINE_CLEAR: { l: { ko: '태양선', en: 'Sun' }, lines: ['M73 96 C74 84 74 70 72 58'], dots: [[73, 96], [72, 58]], lbl: [106, 64, 'end'] },
    PALM_MARRIAGE_LINE: { l: { ko: '결혼선', en: 'Marriage' }, lines: ['M84 58H96', 'M85 63H95'], dots: [[96, 58], [95, 63]], lbl: [110, 48, 'end'] },
    PALM_MOUNT_VENUS: { l: { ko: '금성구', en: 'Venus' }, lines: ['M40 95 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0'], dots: [[48, 95]], lbl: [8, 108, 'start'] },
    PALM_MOUNT_LUNA: { l: { ko: '월구', en: 'Moon' }, lines: ['M76 100 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0'], dots: [[83, 100]], lbl: [108, 118, 'end'] },
    PALM_MOUNT_JUPITER: { l: { ko: '목성구', en: 'Jupiter' }, lines: ['M47 48 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0'], dots: [[52, 48]], lbl: [66, 36, 'start'] },
    PALM_FINE_LINES_MANY: { l: { ko: '잔선', en: 'Fine lines' }, lines: ['M50 72l8 1', 'M52 78l9 1', 'M55 84l8 1', 'M58 70l7 -1', 'M62 76l8 1'], dots: [[54, 72], [61, 84]], lbl: [108, 124, 'end'] },
    PALM_2D4D_LOW: { l: { ko: '손가락 비율', en: 'Finger ratio' }, lines: ['M52 34V44', 'M74 32V46', 'M40 30H86'], dots: [[52, 28], [74, 26]], lbl: [56, 14, 'middle'] }
  }
};
function featGuideSvg(kind) {
  const sel = kind === 'face' ? selectedFace : selectedPalm;
  if (!sel || !sel.size) return '';
  const map = FEAT_GUIDE[kind] || {};
  const order = (kind === 'face' ? READING.face : READING.palm).map(f => f.code);
  let paths = '', dots = '', labels = '';
  order.forEach(code => {
    if (!sel.has(code)) return;
    const sp = map[code];
    if (!sp) return;
    (sp.lines || []).forEach(d => { paths += `<path d="${d}"/>`; });
    (sp.dots || []).forEach(([x, y]) => { dots += `<circle cx="${x}" cy="${y}" r="1.8"/>`; });
    if (sp.lbl && sp.l) {
      labels += `<text x="${sp.lbl[0]}" y="${sp.lbl[1]}" text-anchor="${sp.lbl[2] || 'middle'}">${escapeHtml(lang === 'ko' ? sp.l.ko : sp.l.en)}</text>`;
    }
  });
  return `<svg class="feat-guide-svg" viewBox="0 0 112 132" aria-hidden="true">
    <g fill="none" stroke="#e2bf7a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths}</g>
    <g fill="#e2bf7a" stroke="#0b1716" stroke-width="0.6">${dots}</g>
    <g class="fg-labels" fill="#fff3d6" font-family="Pretendard, sans-serif" font-size="8.2" font-weight="700" stroke="#0b1716" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke">${labels}</g>
  </svg>`;
}

function qualityWord(key, kind) {
  // kind: 'bright' | 'sharp'
  if (kind === 'bright') {
    if (key === 'low') return L(S['photo.qBrightLow']);
    if (key === 'high') return L(S['photo.qBrightHigh']);
    return L(S['photo.qGood']);
  }
  if (key === 'low') return L(S['photo.qBad']);
  if (key === 'mid') return L(S['photo.qMid']);
  return L(S['photo.qGood']);
}
/* ---------- FateLens v3.0 — 관상·손금 사진 AI 자동 판독 (읽기 전용 카드) ----------
   · 사진을 올리면 브라우저에서 최대 변 768px · JPEG 0.78 로 줄여 /api/fate-vision 으로 보내고,
     서버가 Gemini Vision 으로 판독한 detectedIds(2~4개)·summary 를 돌려주면
     선택 세트(selectedFace/Palm)를 자동으로 채워 통합 해설(p8)에 바로 반영한다.
   · 수동 특징 체크 UI 는 없다 — 사진만 올리면 된다. 다시 올리기 / 삭제 버튼으로만 조정한다.
   · 사진은 판독 후 서버에 남지 않는다. 로그인 + [선택] 보관 체크 사용자만 계정 비공개 저장소
     (/api/fate-profile, Vercel Blob private)에 640px·0.72·≈150KB 썸네일 + detectedIds + summary + 기본정보를 보관한다. */
function photoCardTemplate(kind) {
  const ps = photoState[kind];
  if (!ps) return '';
  const title = L(S[kind === 'face' ? 'vision.faceTitle' : 'vision.palmTitle']);
  const hasTraits = !!(ps.detectedIds && ps.detectedIds.length);
  const overlay = hasTraits ? featGuideSvg(kind) : '';
  let body = '';
  if (ps.status === 'analyzing') {
    body = `<p class="vision-status is-analyzing"><span class="vision-spinner" aria-hidden="true"></span>${escapeHtml(L(S[kind === 'face' ? 'vision.analyzingFace' : 'vision.analyzingPalm']))}</p>`;
  } else if (ps.status === 'done') {
    const feats = (ps.detectedIds || [])
      .map(code => (READING[kind] || []).find(f => f.code === code))
      .filter(Boolean).slice(0, 4);
    const tags = feats.map(f => `<span class="vision-tag">${escapeHtml(L(f.name))}</span>`).join('');
    body = `<div class="vision-tags">${tags}</div><p class="vision-summary">${escapeHtml(ps.summary || '')}</p><p class="vision-note">${escapeHtml(L(S['vision.note']))}</p>`;
  } else if (ps.status === 'not_detected') {
    body = `<p class="vision-status is-error">${escapeHtml(ps.message || L(S['vision.notDetected']))}</p>`;
  } else if (ps.status === 'error') {
    body = `<p class="vision-status is-error">${escapeHtml(ps.message || L(S['vision.error']))}</p>`;
  }
  return `<div class="vision-card" data-kind="${kind}" data-status="${escapeHtml(ps.status || 'idle')}">
    <div class="vision-thumb"><img src="${ps.dataUrl}" alt="${escapeHtml(title)}">${overlay}</div>
    <div class="vision-body">
      <div class="vision-head"><span class="vision-title">${escapeHtml(title)}</span><span class="vision-badge">AI</span></div>
      ${body}
      <div class="vision-actions">
        <button type="button" class="vision-btn primary" data-photo-retry="${kind}">${escapeHtml(L(S['vision.again']))}</button>
        <button type="button" class="vision-btn danger" data-photo-remove="${kind}">${escapeHtml(L(S['vision.remove']))}</button>
      </div>
    </div>
  </div>`;
}
function renderPhotoGuides() {
  const wrap = $('photo-guides');
  if (!wrap) return;
  wrap.innerHTML = photoCardTemplate('face') + photoCardTemplate('palm');
}
function wireVisionCardActions() {
  const wrap = $('photo-guides');
  if (!wrap || wrap._wired) return;
  wrap._wired = true;
  wrap.addEventListener('click', function (e) {
    const t = e.target && e.target.closest ? e.target.closest('[data-photo-retry],[data-photo-remove]') : null;
    if (!t) return;
    const retryKind = t.getAttribute('data-photo-retry');
    if (retryKind) {
      const inp = $(retryKind === 'face' ? 'in-face' : 'in-palm');
      if (inp) { inp.value = ''; inp.click(); }
      return;
    }
    const rm = t.getAttribute('data-photo-remove');
    if (rm) removePhotoKind(rm);
  });
}

/* ---------- 이미지 축소·압축 (브라우저 캔버스) ---------- */
function compressImageToJpeg(img, maxSide, quality, maxBytes) {
  return new Promise(function (resolve) {
    try {
      const rw = img.naturalWidth || img.width, rh = img.naturalHeight || img.height;
      const sc = Math.min(1, maxSide / Math.max(rw, rh));
      const w = Math.max(1, Math.round(rw * sc)), h = Math.max(1, Math.round(rh * sc));
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      if (!ctx) { resolve(null); return; }
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      let q = quality, dataUrl = '', bytes = 0;
      for (let i = 0; i < 8; i++) {
        dataUrl = c.toDataURL('image/jpeg', q);
        bytes = Math.round(dataUrl.length * 3 / 4);
        if (!maxBytes || bytes <= maxBytes) break;
        q = Math.max(0.3, q - 0.08);
      }
      resolve({ dataUrl: dataUrl, bytes: bytes, w: w, h: h });
    } catch (_) { resolve(null); }
  });
}
function loadImageFromDataUrl(src) {
  return new Promise(function (resolve) {
    if (!src) { resolve(null); return; }
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/* ---------- 사진 업로드 → 자동 판독 ---------- */
function setSelectedForKind(kind, ids) {
  const list = READING[kind] || [];
  const set = new Set();
  (Array.isArray(ids) ? ids : []).forEach(function (id) {
    if (list.some(f => f.code === id)) set.add(id);
  });
  if (kind === 'face') selectedFace = set; else selectedPalm = set;
}
function visionAllowedIds(kind) { return (READING[kind] || []).map(f => f.code); }

function bindPhotoInput(inputId, previewId, kind) {
  const inp = $(inputId);
  if (!inp) return;
  inp.addEventListener('change', () => {
    const f = inp.files && inp.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const res = analyzeImage(img);
        const preview = {
          dataUrl: e.target.result, bright: res.bright, sharp: res.sharp, w: res.w, h: res.h,
          status: 'analyzing', detectedIds: [], summary: '', confidence: '', lang: lang, message: '', reqId: 0
        };
        photoState[kind] = preview;
        if (kind === 'face') faceUploaded = true; else palmUploaded = true;
        setSelectedForKind(kind, []);
        refreshPhotoLabels();
        renderPhotoGuides();
        /* 판독·미리보기·보관에 쓸 사진을 최대 변 768px · JPEG 0.78 로 줄인다 */
        compressImageToJpeg(img, 768, 0.78, 350000).then(function (out) {
          const cur = photoState[kind];
          if (!cur || cur !== preview) return;
          if (out && out.dataUrl) { cur.dataUrl = out.dataUrl; cur.w = out.w; cur.h = out.h; cur.bytes = out.bytes; }
          refreshPhotoLabels();
          renderPhotoGuides();
          requestVision(kind);
        });
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(f);
  });
}

async function requestVision(kind) {
  const ps = photoState[kind];
  if (!ps || !ps.dataUrl) return;
  const reqId = (ps.reqId || 0) + 1;
  ps.reqId = reqId;
  ps.status = 'analyzing'; ps.message = ''; ps.detectedIds = []; ps.summary = ''; ps.confidence = '';
  setSelectedForKind(kind, []);
  refreshPhotoLabels(); renderPhotoGuides();
  let payload = null;
  try {
    const b64 = String(ps.dataUrl || '').split(',')[1] || '';
    const res = await fetch(FATE_API_BASE + '/api/fate-vision', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ kind: kind, imageBase64: b64, mimeType: 'image/jpeg', lang: lang, allowedIds: visionAllowedIds(kind) }),
      cache: 'no-store', credentials: 'omit'
    });
    try { payload = await res.json(); } catch (_) { payload = null; }
    if (!res.ok && !payload) payload = { ok: false, error: 'network', message: '' };
  } catch (_) { payload = { ok: false, error: 'network', message: '' }; }
  const cur = photoState[kind];
  if (!cur || cur.reqId !== reqId) return; /* 그사이 새 사진·삭제·재요청 → 이 응답은 버린다 */
  if (payload && payload.ok === true && Array.isArray(payload.detectedIds)) {
    const ids = payload.detectedIds.filter(id => (READING[kind] || []).some(f => f.code === id)).slice(0, 4);
    cur.detectedIds = ids;
    cur.summary = String(payload.summary || '');
    cur.confidence = payload.confidence || 'medium';
    cur.lang = lang;
    cur.status = ids.length ? 'done' : 'not_detected';
    cur.message = ids.length ? '' : L(S['vision.notDetected']);
  } else if (payload && payload.error === 'not_detected') {
    cur.status = 'not_detected';
    cur.message = payload.message || L(S['vision.notDetected']);
  } else {
    cur.status = 'error';
    cur.message = L(S['vision.error']);
  }
  if (cur.status !== 'done') cur.detectedIds = [];
  setSelectedForKind(kind, cur.detectedIds);
  refreshPhotoLabels(); renderPhotoGuides();
  if (cur.status === 'done') {
    if (typeof saveBasicProfile === 'function') saveBasicProfile();
    if (photoLoggedIn() && photoConsentOn()) savePhotosToAccount();
  }
}
function waitForVision(kind) {
  return new Promise(function (resolve) {
    const t0 = Date.now();
    const timer = setInterval(function () {
      const ps = photoState[kind];
      if (!ps || ps.status !== 'analyzing' || Date.now() - t0 > 25000) { clearInterval(timer); resolve(); }
    }, 150);
  });
}
/* 통합 리포트를 그리기 전에: 아직 판독 중이면 끝날 때까지 기다리고, 실패·미판독 사진이 있으면 한 번 더 판독한다. */
async function ensurePhotoVisionReady() {
  const jobs = [];
  ['face', 'palm'].forEach(function (kind) {
    const ps = photoState[kind];
    if (!ps || !ps.dataUrl) return;
    if (ps.status === 'analyzing') jobs.push(waitForVision(kind));
    else if (ps.status === 'error' || (ps.status === 'not_detected' && ps.lang !== lang)) jobs.push(requestVision(kind));
  });
  if (jobs.length) { try { await Promise.all(jobs); } catch (_) {} }
}
/* 언어를 바꾸면 이미 판독된 사진도 새 언어로 다시 판독한다 */
function refreshVisionLanguage() {
  ['face', 'palm'].forEach(function (kind) {
    const ps = photoState[kind];
    if (ps && ps.dataUrl && ps.lang && ps.lang !== lang && ps.status !== 'analyzing') requestVision(kind);
  });
}

async function removePhotoKind(kind) {
  photoState[kind] = null;
  if (kind === 'face') { faceUploaded = false; selectedFace = new Set(); const i = $('in-face'); if (i) i.value = ''; }
  else { palmUploaded = false; selectedPalm = new Set(); const i = $('in-palm'); if (i) i.value = ''; }
  refreshPhotoLabels(); renderPhotoGuides();
  if (photoLoggedIn() && photoConsentOn()) {
    try {
      await fetch(FATE_API_BASE + '/api/fate-profile?kind=' + encodeURIComponent(kind), {
        method: 'DELETE', headers: fateAuthHeaders(), cache: 'no-store', credentials: 'omit'
      });
    } catch (_) {}
  }
}

/* ---------- v3.0: 로그인 + 선택 동의 계정 보관 (서버 비공개 Blob) + 1탭 삭제 ----------
   · 비로그인·미동의: /api/fate-profile 호출 자체를 하지 않는다(서버 저장 0건).
   · 로그인 + `[선택] 내 계정에 관상·손금 사진 보관하기` 체크 시에만
     압축 JPEG(최대 변 640 · 품질 0.72 · ≈150KB) + detectedIds + summary + 기본정보를
     Authorization: Bearer <FateLens 세션> 으로 /api/fate-profile 에 보관한다. */
const PHOTO_CONSENT_KEY = 'fatelens_photo_consent_v1';
function photoLoggedIn() {
  return !!(typeof fateHubSession !== 'undefined' && fateHubSession && fateHubSession.token);
}
function photoConsentOn() { try { return localStorage.getItem(PHOTO_CONSENT_KEY) === '1'; } catch (_) { return false; } }
function fateAuthHeaders() {
  return { 'Content-Type': 'application/json', 'Accept': 'application/json', 'Authorization': 'Bearer ' + (fateHubSession ? fateHubSession.token : '') };
}
function collectBasicProfile() {
  const nameEl = $('in-name'), timeEl = $('in-time'), ctxEl = $('in-context');
  const yEl = $('in-year'), mEl = $('in-month'), dEl = $('in-day');
  return {
    name: nameEl ? String(nameEl.value || '').trim() : '',
    dateStr: (yEl && mEl && dEl && yEl.value && mEl.value && dEl.value) ? (yEl.value + '-' + String(mEl.value).padStart(2, '0') + '-' + String(dEl.value).padStart(2, '0')) : '',
    timeVal: timeEl ? String(timeEl.value || '') : '',
    gender: gender, mbti: (mbti || []).join(''), topic: topic,
    context: ctxEl ? String(ctxEl.value || '') : ''
  };
}
function applyBasicProfile(p) {
  if (!p || typeof p !== 'object') return;
  if (p.name != null) { const el = $('in-name'); if (el) el.value = p.name; }
  if (p.dateStr && /^\d{4}-\d{2}-\d{2}$/.test(p.dateStr)) {
    const parts = p.dateStr.split('-').map(Number);
    if (parts.length === 3) populateDateSelects(parts[0], parts[1], parts[2]);
  }
  if (p.timeVal != null) { const el = $('in-time'); if (el) el.value = String(p.timeVal); }
  if (p.gender === 'M' || p.gender === 'F') {
    gender = p.gender;
    document.querySelectorAll('[data-gender]').forEach(b => b.classList.toggle('selected', b.dataset.gender === gender));
  }
  if (p.mbti && /^[EI][NS][TF][JP]$/.test(p.mbti)) {
    mbti = p.mbti.split('');
    mbti.forEach((v, idx) => document.querySelectorAll(`[data-dim="${idx}"]`).forEach(b => b.classList.toggle('selected', b.dataset.val === v)));
    const mo = $('mbti-out'); if (mo) mo.textContent = p.mbti;
  }
  if (p.topic) {
    const topicMap = { '종합': 'general', '자산·소득': 'wealth', '인연·관계': 'love', '일·전환': 'work' };
    topic = topicMap[p.topic] || p.topic;
    document.querySelectorAll('[data-topic]').forEach(b => b.classList.toggle('selected', b.dataset.topic === topic));
  }
  if (p.context != null) { const ce = $('in-context'); if (ce) ce.value = p.context; }
  updateLivePreview();
}
let acctBasicTimer = null;
function scheduleBasicSaveToAccount() {
  if (!photoLoggedIn() || !photoConsentOn()) return;
  if (acctBasicTimer) clearTimeout(acctBasicTimer);
  acctBasicTimer = setTimeout(function () {
    acctBasicTimer = null;
    if (!photoLoggedIn() || !photoConsentOn()) return;
    fetch(FATE_API_BASE + '/api/fate-profile', {
      method: 'POST', headers: fateAuthHeaders(), cache: 'no-store', credentials: 'omit',
      body: JSON.stringify({ consent: true, basic: collectBasicProfile() })
    }).catch(function () {});
  }, 1200);
}
function hasLegacyLocalPhotos() {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      if (String(localStorage.key(i) || '').indexOf('fatelens_photos_v1_') === 0) return true;
    }
  } catch (_) {}
  return false;
}
function removeLegacyLocalPhotos() {
  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = String(localStorage.key(i) || '');
      if (k.indexOf('fatelens_photos_v1_') === 0) keys.push(k);
    }
    keys.forEach(k => localStorage.removeItem(k));
  } catch (_) {}
}
async function savePhotosToAccount() {
  if (!photoLoggedIn() || !photoConsentOn()) return false;
  let okAny = false;
  const basic = collectBasicProfile();
  for (const kind of ['face', 'palm']) {
    const ps = photoState[kind];
    if (!ps || ps.status !== 'done' || !ps.dataUrl) continue;
    const img = await loadImageFromDataUrl(ps.dataUrl);
    let thumb = null;
    if (img) thumb = await compressImageToJpeg(img, 640, 0.72, 150000);
    if (photoState[kind] !== ps) continue;
    const dataUrl = (thumb && thumb.dataUrl) ? thumb.dataUrl : ps.dataUrl;
    if (dataUrl !== ps.dataUrl) { ps.dataUrl = dataUrl; ps.bytes = thumb ? thumb.bytes : ps.bytes; refreshPhotoLabels(); renderPhotoGuides(); }
    try {
      const res = await fetch(FATE_API_BASE + '/api/fate-profile', {
        method: 'POST', headers: fateAuthHeaders(), cache: 'no-store', credentials: 'omit',
        body: JSON.stringify({
          consent: true, kind: kind, dataUrl: dataUrl,
          detectedIds: ps.detectedIds || [], summary: ps.summary || '',
          confidence: ps.confidence || 'medium', lang: ps.lang || lang, basic: basic
        })
      });
      if (res.ok) okAny = true;
    } catch (_) {}
  }
  if (!okAny) {
    /* 사진이 아직 없어도 동의 표시와 기본 정보는 계정에 남긴다 */
    try {
      const res = await fetch(FATE_API_BASE + '/api/fate-profile', {
        method: 'POST', headers: fateAuthHeaders(), cache: 'no-store', credentials: 'omit',
        body: JSON.stringify({ consent: true, basic: basic })
      });
      if (res.ok) okAny = true;
    } catch (_) {}
  }
  return okAny;
}
async function restoreSavedPhotos() {
  if (!photoLoggedIn()) return false;
  try {
    const res = await fetch(FATE_API_BASE + '/api/fate-profile', {
      method: 'GET', headers: fateAuthHeaders(), cache: 'no-store', credentials: 'omit'
    });
    if (!res.ok) return false;
    const d = await res.json().catch(() => null);
    if (!d || d.ok !== true || !d.profile || d.profile.consent !== true) return false;
    const prof = d.profile;
    try { localStorage.setItem(PHOTO_CONSENT_KEY, '1'); } catch (_) {}
    if (prof.basic) applyBasicProfile(prof.basic);
    let any = false;
    ['face', 'palm'].forEach(function (kind) {
      const p = prof[kind];
      if (!p || !p.dataUrl) return;
      photoState[kind] = {
        dataUrl: p.dataUrl, status: 'done',
        detectedIds: Array.isArray(p.detectedIds) ? p.detectedIds : [],
        summary: p.summary || '', confidence: p.confidence || 'medium', lang: p.lang || 'ko',
        message: '', reqId: 0, restored: true
      };
      if (kind === 'face') faceUploaded = true; else palmUploaded = true;
      setSelectedForKind(kind, p.detectedIds || []);
      any = true;
    });
    if (any) { refreshPhotoLabels(); renderPhotoGuides(); }
    syncPhotoConsentUi();
    return any;
  } catch (_) { return false; }
}
async function deleteSavedPhotos(silent) {
  removeLegacyLocalPhotos();
  photoState = { face: null, palm: null };
  faceUploaded = false; palmUploaded = false;
  selectedFace = new Set(); selectedPalm = new Set();
  const fi = $('in-face'), pi = $('in-palm');
  if (fi) fi.value = '';
  if (pi) pi.value = '';
  refreshPhotoLabels(); renderPhotoGuides();
  if (photoLoggedIn()) {
    try {
      await fetch(FATE_API_BASE + '/api/fate-profile', { method: 'DELETE', headers: fateAuthHeaders(), cache: 'no-store', credentials: 'omit' });
    } catch (_) {}
  }
  if (!silent) toast(Sget('photo.deleted'));
  syncPhotoConsentUi();
}
function clearAccountPhotosOnLogout() {
  photoState = { face: null, palm: null };
  faceUploaded = false; palmUploaded = false;
  selectedFace = new Set(); selectedPalm = new Set();
  const fi = $('in-face'), pi = $('in-palm');
  if (fi) fi.value = '';
  if (pi) pi.value = '';
  refreshPhotoLabels(); renderPhotoGuides();
}
function syncPhotoConsentUi() {
  const wrap = $('photo-consent-wrap'), hint = $('photo-login-hint'), cb = $('photo-consent'), del = $('btn-photo-delete');
  const logged = photoLoggedIn();
  if (wrap) wrap.classList.toggle('hidden', !logged);
  if (hint) hint.classList.toggle('hidden', logged);
  if (cb) cb.checked = logged && photoConsentOn();
  if (del) del.hidden = !logged;
}
function initPhotoConsentUi() {
  wireVisionCardActions();
  syncPhotoConsentUi();
  restoreSavedPhotos();
  syncPhotoConsentUi();
  const cb = $('photo-consent');
  if (cb && !cb._wired) {
    cb._wired = true;
    cb.addEventListener('change', async function () {
      if (!photoLoggedIn()) { cb.checked = false; return; }
      try { localStorage.setItem(PHOTO_CONSENT_KEY, cb.checked ? '1' : '0'); } catch (_) {}
      if (cb.checked) {
        const ok = await savePhotosToAccount();
        toast(Sget(ok ? 'photo.saved' : 'photo.consentOn'));
      } else {
        removeLegacyLocalPhotos();
        try {
          await fetch(FATE_API_BASE + '/api/fate-profile', { method: 'DELETE', headers: fateAuthHeaders(), cache: 'no-store', credentials: 'omit' });
        } catch (_) {}
        toast(Sget('photo.consentOff'));
      }
      syncPhotoConsentUi();
    });
  }
  const del = $('btn-photo-delete');
  if (del && !del._wired) {
    del._wired = true;
    del.addEventListener('click', async function () {
      if (!photoLoggedIn()) return;
      const had = !!(photoState.face || photoState.palm) || hasLegacyLocalPhotos() || photoConsentOn();
      await deleteSavedPhotos(true);
      toast(Sget(had ? 'photo.deleted' : 'photo.nothingSaved'));
    });
  }
}

/* v3.1 — 타로 카드 SVG·부동산 궁합·궁합·타로 홈 코드는 app-tabs.js 로 분리 (ensureExtras) */

/* ============================================================
   FateLens v2.8 — core
   · /data/*.json lazy fetch (탭에 처음 들어올 때만 로딩)
   · 유료/구독/오너 권한 통합: isUnlocked(scope)
       - owner / 월·연 구독 = 전 탭 올패스
       - 단건(single) = 결제한 그 리포트(탭)만 (기존 v2.7 사주 리포트·궁합 동작은 유지)
   · 공용 페이월(.fs-lock) · 용어 물음표 버튼 · 결과 다시 그리기
   ============================================================ */

const V28_DATA_URLS = {
  hwatu: '/data/hwatu-db.json',
  cartomancy: '/data/cartomancy-db.json',
  iching: '/data/iching-pastlife-db.json',
  dream: '/data/dream-omen-db.json',
  fengshui: '/data/fengshui-dates-db.json'
};
const V28_MODES = ['saju', 'compat', 'tarot', 'iching', 'dream', 'fengshui'];
const V28_ELI = { wood: 0, fire: 1, earth: 2, metal: 3, water: 4 };
const V28 = { db: {}, pending: {}, err: {}, wired: false };
const V28_SHARE = {};

/* ---------- small helpers ---------- */
function v28T(ko, en) { return lang === 'ko' ? ko : en; }
function v28O(o) {            /* {ko,en} 또는 {kr,en} 객체 / 문자열 */
  if (o == null) return '';
  if (typeof o === 'string') return o;
  if (lang === 'ko') return o.ko != null ? o.ko : (o.kr != null ? o.kr : '');
  return o.en != null ? o.en : '';
}
function v28F(obj, base) { return obj ? (lang === 'ko' ? (obj[base + '_kr'] || '') : (obj[base + '_en'] || '')) : ''; }
function v28Pad2(n) { return (n < 10 ? '0' : '') + n; }
function v28ISO(y, m, d) { return y + '-' + v28Pad2(m) + '-' + v28Pad2(d); }
function v28Today() { const n = new Date(); return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() }; }
function v28WeekKr(dt) { return ['일', '월', '화', '수', '목', '금', '토'][dt.getDay()]; }
function v28WeekEn(dt) { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dt.getDay()]; }
function v28ParseISO(s) { const p = String(s || '').split('-').map(Number); return { y: p[0], m: p[1], d: p[2] }; }
function v28DateUTC(y, m, d) { return Date.UTC(y, m - 1, d); }

/* ---------- lazy data fetch ---------- */
function v28Load(name) {
  if (V28.db[name]) return Promise.resolve(V28.db[name]);
  if (V28.pending[name]) return V28.pending[name];
  V28.err[name] = null;
  V28.pending[name] = fetch(V28_DATA_URLS[name], { headers: { 'Accept': 'application/json' } })
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(j => { V28.db[name] = j; V28.pending[name] = null; return j; })
    .catch(e => { V28.pending[name] = null; V28.err[name] = String((e && e.message) || e || 'error'); throw e; });
  return V28.pending[name];
}
/* data 를 쓰는 패널에 로딩/오류 문구를 그린다 */
function v28LoadInto(name, elId, onReady) {
  const el = $(elId);
  if (el && !V28.db[name]) el.innerHTML = '<div class="fs-loading">' + escapeHtml(L(S['v28.loading'])) + '</div>';
  if (V28.db[name]) { onReady(V28.db[name]); return; }
  v28Load(name).then(db => { onReady(db); }).catch(() => {
    const e2 = $(elId);
    if (e2) e2.innerHTML = '<div class="fs-lerror"><span>' + escapeHtml(L(S['v28.loadErr'])) + '</span><button type="button" class="ghost-btn fs-lretry" data-v28retry="' + name + '">' + escapeHtml(L(S['v28.retry'])) + '</button></div>';
  });
}

/* ---------- unlock scopes ---------- */
function v28PlanOf(scope) {
  if (typeof ownerUnlocked !== 'undefined' && ownerUnlocked) return 'owner';
  if (typeof paidActive === 'undefined' || !paidActive) return 'free';
  const rec = (typeof paidInfo !== 'undefined' && paidInfo) ? paidInfo : null;
  const plan = (rec && rec.plan) || 'single';
  if (plan === 'monthly' || plan === 'yearly') return 'pass';
  const s = (rec && rec.scope) || 'saju';
  if (scope === s) return 'single';
  /* v2.7 이하부터 있던 단건 동작(사주 리포트·궁합 상세 열람)은 회귀 0을 위해 유지 —
     단, v2.8 새 탭(화투·트럼프·결단·전생·꿈·징조·풍수·택일) 단건 구매는 그 리포트만 연다 */
  const legacy = !rec || !rec.scope || rec.scope === 'saju' || rec.scope === 'compat';
  if ((scope === 'saju' || scope === 'compat') && legacy) return 'single';
  return 'free';
}
function isUnlocked(scope) { return v28PlanOf(scope) !== 'free'; }
function v28UnlockTag(scope) {
  const p = v28PlanOf(scope);
  if (p === 'owner') return v28T('오너 전체 공개', 'Owner view');
  if (p === 'pass') return v28T('구독 올패스', 'Subscription pass');
  if (p === 'single') return v28T('유료 열람', 'Paid view');
  return '';
}
function v28ScopeLabel(scope) {
  return scope === 'saju' ? v28T('사주 리포트', 'Saju report')
    : scope === 'compat' ? v28T('궁합 상세', 'Compatibility reading')
    : scope === 'hwatu' ? v28T('화투점 상세 풀이', 'Hwatu detailed reading')
    : scope === 'trump' ? v28T('트럼프 상세 풀이', 'Trump card detailed reading')
    : scope === 'iching' ? v28T('결단·전생 상세 풀이', 'Decision · past-life reading')
    : scope === 'dream' ? v28T('꿈·징조 상세 풀이', 'Dream & omen detailed reading')
    : scope === 'fengshui' ? v28T('풍수·택일 맞춤 전략', 'Feng shui · date strategy')
    : scope;
}

/* ---------- glossary ? button ---------- */
function v28Q(id) {
  return '<button type="button" class="gloss-term v28-q" data-term="' + id + '" aria-haspopup="dialog" aria-expanded="false" aria-label="' + escapeHtml(v28T('설명 보기', 'see explanation')) + '">?</button>';
}

/* ---------- shared paywall (.fs-lock) ---------- */
/* inst: DOM 인스턴스 키(고유), scope: 결제 단위(권한) */
function v28PaywallHtml(scope, inst, o) {
  o = o || {};
  const preview = (o.preview || []).map(p => '<p>' + escapeHtml(p) + '</p>').join('');
  const head = o.head || L(S['v28.pay.head']);
  const desc = o.desc || L(S['v28.pay.desc']);
  const btn = o.btn || L(S['v28.pay.btn']);
  return '<div class="fs-lock" id="fs-lock-' + inst + '" data-lockscope="' + scope + '">' +
    '<div class="fs-lock-blur" aria-hidden="true">' + preview + '</div>' +
    '<div class="fs-lock-body">' +
      '<span class="fs-lock-ico" aria-hidden="true">🔒</span>' +
      '<h4>' + escapeHtml(head) + '</h4>' +
      '<p>' + escapeHtml(desc) + '</p>' +
      '<div class="paywall-price">' + PRICING[lang].single + '</div>' +
      '<label class="agree-row" for="agree-v28-' + inst + '"><input type="checkbox" id="agree-v28-' + inst + '"><span>' + escapeHtml(L(S['v28.pay.consent'])) + '</span></label>' +
      '<button type="button" class="paywall-btn" data-v28pay="' + scope + '" id="btn-v28pay-' + inst + '">' + escapeHtml(btn) + '</button>' +
      '<p class="paywall-rate">' + escapeHtml(L(S['v28.pay.rate'])) + '</p>' +
      '<div class="save-msg" id="fs-save-msg-' + inst + '" role="status" aria-live="polite"></div>' +
      '<div class="fs-owner-entry"><button type="button" class="owner-link" data-v28owner="' + inst + '">' + escapeHtml(L(S['owner.open'])) + '</button>' +
        '<form class="owner-form hidden" data-v28ownerform="' + inst + '" autocomplete="off">' +
          '<input type="text" data-v28ownerinput="' + inst + '" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="' + escapeHtml(L(S['owner.ph'])) + '" aria-label="' + escapeHtml(L(S['owner.aria'])) + '">' +
          '<button type="submit" class="owner-submit">' + escapeHtml(L(S['owner.confirm'])) + '</button>' +
          '<span class="owner-msg" data-v28ownermsg="' + inst + '" role="status" aria-live="polite"></span>' +
        '</form></div>' +
    '</div>' +
  '</div>';
}
/* 상세 블록 머리말: 잠겼을 때 / 열렸을 때 */
function v28DetailHead(title, scope) {
  const open = isUnlocked(scope);
  return '<h4 class="fs-detail-title">' + escapeHtml(title) + (open ? ' <span class="fs-unlock-tag">' + escapeHtml(v28UnlockTag(scope)) + '</span>' : '') + '</h4>';
}
function v28LockNote(scope) {
  return '<div class="fs-locknote"><span aria-hidden="true">🔒</span> ' + escapeHtml(L(S['v28.lockNote'])) + '</div>';
}

/* ---------- user profile from 사주 tab inputs ---------- */
function v28User() {
  try {
    const ye = $('in-year'), me = $('in-month'), de = $('in-day');
    let y = ye ? Number(ye.value) : 0, m = me ? Number(me.value) : 0, d = de ? Number(de.value) : 0;
    if (!(y >= 1900 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) {
      y = 1992; m = 5; d = 14;
    }
    const dateStr = v28ISO(y, m, d);
    const saju = calcSaju(dateStr, 'unknown', (typeof gender === 'string' ? gender : 'M'));
    const yP = (saju.pillars || []).filter(p => p.key === 'year' && p.p)[0];
    const yearBr = yP ? yP.p.br : 0;
    const z = getZodiac(m, d);
    const dmEl = STEM_EL[saju.dayStem];
    const brEl = BR_EL[yearBr];
    return {
      y: y, m: m, d: d, dateStr: dateStr, saju: saju,
      dayStem: saju.dayStem, dayBr: saju.dayBr, yearBr: yearBr,
      dmEl: dmEl, dmElIdx: V28_ELI[dmEl], yongEl: saju.yongEl, yongElIdx: V28_ELI[saju.yongEl],
      brEl: brEl, brElIdx: V28_ELI[brEl],
      zodiac: z, zodiacElIdx: V28_ELI[z.elKey] != null ? V28_ELI[z.elKey] : 0,
      elCount: saju.elCount
    };
  } catch (_) { return null; }
}

/* ---------- seeded random ---------- */
function v28Mulberry32(a) {
  a = a >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function v28Shuffle(arr, seed) {
  const rnd = v28Mulberry32(seed);
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function v28TodaySeed() { const n = new Date(); return ((n.getFullYear() * 10000 + (n.getMonth() + 1) * 100 + n.getDate()) >>> 0); }
function v28RandSeed() { return (Math.floor(Math.random() * 0x7fffffff) ^ (Date.now() & 0x7fffffff)) >>> 0; }

/* ---------- 일진 · 음력 (풍수·택일 + 꿈·징조 공용) ---------- */
function v28DayGanjiIndex(y, m, d) {
  const days = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return ((days + 17) % 60 + 60) % 60;
}
/* lunar_month_starts: [[iso, lunarYear, lunarMonth, leap], ...] — 이진 탐색 */
function v28SolarToLunar(table, y, m, d) {
  const t = Date.UTC(y, m - 1, d);
  let lo = 0, hi = table.length - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const rowT = Date.parse(table[mid][0] + 'T00:00:00Z');
    if (rowT <= t) { ans = mid; lo = mid + 1; } else hi = mid - 1;
  }
  if (ans < 0) return null;
  const row = table[ans];
  const diff = Math.round((t - Date.parse(row[0] + 'T00:00:00Z')) / 86400000);
  return { lunarYear: row[1], lunarMonth: row[2], leap: !!row[3], lunarDay: diff + 1 };
}
function v28IsSonFree(l) { return !!l && (l.lunarDay % 10 === 9 || l.lunarDay % 10 === 0); }

/* ---------- rerender everything (결제·구독·오너·언어 전환 뒤) ---------- */
function v28RefreshAll() {
  try { if (typeof hwatuRerender === 'function') hwatuRerender(); } catch (_) {}
  try { if (typeof trumpRerender === 'function') trumpRerender(); } catch (_) {}
  try { if (typeof ichingRerender === 'function') ichingRerender(); } catch (_) {}
  try { if (typeof dreamRerender === 'function') dreamRerender(); } catch (_) {}
  try { if (typeof fengshuiRerender === 'function') fengshuiRerender(); } catch (_) {}
}

/* ---------- delegated events (한 번만) ---------- */
function v28WireOnce() {
  if (V28.wired) return;
  V28.wired = true;
  document.addEventListener('click', function (e) {
    const t = e.target;
    if (!t || !t.closest) return;
    const pay = t.closest('[data-v28pay]');
    if (pay) { e.preventDefault(); handlePay('single', { currentTarget: pay }); return; }
    const own = t.closest('[data-v28owner]');
    if (own) {
      const inst = own.getAttribute('data-v28owner');
      const form = document.querySelector('[data-v28ownerform="' + inst + '"]');
      if (form) { form.classList.toggle('hidden'); if (!form.classList.contains('hidden')) { const inp = form.querySelector('input'); if (inp) inp.focus(); } }
      return;
    }
    const retry = t.closest('[data-v28retry]');
    if (retry) { const n = retry.getAttribute('data-v28retry'); v28RetryLoad(n); return; }
    const sh = t.closest('[data-v28share]');
    if (sh) { e.preventDefault(); v28ShareClick(sh.getAttribute('data-v28share')); return; }
  });
  document.addEventListener('submit', function (e) {
    const f = e.target && e.target.closest ? e.target.closest('[data-v28ownerform]') : null;
    if (!f) return;
    e.preventDefault();
    const inst = f.getAttribute('data-v28ownerform');
    const inp = f.querySelector('input');
    const msg = document.querySelector('[data-v28ownermsg="' + inst + '"]');
    Promise.resolve(tryOwnerUnlock(inp ? inp.value : '')).then(function (ok) {
      if (ok) {
        if (msg) msg.textContent = '';
        toast(Sget('owner.unlocked'));
        v28RefreshAll();
        if (typeof refreshCompatIfShowing === 'function') refreshCompatIfShowing();
        refreshReportIfShowing();
      } else if (msg) msg.textContent = L(S['owner.wrong']);
    });
  });
}

/* 데이터 로딩 실패 뒤 '다시 시도' — 그 탭을 다시 초기화 */
function v28RetryLoad(name) {
  V28.err[name] = null;
  if (name === 'hwatu' || name === 'cartomancy') initTarotHome();
  else if (name === 'iching') initIchingTab();
  else if (name === 'dream') initDreamTab();
  else if (name === 'fengshui') initFengshuiTab();
}

/* ---------- 결과 공유 (1탭) ---------- */
function v28SetShare(key, title, text, mode) {
  V28_SHARE[key] = { title: title, text: text, url: 'https://fate.zlbu.kr/' + (mode ? ('?mode=' + mode) : '') };
}
function v28ShareBtn(key) {
  return '<div class="v28-share-row"><button type="button" class="v28-share-btn" data-v28share="' + key + '"><span aria-hidden="true">📤</span> ' + escapeHtml(v28T('결과 공유하기', 'Share result')) + '</button></div>' +
    '<div class="v28-brand">◆ FateLens · ' + v28T('페이트렌즈', 'FateLens Korea') + ' · fate.zlbu.kr</div>';
}
function v28CopyRaw(full, done) {
  try {
    const ta = document.createElement('textarea');
    ta.value = full; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    document.body.removeChild(ta);
    if (ok) { done(); return true; }
  } catch (_) {}
  return false;
}
function v28ShareClick(key) {
  const payload = V28_SHARE[key];
  if (!payload) return;
  try { fateTrack('shareClick'); } catch (_) {}
  const url = payload.url || 'https://fate.zlbu.kr/';
  const full = payload.text + '\n' + url;
  const copied = function () { toast(v28T('공유 문구가 복사되었어요!', 'Share text copied!')); };
  const copy = function () { if (!v28CopyRaw(full, copied)) toast(payload.text); };
  if (navigator.share) {
    navigator.share({ title: payload.title || 'FateLens', text: payload.text, url: url }).catch(function (err) {
      /* 취소(AbortError)를 포함해 공유 창이 닫히면 클립보드 복사로 넘어간다 */
      copy();
    });
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(full).then(copied).catch(copy);
    return;
  }
  copy();
}

/* ---------- 공용 조각 ---------- */
function v28ChipsHtml(items, activeKey, attr, cls) {
  return items.map(it => '<button type="button" class="' + (cls || 'fs-chip') + (it.key === activeKey ? ' active' : '') + '" data-' + attr + '="' + escapeHtml(it.key) + '" aria-pressed="' + (it.key === activeKey ? 'true' : 'false') + '">' + escapeHtml(it.label) + '</button>').join('');
}
function v28Stars(score) {
  const n = Math.max(0, Math.min(5, Number(score) || 0));
  let out = '';
  for (let i = 1; i <= 5; i++) out += i <= n ? '★' : '☆';
  return out;
}


/* v3.1 — 화투·트럼프·결단·전생·꿈·징조·풍수·택일 코드는 app-tabs.js 로 분리 (ensureExtras) */

/* ============================================================
   FateLens v2.8 — 새 결과 화면 하단 「성경 · 사서삼경 지혜 한 줄」
   · 무료: 오늘 적용 한 줄(핵심 1줄) 맛보기
   · 유료(단건)·구독·오너: 성경 구절 + 사서삼경 원문·출처·쉬운 해설 + 오늘 적용 1줄
   · 구절·출처는 기존 리포트의 검증된 WISDOM(data2.js) 그대로 사용
   ============================================================ */

const V28_WISDOM_APPLY = {
  general: { ko: '오늘 내 손에 들어온 것 하나에만 온전히 집중해 보세요.', en: 'Give your full attention to the one thing already in your hands today.' },
  hwatu_pair: { ko: '오늘 두 장이 가리킨 화두 하나만 붙잡고, 나머지는 내일로 넘기세요.', en: 'Hold the single theme the two cards point to today and let the rest wait for tomorrow.' },
  hwatu_four: { ko: '네 자리 중 가장 반짝인 곳에 시간을 먼저 쓰고, 나머지는 한 박자 늦춰 답하세요.', en: 'Spend your time first on the brightest of the four seats and answer the rest a beat later.' },
  trump_one: { ko: '오늘 뽑힌 카드가 가리킨 한 곳만 챙기면 충분합니다.', en: 'Tending only the one area today’s card points to is enough.' },
  trump_four: { ko: '가장 무거운 카드의 자리부터 오늘 한 가지 행동으로 옮겨 보세요.', en: 'Turn the seat of the heaviest card into one concrete action today.' },
  iching: { ko: '결단이 나왔으면 오늘 안에 그 첫 수 하나만 실제로 해 두세요.', en: 'Now that the decision is out, take just the first move today.' },
  pastlife: { ko: '타고난 기질 가운데 지금 바로 쓸 수 있는 강점 하나만 골라 써 보세요.', en: 'Pick one gift from your temperament that you can put to use right now.' },
  dream: { ko: '꿈이 남긴 느낌을 한 줄로 적어 두고, 오늘의 한 가지 행동으로 옮겨 보세요.', en: 'Write the dream’s aftertaste in one line and turn it into one action today.' },
  omen: { ko: '오늘의 색 하나·숫자 하나를 작은 습관에 얹어 보세요.', en: 'Wear today’s colour or number as one small habit.' },
  fengshui_home: { ko: '집 한 곳(현관·침대·책상 중 하나)만 오늘 바로 손봐 보세요.', en: 'Fix just one spot at home today — the entrance, the bed or the desk.' },
  fengshui_date: { ko: '좋은 날은 일정표에 먼저 표시하고, 서류·실사는 그 전에 끝내 두세요.', en: 'Mark the good day on your calendar first, and finish the paperwork and checks before it.' }
};

function v28WisdomItem(label, refObj, quoteObj, noteObj) {
  return '<div class="wis-item">' +
    '<div class="wis-head"><strong>' + escapeHtml(label) + '</strong><span>' + escapeHtml(v28O(refObj)) + '</span></div>' +
    '<p class="wis-quote">“' + escapeHtml(v28O(quoteObj)) + '”</p>' +
    '<p class="wis-note">' + escapeHtml(v28O(noteObj)) + '</p>' +
    '</div>';
}

/* scope: 결제 권한 단위(예: hwatu) · ctx: 적용 문구 키 · topic: WISDOM 주제(general|wealth|love|work) */
function v28WisdomBlock(scope, ctx, topic) {
  const w = (typeof WISDOM !== 'undefined' && (WISDOM[topic] || WISDOM.general)) || null;
  if (!w) return '';
  const apply = V28_WISDOM_APPLY[ctx] || V28_WISDOM_APPLY.general;
  const open = isUnlocked(scope);
  const teaser = '<div class="wis-teaser">' +
    '<span class="wis-tag">📖 ' + escapeHtml(v28T('지혜 한 줄', 'One line of wisdom')) + '</span>' +
    '<p class="wis-one">' + escapeHtml(v28O(apply)) + '</p>' +
    '<p class="wis-src">' + escapeHtml(v28T('성경 ', 'Bible · ') + v28O(w.bibleRef) + ' · ' + v28T('사서삼경 ', 'Classics · ') + v28O(w.classicRef)) + '</p>' +
    '</div>';
  if (!open) {
    return '<div class="wis-block" data-wis="' + ctx + '">' + teaser +
      '<div class="fs-locknote"><span aria-hidden="true">🔒</span> ' + escapeHtml(v28T('성경 구절 전문과 사서삼경 원문·쉬운 해설은 상세 풀이에서 열립니다.', 'The full Bible verse and the classic’s original text with plain notes open in the detailed reading.')) + '</div>' +
      '</div>';
  }
  const items = [];
  items.push(v28WisdomItem(v28T('성경', 'Bible'), w.bibleRef, w.bible, w.bibleNote));
  items.push(v28WisdomItem(v28T('사서삼경', 'Classics'), w.classicRef, w.classic, w.classicNote));
  if (w.sishu && w.sishu.length) {
    const s = w.sishu[v28TodaySeed() % w.sishu.length];
    items.push(v28WisdomItem(v28O(s.book), s.ref, s.quote, s.note));
  }
  if (w.extra) items.push(v28WisdomItem(v28O(w.extra.book), w.extra.ref, w.extra.quote, w.extra.note));
  return '<div class="wis-block open" data-wis="' + ctx + '">' + teaser +
    '<div class="wis-full">' + items.join('') +
      '<p class="wis-apply"><b>' + escapeHtml(v28T('오늘 적용', 'Apply today')) + '</b> ' + escapeHtml(v28O(apply)) + '</p>' +
    '</div></div>';
}

/* ============================================================
   v2.9.1 — 「즐부 실전 강의 사전 모집」 카드: 페이지 맨 아래(푸터 격 about 블록 바로 위) 1곳에만.
   · 결과(화투·트럼프·주역·전생·꿈·징조·풍수·사주 리포트) 하단 반복 삽입은 전부 제거함
   · zlbu.kr · trend.zlbu.kr 과 같은 문구/링크로 통일
   · 넣는 수치는 실제 경력 두 개뿐: 셀프등기 290건 · 경매·공매·명도 110건
     (학력·저서·영업비밀·일정·가격 등 다른 수치는 넣지 않는다)
   ============================================================ */
function v28LectureHook() {
  var openchat = 'https://open.kakao.com/o/gtTRdx3i';
  var page = 'https://zlbu.kr/lectures.html';
  return '<div class="lec-hook" data-lecture-hook="1">' +
    '<div class="lec-hook-head">' +
      '<span class="lec-hook-tag">' + escapeHtml(v28T('즐부 실전 강의 · 사전 모집', 'Zlbu live classes · early sign-up')) + '</span>' +
      '<span class="lec-hook-sub">' + escapeHtml(v28T('셀프등기 290건 · 경매·공매·명도 110건', '290 self-registrations · 110 auction · public-sale · eviction cases')) + '</span>' +
    '</div>' +
    '<p class="lec-hook-line">' + escapeHtml(v28T('낙찰반 · 등기분석반 · 재개발반 — 오픈채팅에서 사전 신청 안내를 받아 보세요.', 'Auction, deed-analysis and redevelopment classes — get the early sign-up notice in the open chat.')) + '</p>' +
    '<div class="lec-hook-actions">' +
      '<a class="lec-hook-btn lec-hook-btn-main" href="' + openchat + '" target="_blank" rel="noopener">' + escapeHtml(v28T('오픈채팅으로 사전 신청 →', 'Sign up in the open chat →')) + '</a>' +
      '<a class="lec-hook-btn" href="' + page + '" target="_blank" rel="noopener">' + escapeHtml(v28T('강의 안내 보기', 'Class info')) + '</a>' +
    '</div></div>';
}

/* 페이지 맨 아래 단일 자리(#page-lecture-hook)에만 렌더 — 초기화·언어 전환 때마다 다시 그린다. */
function v28RenderPageLectureHook() {
  var host = document.getElementById('page-lecture-hook');
  if (!host) return;
  host.innerHTML = v28LectureHook();
}


/* ============================================================
   FateLens v2.9 — 방문자 배지(공개: 오늘 N · 누적 M) + 오너 전용 상세 통계 (즐부허브 통일)
   - 일반 방문자: 우측 상단의 작은 「오늘 N · 누적 M」 배지 1곳에 숫자만 보인다(GET ?mode=summary — 숫자 두 개만).
       배지를 누르면 "관리자 전용 상세 통계입니다" 안내 토스트만 — 상세 데이터는 받지 않는다(401).
   - 오너 모드: 우측 상단 「오너 모드」 표시 옆의 같은 배지 클릭 → 상세 통계 모달(최근 7일 일별·6개 모드별·결제/공유/설치 클릭).
       (v2.9.1부터 별도 「방문자 통계」 버튼은 삭제 — 그 자리에 이 배지 하나만 둔다.)
   - 오너 모드(?owner=… 로 해제 / localStorage.fatelens_owner_unlocked === '1'):
       · 오너 코드는 한 번만 서버(/api/fate-status?mode=owner)로 보내 90일 서명 토큰으로 바꿔 둔다
         (localStorage.fatelens_owner_token — 평문 코드는 저장하지 않는다)
       · 배지 → GET /api/fate-status?mode=stats (Authorization: Bearer <토큰>)
   - 집계(개인정보 0건): 페이지 진입 세션당 1회 visit · 세션에서 처음 연 모드 1회 mode ·
       결제·공유·설치 클릭 payClick/shareClick/installClick. 오너 모드에서는 집계를 보내지 않는다.
   ============================================================ */

var FATE_OWNER_TOKEN_KEY = 'fatelens_owner_token';
var FATE_TRACK_VISIT_KEY = 'fatelens_track_visit';
var FATE_TRACK_MODES_KEY = 'fatelens_track_modes';
var fateVisitTrackingReady = false;
var fateStatsLoading = false;

function fateStatsApiUrl(query) {
  return FATE_API_BASE + '/api/fate-status' + (query || '');
}

/* ---------- 오너 통계 토큰 (90일 서명 토큰 — 코드 평문 아님) ---------- */
function readFateOwnerToken() {
  try {
    var raw = localStorage.getItem(FATE_OWNER_TOKEN_KEY);
    if (!raw) return '';
    var o = JSON.parse(raw);
    if (!o || !o.token) return '';
    var exp = Date.parse(String(o.exp || ''));
    if (!Number.isFinite(exp) || exp <= Date.now()) return '';
    return String(o.token);
  } catch (_) { return ''; }
}
function saveFateOwnerToken(d) {
  try { localStorage.setItem(FATE_OWNER_TOKEN_KEY, JSON.stringify({ token: String(d.token), exp: String(d.exp || '') })); } catch (_) {}
}
function clearFateOwnerToken() {
  try { localStorage.removeItem(FATE_OWNER_TOKEN_KEY); } catch (_) {}
}

/* 오너 코드(정규화된 FL-…) → 서버 확인 → 90일 토큰 저장. 실패해도 조용히 false. */
async function fateStatsOwnerLogin(code) {
  if (!code) return false;
  try {
    var res = await fetch(fateStatsApiUrl('?mode=owner'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ code: String(code) }),
      cache: 'no-store',
      credentials: 'omit'
    });
    var d = null;
    try { d = await res.json(); } catch (_) {}
    if (res.ok && d && d.ok === true && d.token) { saveFateOwnerToken(d); return true; }
  } catch (_) {}
  return false;
}

/* ---------- 집계 전송 (실패해도 콘솔 오류 없이 조용히 무시) ---------- */
var FATE_TRACK_MODE_LIST = ['saju', 'compat', 'tarot', 'iching', 'dream', 'fengshui'];

/* 테스트·자동화·미리보기 환경에서는 집계를 보내지 않는다(서버에서도 한 번 더 거름) */
function fateTrackTestEnv() {
  try {
    if (navigator.webdriver === true) return true;
    var h = String(location.hostname || '').toLowerCase();
    if (h === 'localhost' || h === '127.0.0.1' || h === '0.0.0.0' || h === '[::1]' || h === '::1' || /\.vercel\.app$/i.test(h)) return true;
    if (new URLSearchParams(location.search).get('notrack') === '1') return true;
    if (sessionStorage.getItem('fatelens_notrack') === '1') return true;
  } catch (_) {}
  return false;
}
/* 오너(대표) 방문인지 — 오너 모드·오너 토큰·오너 링크(?owner=…)·대표 계정 로그인 */
function fateTrackOwner() {
  if (ownerUnlocked) return true;
  if (readFateOwnerToken()) return true;
  try {
    if (localStorage.getItem('fatelens_owner_unlocked') === '1') return true;
    if (sessionStorage.getItem('fatelens_owner_seen') === '1') return true;
    if (new URLSearchParams(location.search).has('owner')) return true;
  } catch (_) {}
  if (fateHubSession && fateHubSession.isOwner) return true;
  return false;
}
function fateTrack(event, mode) {
  try {
    if (fateTrackOwner() || fateTrackTestEnv()) return;  // 오너·테스트 방문은 숫자에서 뺀다(허브와 같은 규칙)
    var payload = { event: String(event || '') };
    if (payload.event === 'visit' || payload.event === 'mode') {
      var m = mode || (typeof currentMode === 'string' ? currentMode : '');
      if (FATE_TRACK_MODE_LIST.indexOf(m) >= 0) payload.mode = m;
    }
    var headers = { 'Content-Type': 'application/json' };
    if (fateHubSession && fateHubSession.token) headers['Authorization'] = 'Bearer ' + fateHubSession.token; // 서버가 대표 계정 세션을 확인할 수 있게
    fetch(fateStatsApiUrl('?mode=track'), {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(payload),
      keepalive: true,
      cache: 'no-store',
      credentials: 'omit'
    }).catch(function () {});
  } catch (_) {}
}

function fateTrackedModes() {
  try {
    var raw = sessionStorage.getItem(FATE_TRACK_MODES_KEY);
    var arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (_) { return []; }
}
function markFateModeTracked(mode) {
  try {
    var arr = fateTrackedModes();
    if (arr.indexOf(mode) < 0) arr.push(mode);
    sessionStorage.setItem(FATE_TRACK_MODES_KEY, JSON.stringify(arr));
  } catch (_) {}
}

/* 페이지 진입 — 세션당 1회 visit. 첫 화면 모드도 함께 센다. ?owner= 로 들어온 오너는 제외. */
function initFateVisitTracking(initialMode, hadOwnerParam) {
  fateVisitTrackingReady = true;
  var m = FATE_TRACK_MODE_LIST.indexOf(initialMode) >= 0 ? initialMode : 'saju';
  markFateModeTracked(m);
  if (hadOwnerParam || ownerUnlocked || fateTrackOwner() || fateTrackTestEnv()) return;
  var seen = false;
  try { seen = sessionStorage.getItem(FATE_TRACK_VISIT_KEY) === '1'; } catch (_) {}
  if (seen) return;
  try { sessionStorage.setItem(FATE_TRACK_VISIT_KEY, '1'); } catch (_) {}
  fateTrack('visit', m);
  /* 방문 집계가 반영된 뒤 공개 배지 숫자를 한 번 더 읽는다 */
  setTimeout(function () { if (typeof loadFateVisitSummary === 'function') loadFateVisitSummary(); }, 1500);
}

/* 모드 탭 전환 — 세션에서 처음 들어간 모드만 1회 센다(setMode 에서 호출). */
function fateTrackModeEnter(mode) {
  if (!fateVisitTrackingReady) return;
  if (ownerUnlocked) return;
  if (FATE_TRACK_MODE_LIST.indexOf(mode) < 0) return;
  if (fateTrackedModes().indexOf(mode) >= 0) return;
  markFateModeTracked(mode);
  fateTrack('mode', mode);
}

/* ---------- v2.9 — 공개 방문자 배지 (오늘 N · 누적 M) — 즐부허브와 통일 ----------
   GET /api/fate-status?mode=summary → { ok, todayVisits, totalVisits } 숫자 두 개만(인증 없음, 개인정보 0).
   상세 통계(최근 7일·모드별·결제/공유/설치 클릭)는 오너 토큰이 있어야만 받는다(mode=stats → 비오너 401). */
var fateVisitSummaryTimer = null;
var fateVisitSummaryBusy = false;

async function loadFateVisitSummary() {
  if (fateVisitSummaryBusy) return;
  fateVisitSummaryBusy = true;
  try {
    var res = await fetch(fateStatsApiUrl('?mode=summary'), {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
      cache: 'no-store',
      credentials: 'omit'
    });
    if (!res.ok) return;
    var d = null;
    try { d = await res.json(); } catch (_) {}
    if (d && d.ok === true) {
      var t = document.getElementById('visitToday');
      var a = document.getElementById('visitTotal');
      if (t && d.todayVisits != null) t.textContent = fmtStat(d.todayVisits);
      if (a && d.totalVisits != null) a.textContent = fmtStat(d.totalVisits);
    }
  } catch (_) {
  } finally {
    fateVisitSummaryBusy = false;
  }
}

function onFateVisitBadgeClick() {
  if (ownerUnlocked) { openOwnerStatsModal(); return; }
  if (typeof toast === 'function' && typeof Sget === 'function') toast(Sget('visit.adminOnly'));
}

/* ---------- 오너 상단 표시(「오너 모드」 배지) — 방문자 배지 클릭은 onFateVisitBadgeClick ---------- */
function syncOwnerTopBar() {
  var wrap = document.getElementById('owner-top');
  if (!wrap) return;
  var on = !!ownerUnlocked;
  wrap.hidden = !on;
  if (!on) closeOwnerStatsModal();
}

function fmtStat(n) {
  var v = Number(n);
  if (!Number.isFinite(v)) return '0';
  try { return v.toLocaleString('ko-KR'); } catch (_) { return String(v); }
}

function openOwnerStatsModal() {
  if (!ownerUnlocked) return;                        // 오너 모드가 아니면 절대 열지 않는다
  var m = document.getElementById('owner-stats-modal');
  if (!m) return;
  m.hidden = false;
  var body = document.getElementById('owner-stats-body');
  if (body) body.innerHTML = '<div class="osm-loading">' + escapeHtml(T('불러오는 중…', 'Loading…')) + '</div>';
  loadOwnerStats();
  var c = document.getElementById('owner-stats-close');
  if (c) { try { c.focus(); } catch (_) {} }
}
function closeOwnerStatsModal() {
  var m = document.getElementById('owner-stats-modal');
  if (m) m.hidden = true;
}

function ownerStatsAuthMessage() {
  var body = document.getElementById('owner-stats-body');
  if (body) {
    body.innerHTML = '<div class="osm-empty">' +
      escapeHtml(T('오너 인증이 필요합니다. 오너 링크(?owner=…)로 다시 한 번 열어 주세요.',
        'Owner sign-in required. Open the owner link (?owner=…) once more.')) + '</div>';
  }
  var stamp = document.getElementById('owner-stats-stamp');
  if (stamp) stamp.textContent = '';
}

async function loadOwnerStats() {
  if (fateStatsLoading) return;
  var body = document.getElementById('owner-stats-body');
  if (!body) return;
  var token = readFateOwnerToken();
  if (!token) { ownerStatsAuthMessage(); return; }
  fateStatsLoading = true;
  body.innerHTML = '<div class="osm-loading">' + escapeHtml(T('불러오는 중…', 'Loading…')) + '</div>';
  try {
    var res = await fetch(fateStatsApiUrl('?mode=stats'), {
      method: 'GET',
      headers: { 'Accept': 'application/json', 'Authorization': 'Bearer ' + token },
      cache: 'no-store',
      credentials: 'omit'
    });
    var d = null;
    try { d = await res.json(); } catch (_) {}
    if (res.status === 401 || res.status === 403) { clearFateOwnerToken(); ownerStatsAuthMessage(); return; }
    if (!res.ok || !d || d.ok !== true) throw new Error('HTTP ' + res.status);
    renderOwnerStats(d);
  } catch (err) {
    body.innerHTML = '<div class="osm-empty">' +
      escapeHtml(T('통계를 불러오지 못했습니다. 잠시 뒤 새로고침 해 주세요.',
        'Could not load the stats. Please try Refresh again in a moment.')) + '</div>';
    var st = document.getElementById('owner-stats-stamp');
    if (st) st.textContent = '';
  } finally {
    fateStatsLoading = false;
  }
}

function renderOwnerStats(d) {
  var body = document.getElementById('owner-stats-body');
  if (!body) return;
  var daily = Array.isArray(d.daily) ? d.daily : [];
  var max = 1;
  daily.forEach(function (x) { var v = Number(x && x.visits) || 0; if (v > max) max = v; });
  var daysHtml = daily.map(function (x) {
    var v = Number(x.visits) || 0;
    var h = v > 0 ? Math.max(8, Math.round((v / max) * 100)) : 0;
    var label = String((x && x.date) || '').slice(5).replace('-', '.');
    return '<div class="osm-day" data-date="' + escapeHtml((x && x.date) || '') + '">' +
      '<span class="osm-bar" aria-hidden="true"><i style="height:' + h + '%"></i></span>' +
      '<b>' + escapeHtml(fmtStat(v)) + '</b>' +
      '<span>' + escapeHtml(label) + '</span></div>';
  }).join('');
  var modes = d.modes || {};
  var clicks = d.clicks || {};
  body.innerHTML =
    '<div class="osm-top">' +
      '<div class="osm-big"><span>' + escapeHtml(T('오늘 방문', 'Today')) + '</span><b id="osm-today">' + escapeHtml(fmtStat(d.todayVisits)) + '</b></div>' +
      '<div class="osm-big"><span>' + escapeHtml(T('누적 방문', 'Total')) + '</span><b id="osm-total">' + escapeHtml(fmtStat(d.totalVisits)) + '</b></div>' +
    '</div>' +
    '<h4 class="osm-h">' + escapeHtml(T('최근 7일 일별 방문', 'Last 7 days')) + '</h4>' +
    '<div class="osm-days" id="osm-days">' + daysHtml + '</div>' +
    '<h4 class="osm-h">' + escapeHtml(T('모드별 진입', 'Entries by mode')) + '</h4>' +
    '<div class="osm-grid3" id="osm-modes">' +
      '<div class="osm-cell"><span>' + escapeHtml(T('사주', 'Saju')) + '</span><b data-mode="saju">' + escapeHtml(fmtStat(modes.saju)) + '</b></div>' +
      '<div class="osm-cell"><span>' + escapeHtml(T('궁합', 'Compatibility')) + '</span><b data-mode="compat">' + escapeHtml(fmtStat(modes.compat)) + '</b></div>' +
      '<div class="osm-cell"><span>' + escapeHtml(T('타로·화투·트럼프', 'Tarot · Hwatu · Trump')) + '</span><b data-mode="tarot">' + escapeHtml(fmtStat(modes.tarot)) + '</b></div>' +
      '<div class="osm-cell"><span>' + escapeHtml(T('결단·전생', 'Decision · Past life')) + '</span><b data-mode="iching">' + escapeHtml(fmtStat(modes.iching)) + '</b></div>' +
      '<div class="osm-cell"><span>' + escapeHtml(T('꿈·징조', 'Dreams · Omens')) + '</span><b data-mode="dream">' + escapeHtml(fmtStat(modes.dream)) + '</b></div>' +
      '<div class="osm-cell"><span>' + escapeHtml(T('풍수·택일', 'Feng shui · Dates')) + '</span><b data-mode="fengshui">' + escapeHtml(fmtStat(modes.fengshui)) + '</b></div>' +
    '</div>' +
    '<h4 class="osm-h">' + escapeHtml(T('전환 클릭', 'Conversion clicks')) + '</h4>' +
    '<div class="osm-grid3" id="osm-clicks">' +
      '<div class="osm-cell"><span>' + escapeHtml(T('결제 클릭', 'Pay clicks')) + '</span><b data-click="payClick">' + escapeHtml(fmtStat(clicks.payClick)) + '</b></div>' +
      '<div class="osm-cell"><span>' + escapeHtml(T('공유 클릭', 'Share clicks')) + '</span><b data-click="shareClick">' + escapeHtml(fmtStat(clicks.shareClick)) + '</b></div>' +
      '<div class="osm-cell"><span>' + escapeHtml(T('설치 클릭', 'Install clicks')) + '</span><b data-click="installClick">' + escapeHtml(fmtStat(clicks.installClick)) + '</b></div>' +
    '</div>';
  var stamp = document.getElementById('owner-stats-stamp');
  if (stamp) {
    var now = new Date();
    var hh = String(now.getHours()).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    stamp.textContent = T('업데이트 ', 'Updated ') + hh + ':' + mm + ' KST';
  }
}

function initOwnerStatsUi() {
  var vstat = document.getElementById('visitStat');
  if (vstat) vstat.addEventListener('click', onFateVisitBadgeClick);
  loadFateVisitSummary();
  if (!fateVisitSummaryTimer) {
    fateVisitSummaryTimer = setInterval(function () {
      if (!document.hidden) loadFateVisitSummary();
    }, 45000);
  }
  ['owner-stats-close', 'owner-stats-close2', 'owner-stats-backdrop'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', closeOwnerStatsModal);
  });
  var rf = document.getElementById('owner-stats-refresh');
  if (rf) rf.addEventListener('click', function () { if (!fateStatsLoading) loadOwnerStats(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var m = document.getElementById('owner-stats-modal');
      if (m && !m.hidden) closeOwnerStatsModal();
    }
  });
  /* 결과지 PNG 저장 링크도 공유 클릭으로 센다(리포트는 다시 그려지므로 위임으로 붙인다) */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#btn-share-img, #ov-share-link') : null;
    if (t) fateTrack('shareClick');
  });
  syncOwnerTopBar();
}


/* ============================================================
   FateLens v2.7 — 로그인(카카오·네이버·구글 직접 로그인) + 즐부허브(zlbu.kr) 자동 로그인 연동
   - 비로그인 방문자: 상단 `로그인` 버튼 → 간편 로그인 시트(카카오·네이버·구글).
     · 각 버튼은 기존 repo-api OAuth 시작 주소(?origin=fate)로 이동하고, 콜백은
       개발자 콘솔에 이미 등록된 기존 주소(zlbu-auction-api.vercel.app 의 /api/auth (제공자)/callback)를 그대로 쓴다.
     · 서버가 state 서명으로 FateLens 복귀를 확인한 뒤 60초·1회용 auth_code 를 발급해
       https://fate.zlbu.kr/?auth_code=<코드> 로 돌려보낸다.
   - zlbu.kr 에 로그인한 사람이 「운세」를 누르면 즐부허브가 같은 핸드오프 코드를 발급해 보내 준다.
     · 받은 코드는 URL 에서 즉시 지우고(history.replaceState), 서버에서만 확인한다.
       POST {FATE_API_BASE}/api/auth/fate-exchange { code }
     · 성공하면 FateLens 전용 서명 세션(30일)을 localStorage 에 두고
       상단에 '즐부허브 연동 · {닉네임}' 배지 + 로그아웃 버튼을 보인다.
   - 비로그인 방문자: 연동 배지는 숨김 · 교환·확인 요청 0.
   - 저장하는 개인정보: 닉네임(표시용)과 세션 토큰뿐 — 생년월일·사진 등은 수집·저장하지 않는다.
   ============================================================ */

var FATE_HUB_SESSION_KEY = 'fatelens_hub_session_v1';
var fateHubSession = null;
var fateHubBusy = false;

function fateHubUrl(path) {
  return FATE_API_BASE + '/api/auth/' + path;
}

function readFateHubSession() {
  try {
    var raw = localStorage.getItem(FATE_HUB_SESSION_KEY);
    if (!raw) return null;
    var o = JSON.parse(raw);
    if (!o || !o.token) return null;
    var exp = Date.parse(String(o.exp || ''));
    if (Number.isFinite(exp) && exp <= Date.now()) { clearFateHubSession(); return null; }
    return { token: String(o.token), name: String(o.name || ''), exp: String(o.exp || ''), isOwner: o.isOwner === true };
  } catch (_) { return null; }
}

function saveFateHubSession(d) {
  if (!d || !d.token) return null;
  var s = { token: String(d.token), name: String((d.user && d.user.name) || ''), exp: String(d.exp || ''), isOwner: !!(d.user && d.user.isOwner === true) };
  try { localStorage.setItem(FATE_HUB_SESSION_KEY, JSON.stringify(s)); } catch (_) {}
  return s;
}

function clearFateHubSession() {
  try { localStorage.removeItem(FATE_HUB_SESSION_KEY); } catch (_) {}
}

/* 상단 띠 — 연동된 사람만 보인다. 비로그인 방문자는 hidden 그대로(0px), 대신 `로그인` 버튼을 보인다. */
function syncFateHubBar() {
  var bar = document.getElementById('hub-bar');
  var on = !!(fateHubSession && fateHubSession.token);
  if (bar) bar.hidden = !on;
  var nm = document.getElementById('hub-name');
  var sep = document.getElementById('hub-sep');
  var name = on ? String(fateHubSession.name || '') : '';
  if (nm) nm.textContent = name;
  if (sep) sep.hidden = !name;
  var lb = document.getElementById('btn-login');
  if (lb) lb.hidden = on;
}

/* ---------- 간편 로그인 시트 (카카오·네이버·구글) ---------- */
function fateLoginSheetOpen() {
  var m = document.getElementById('login-sheet');
  if (!m || !m.hidden) return;
  m.hidden = false;
  var x = document.getElementById('login-sheet-close');
  if (x && x.focus) { try { x.focus(); } catch (_) {} }
}

function fateLoginSheetClose() {
  var m = document.getElementById('login-sheet');
  if (m) m.hidden = true;
}

/* ?login=error&reason=… — 로그인 실패로 돌아오면 URL 에서 지우고 이유에 맞는 안내를 띄운다. */
function fateLoginTakeError() {
  try {
    var usp = new URLSearchParams(location.search);
    if (!usp.has('login')) return '';
    var reason = String(usp.get('reason') || 'error');
    usp.delete('login');
    usp.delete('reason');
    var qs = usp.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    return reason || 'error';
  } catch (_) { return ''; }
}

function fateLoginErrorToast(reason) {
  /* initApp 이 저장된 언어(lang)와 정적 번역을 채운 뒤에 띄운다 */
  setTimeout(function () {
    if (typeof toast !== 'function' || typeof Sget !== 'function') return;
    if (reason === 'naver_off') { toast(Sget('login.errNaver')); return; }
    if (/_off$/.test(reason)) { toast(Sget('login.errOff')); return; }
    toast(Sget('login.error'));
  }, 80);
}

function initFateLoginSheet() {
  var btn = document.getElementById('btn-login');
  if (btn) btn.addEventListener('click', fateLoginSheetOpen);
  ['login-sheet-close', 'login-sheet-backdrop'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', fateLoginSheetClose);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var m = document.getElementById('login-sheet');
      if (m && !m.hidden) fateLoginSheetClose();
    }
  });
  /* 카카오·구글 링크 — 기존 repo-api OAuth 시작 주소(?origin=fate)로 이동 */
  ['kakao', 'google'].forEach(function (p) {
    var a = document.getElementById('login-' + p);
    if (!a) return;
    a.setAttribute('href', fateHubUrl(p) + '?origin=fate');
    a.addEventListener('click', function () {
      a.setAttribute('aria-busy', 'true');
      if (typeof toast === 'function' && typeof Sget === 'function') toast(Sget('login.moving'));
    });
  });
  /* 네이버 — 앱 검수 중: /api/auth/naver 로 이동하지 않고 안내 토스트만 띄운다 */
  var nv = document.getElementById('login-naver');
  if (nv) {
    nv.removeAttribute('href');
    nv.setAttribute('aria-disabled', 'true');
    var nvSoon = function () {
      if (typeof toast === 'function' && typeof Sget === 'function') toast(Sget('login.naverSoon'));
    };
    nv.addEventListener('click', function (e) { e.preventDefault(); nvSoon(); });
    nv.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nvSoon(); }
    });
  }
}

/* URL 에서 auth_code 만 즉시 떼어 낸다(다른 파라미터 lang·mode·owner 는 그대로 둔다). */
function fateHubTakeAuthCode() {
  var code = '';
  try {
    var usp = new URLSearchParams(location.search);
    if (!usp.has('auth_code')) return '';
    code = String(usp.get('auth_code') || '');
    usp.delete('auth_code');
    var qs = usp.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  } catch (_) { return code; }
  return code;
}

/* 코드 교환 — 서버가 서명·만료·Origin·1회용을 확인한 뒤 FateLens 세션 토큰을 준다. */
async function fateHubExchange(code) {
  if (!code || fateHubBusy) return false;
  fateHubBusy = true;
  try {
    var res = await fetch(fateHubUrl('fate-exchange'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ code: String(code) }),
      cache: 'no-store',
      credentials: 'omit'
    });
    var d = null;
    try { d = await res.json(); } catch (_) {}
    if (res.ok && d && d.ok === true && d.token) {
      fateHubSession = saveFateHubSession(d);
      syncFateHubBar();
      if (typeof initPhotoConsentUi === 'function') initPhotoConsentUi();
      return true;
    }
  } catch (_) {}
  finally { fateHubBusy = false; }
  return false;
}

/* 저장된 세션 확인 — 만료·무효면 지우고 배지를 숨긴다. 네트워크 오류면 저장된 상태 유지. */
async function fateHubVerify() {
  var s = fateHubSession;
  if (!s || !s.token) return;
  try {
    var res = await fetch(fateHubUrl('fate-me'), {
      method: 'GET',
      headers: { 'Accept': 'application/json', 'Authorization': 'Bearer ' + s.token },
      cache: 'no-store',
      credentials: 'omit'
    });
    if (res.status === 401 || res.status === 403) {
      clearFateHubSession();
      fateHubSession = null;
      syncFateHubBar();
      if (typeof syncPhotoConsentUi === 'function') syncPhotoConsentUi();
      return;
    }
    var d = null;
    try { d = await res.json(); } catch (_) {}
    if (res.ok && d && d.ok === true && d.user) {
      var name = String(d.user.name || '');
      var isOwn = d.user.isOwner === true;
      if (name !== s.name || s.isOwner !== isOwn) {
        s.name = name;
        s.isOwner = isOwn;
        try { localStorage.setItem(FATE_HUB_SESSION_KEY, JSON.stringify(s)); } catch (_) {}
        syncFateHubBar();
      }
    }
  } catch (_) {}
}

function fateHubLogout() {
  clearFateHubSession();
  fateHubSession = null;
  syncFateHubBar();
  if (typeof clearAccountPhotosOnLogout === 'function') clearAccountPhotosOnLogout();
  if (typeof syncPhotoConsentUi === 'function') syncPhotoConsentUi();
  if (typeof toast === 'function' && typeof Sget === 'function') toast(Sget('hub.logoutToast'));
}

function initFateHubLink() {
  var btn = document.getElementById('btn-hub-logout');
  if (btn) btn.addEventListener('click', fateHubLogout);
  initFateLoginSheet();
  fateHubSession = readFateHubSession();
  syncFateHubBar();
  var errReason = fateLoginTakeError();
  if (errReason) fateLoginErrorToast(errReason);
  var code = fateHubTakeAuthCode();
  if (code) {
    fateHubExchange(code).then(function (ok) {
      if (ok && typeof toast === 'function' && typeof Sget === 'function') toast(Sget('hub.linkedToast'));
    });
    return;
  }
  if (fateHubSession) fateHubVerify();
}


/* ============================================================
   FateLens v2.0 — deck, report render, Grand Synthesis, PNG card,
   paywall / save panel, events, init
   ============================================================ */

const PRICING = {
  ko: { single: '1,900원', monthly: '1,900원', yearly: '14,900원' },
  en: { single: '₩1,900 (≈ $1.99)', monthly: '₩1,900 (≈ $1.99)', yearly: '₩14,900 (≈ $14.99)' }
};

function timeLabelOf(timeVal) {
  if (timeVal === 'unknown') return T('시간 미상', 'hour unknown');
  const sel = $('in-time');
  const opt = Array.from(sel.options).find(o => o.value === timeVal);
  const txt = opt ? opt.textContent : '';
  return lang === 'ko' ? txt.split(' ')[0] : txt.split(' (')[0];
}
function topicLabel(key) { return S['topic.' + key] ? L(S['topic.' + key]) : key; }
function dateLabelOf(y, m, d) {
  try {
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-US', { year: 'numeric', month: lang === 'ko' ? 'long' : 'short', day: 'numeric', weekday: 'short' });
  } catch (_) { return `${y}-${m}-${d}`; }
}

/* ---------- Deck ---------- */
function shuffleDeck() {
  deckOrder = TAROT.map(c => ({ card: c, rev: Math.random() < 0.30 }));
  for (let i = deckOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deckOrder[i], deckOrder[j]] = [deckOrder[j], deckOrder[i]];
  }
  picked = [];
  renderDeck();
  renderSlots();
}
function renderSlots() {
  if (!window.__fateExtrasReady) { ensureExtras().then(function () { if (window.__fateExtrasReady) renderSlots(); }); return; }
  const roles = [Sget('s2.slot0'), Sget('s2.slot1'), Sget('s2.slot2')];
  for (let i = 0; i < 3; i++) {
    const el = $('slot-' + i), p = picked[i];
    if (!p) {
      el.classList.remove('filled');
      el.innerHTML = `<span class="slot-label">${escapeHtml(roles[i])}</span><span class="slot-orient">${escapeHtml(L(S['s2.pick']))}</span>`;
    } else {
      el.classList.add('filled');
      el.innerHTML = `<span class="slot-label">${escapeHtml(roles[i])}</span><div class="slot-tc">${tarotFrontSvg(p.card, p.rev)}</div><span class="slot-card-name">${escapeHtml(cardName(p.card))}</span><span class="slot-orient">${p.rev ? escapeHtml(L(S['s2.rev'])) : escapeHtml(L(S['s2.up']))}</span>`;
    }
  }
  $('deck-status').textContent = Sget('s2.deck', { n: picked.length });
  $('btn-to-report').disabled = picked.length !== 3;
}
function renderDeck() {
  if (!window.__fateExtrasReady) { ensureExtras().then(function () { if (window.__fateExtrasReady) renderDeck(); }); return; }
  const wrap = $('tarot-deck');
  wrap.innerHTML = '';
  deckOrder.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tarot-card';
    btn.dataset.idx = String(idx);
    btn.setAttribute('aria-label', `${idx + 1} / ${deckOrder.length}`);
    const isPicked = picked.some(p => p.card.id === item.card.id);
    if (isPicked) btn.classList.add('flipped', 'glow', 'picked');
    btn.innerHTML = `<div class="tc"><div class="tc-inner">
      <div class="tc-face tc-back">${tarotBackSvg()}</div>
      <div class="tc-face tc-front">${tarotFrontSvg(item.card, item.rev)}</div>
    </div></div><span class="tarot-num">${idx + 1}</span>`;
    btn.addEventListener('click', () => {
      if (picked.length >= 3 || btn.classList.contains('picked')) return;
      btn.classList.add('flipped', 'glow', 'picked');
      picked.push(item);
      renderSlots();
    });
    wrap.appendChild(btn);
  });
}

/* ---------- Report data ---------- */
function computeReportData() {
  const rawName = ($('in-name').value || '').trim();
  const name = rawName || T('당신', 'You');
  const dateStr = getDateStr();
  const timeVal = $('in-time').value;
  const contextText = ($('in-context').value || '').trim();
  const mStr = mbti.join('');
  const mInfo = MBTI_DATA[mStr];
  const saju = calcSaju(dateStr, timeVal, gender);
  const zodiac = getZodiac(saju.m, saju.d);
  const dm = DAY_MASTER_INFO[saju.dayStem];
  const dmEl = STEM_EL[saju.dayStem];

  const curSw = saju.sewoon[0], nextSw = saju.sewoon[1];
  const moneyScore = Math.max(54, Math.min(93, 66 + (saju.elCount.metal + saju.elCount.earth) * 4 + (nextSw.score > 70 ? 6 : 0)));
  const loveScore = Math.max(55, Math.min(92, 64 + (saju.elCount.water + saju.elCount.wood) * 4 + (picked[2].rev ? -3 : 5)));
  const careerScore = Math.max(58, Math.min(95, 68 + (saju.elCount.fire + saju.elCount.wood) * 3 + (picked[1].rev ? -2 : 4)));

  const now = new Date();
  const today = computeToday(saju);
  const monthly = computeMonthly(saju, now.getFullYear(), now.getMonth() + 1);
  const past = computePastEvents(saju);
  const aiOut = buildAiOutlook(dmEl, zodiac, mStr, saju.elCount);
  const nameInfo = rawName ? (analyzeName(rawName, saju.yongEl) || analyzeLatinName(rawName, saju.yongEl)) : null;
  const faceFeatures = READING.face.filter(f => selectedFace.has(f.code));
  const palmFeatures = READING.palm.filter(f => selectedPalm.has(f.code));

  return {
    rawName, name, dateStr, timeVal, contextText, mStr, mInfo, saju, zodiac, dm, dmEl,
    moneyScore, loveScore, careerScore, today, monthly, past, aiOut, nameInfo,
    faceFeatures, palmFeatures, faceUploaded, palmUploaded, topic, gender, picked,
    curSw, nextSw, grand: null
  };
}

/* ---------- Report tabs · owner preview (SHA-256 only) ---------- */
let currentReportTab = 'overview';
let ownerUnlocked = false;
const OWNER_CODE_HASH = '5f8edd5a61aa04a2d2c77db12fb6c8636025e8019e3ef9313b5506ba272055cc';
const REPORT_TABS = ['overview', 'daily', 'monthly', 'yearly'];

function readOwnerFlag() {
  try { return localStorage.getItem('fatelens_owner_unlocked') === '1'; } catch (_) { return false; }
}
function setOwnerUnlocked(v) {
  ownerUnlocked = !!v;
  try {
    if (v) localStorage.setItem('fatelens_owner_unlocked', '1');
    else localStorage.removeItem('fatelens_owner_unlocked');
  } catch (_) {}
  if (!v) { try { clearFateOwnerToken(); } catch (_) {} }
  try { syncOwnerTopBar(); } catch (_) {}
}
function normalizeOwnerCode(raw) {
  let c = String(raw == null ? '' : raw).replace(/\s+/g, '').toUpperCase();
  if (!c) return '';
  if (c.indexOf('FL-') !== 0) c = 'FL-' + c.replace(/^FL-?/, '');
  return c;
}
async function sha256Hex(str) {
  if (!(window.crypto && window.crypto.subtle)) return null;
  try {
    const buf = new TextEncoder().encode(str);
    const dig = await window.crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(dig)).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (_) { return null; }
}
async function tryOwnerUnlock(raw) {
  const code = normalizeOwnerCode(raw);
  if (!code) return false;
  const h = await sha256Hex(code);
  if (h && h === OWNER_CODE_HASH) {
    setOwnerUnlocked(true);
    /* 오너 코드는 한 번만 서버로 보내 90일 서명 토큰으로 바꿔 둔다(평문 코드는 저장하지 않는다). */
    try { await fateStatsOwnerLogin(code); } catch (_) {}
    return true;
  }
  return false;
}

/* ---------- Paid access — PayApp real payment (fate-order / fate-status) ---------- */
const FATE_API_BASE = 'https://zlbu-auction-api.vercel.app';
const PAID_STORAGE_KEY = 'fatelens_paid';
const PENDING_ORDER_KEY = 'fatelens_pending_order';
const PAID_POLL_INTERVAL_MS = 2500;
const PAID_POLL_TIMEOUT_MS = 30000;
let paidActive = false;
let paidInfo = null;
let payBusy = false;

function planLabelOf(plan) {
  if (plan === 'monthly') return T('월 구독', 'Monthly');
  if (plan === 'yearly') return T('연 구독', 'Yearly');
  return T('단건', 'One-off');
}
function paidExpiryText(rec) {
  if (!rec) return '';
  if (rec.plan === 'single' || !rec.exp) return T('영구 열람', 'lifetime access');
  const dt = new Date(rec.exp);
  if (!(dt && !isNaN(dt.getTime()))) return '';
  try {
    return T(`${dt.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}까지`,
      `until ${dt.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}`);
  } catch (_) { return ''; }
}
function paidStatusLine(rec) {
  if (!rec) return '';
  const exp = paidExpiryText(rec);
  return exp ? `${planLabelOf(rec.plan)} · ${exp}` : planLabelOf(rec.plan);
}
function readPaidRecord() {
  try {
    const raw = localStorage.getItem(PAID_STORAGE_KEY);
    if (!raw) return null;
    const rec = JSON.parse(raw);
    if (!rec || typeof rec !== 'object' || !rec.o) return null;
    return rec;
  } catch (_) { return null; }
}
function savePaidRecord(rec) {
  paidInfo = rec;
  paidActive = true;
  try { localStorage.setItem(PAID_STORAGE_KEY, JSON.stringify(rec)); } catch (_) {}
}
function clearPaidRecord() {
  paidInfo = null;
  paidActive = false;
  try { localStorage.removeItem(PAID_STORAGE_KEY); } catch (_) {}
}
function paidRecordAlive(rec) {
  if (!rec || !rec.o) return false;
  if (rec.plan === 'single') return true;
  const ms = Date.parse(String(rec.exp || ''));
  return Number.isFinite(ms) && ms > Date.now();
}
async function fetchFateStatus(oid) {
  const res = await fetch(`${FATE_API_BASE}/api/fate-status?o=${encodeURIComponent(oid)}`, {
    method: 'GET', headers: { 'Accept': 'application/json' }, cache: 'no-store'
  });
  let data = null;
  try { data = await res.json(); } catch (_) {}
  return { status: res.status, data: data };
}
function paidRecordFromStatus(data, fallbackOid, prev) {
  const o = data.o || (prev && prev.o) || fallbackOid;
  const rec = {
    o: o,
    plan: data.plan || (prev && prev.plan) || 'single',
    exp: data.expiresAt === undefined ? (prev && prev.exp !== undefined ? prev.exp : null) : data.expiresAt,
    t: data.t || (prev && prev.t) || '',
    at: (prev && prev.at) || Date.now()
  };
  if (prev && prev.scope) rec.scope = prev.scope;
  return rec;
}
function showPayCheck(title, text, opts) {
  const el = $('pay-check');
  if (!el) return;
  const o = opts || {};
  el.classList.toggle('is-loading', !!o.loading);
  el.classList.toggle('is-err', !!o.error);
  el.classList.toggle('is-ok', !!o.ok);
  const t = $('pay-check-title'), p = $('pay-check-text'), ok = $('pay-check-ok');
  if (t) t.textContent = title || '';
  if (p) p.textContent = text || '';
  if (ok) { ok.hidden = !!o.loading; ok.textContent = T('확인', 'OK'); }
  el.hidden = false;
}
function hidePayCheck() {
  const el = $('pay-check');
  if (el) el.hidden = true;
}
function cleanPaidParams() {
  try {
    const usp = new URLSearchParams(location.search);
    ['paid', 'o', 't', 'payfail'].forEach(k => usp.delete(k));
    const qs = usp.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  } catch (_) {}
}
function refreshReportIfShowing() {
  if (currentStep === 3 && lastData) renderReport(lastData);
}
/* 리포트를 만들다가 결제창으로 갔다 돌아온 경우 — last_profile로 리포트를 그대로 복원한다 */
function restoreReportFromProfile() {
  let p = null;
  try { p = JSON.parse(localStorage.getItem('last_profile') || 'null'); } catch (_) {}
  if (!p || !/^\d{4}-\d{2}-\d{2}$/.test(String(p.dateStr || ''))) return false;
  if (p.name != null) { const el = $('in-name'); if (el) el.value = p.name; }
  const parts = String(p.dateStr).split('-').map(Number);
  populateDateSelects(parts[0], parts[1], parts[2]);
  if (p.timeVal) { const el = $('in-time'); if (el) el.value = p.timeVal; }
  if (p.gender === 'M' || p.gender === 'F') {
    gender = p.gender;
    document.querySelectorAll('[data-gender]').forEach(b => b.classList.toggle('selected', b.dataset.gender === gender));
  }
  if (p.mbti && String(p.mbti).length === 4) {
    mbti = String(p.mbti).split('');
    mbti.forEach((v, idx) => document.querySelectorAll(`[data-dim="${idx}"]`).forEach(b => b.classList.toggle('selected', b.dataset.val === v)));
    const mo = $('mbti-out'); if (mo) mo.textContent = p.mbti;
  }
  if (p.topic) {
    const topicMap = { '종합': 'general', '자산·소득': 'wealth', '인연·관계': 'love', '일·전환': 'work' };
    topic = topicMap[p.topic] || p.topic;
    document.querySelectorAll('[data-topic]').forEach(b => b.classList.toggle('selected', b.dataset.topic === topic));
  }
  if (p.context != null) { const el = $('in-context'); if (el) el.value = p.context; }
  if (Array.isArray(p.face)) selectedFace = new Set(p.face.filter(Boolean));
  if (Array.isArray(p.palm)) selectedPalm = new Set(p.palm.filter(Boolean));
  renderChips();
  let restoredPick = false;
  if (Array.isArray(p.tarot) && p.tarot.length === 3) {
    picked = p.tarot.map(it => {
      const id = Array.isArray(it) ? it[0] : (it && it.id);
      const rev = Array.isArray(it) ? !!it[1] : !!(it && it.rev);
      return { card: TAROT.find(c => c.id === Number(id)) || TAROT[0], rev: rev };
    });
    deckOrder = TAROT.map(c => ({ card: c, rev: Math.random() < 0.30 }));
    renderSlots();
    restoredPick = picked.length === 3;
  }
  if (!restoredPick) {
    shuffleDeck();
    picked = deckOrder.slice(0, 3);
    renderSlots();
  }
  if (picked.length !== 3) return false;
  showReport();
  return true;
}
function openPaidReport() {
  if (currentStep === 3 && lastData) {
    currentReportTab = 'overview';
    renderReport(lastData);
    return true;
  }
  return restoreReportFromProfile();
}
function showPayFailNotice(code) {
  let title = T('결제가 취소되었거나 완료되지 않았어요', 'The payment was cancelled or did not complete');
  let text = T(`열람은 열리지 않았습니다. 카드 승인 내역이 없다면 다시 결제하시면 됩니다. (페이앱 코드 ${code})`, `Nothing was unlocked. If there is no charge on your card, simply try again. (PayApp code ${code})`);
  if (code === 'price') {
    title = T('결제 금액이 주문과 일치하지 않아요', 'The paid amount does not match the order');
    text = T('열람이 열리지 않았습니다. 카드 승인이 되었다면 페이앱 거래 내역을 확인해 취소하거나 문의해 주세요.', 'Nothing was unlocked. If your card was charged, check the PayApp transaction to cancel it or contact us.');
  }
  showPayCheck(title, text, { error: true });
  toast(title);
}
/* 결제 복귀(?paid=1&o=) → 상태 확인(2.5초 간격, 최대 30초) → 성공 시 즉시 유료 화면 */
async function verifyReturnOrder(oid, tParam) {
  if (!window.__fateExtrasReady) { try { await ensureExtras(); } catch (_) {} }
  showPayCheck(
    T('결제를 확인하고 있어요', 'Confirming your payment'),
    T('결제가 확인되는 대로 이 화면에서 유료 리포트가 자동으로 열립니다. 잠시만 기다려 주세요.', 'The paid report opens right here as soon as the payment is confirmed. Please hold on a moment.'),
    { loading: true }
  );
  const deadline = Date.now() + PAID_POLL_TIMEOUT_MS;
  let last = null;
  while (true) {
    try { last = await fetchFateStatus(oid); } catch (_) { last = null; }
    const d = last && last.data;
    if (d && d.ok === true && d.paid === true && d.plan) {
      savePaidRecord(paidRecordFromStatus(d, oid, { o: oid, plan: d.plan, exp: null, t: tParam || '', at: Date.now() }));
      let payScope = '';
      try {
        payScope = sessionStorage.getItem(PENDING_ORDER_KEY + '_scope') || '';
        sessionStorage.removeItem(PENDING_ORDER_KEY); sessionStorage.removeItem(PENDING_ORDER_KEY + '_plan'); sessionStorage.removeItem(PENDING_ORDER_KEY + '_scope');
      } catch (_) {}
      hidePayCheck();
      if (payScope === 'compat' && typeof restoreCompatAfterPaid === 'function' && restoreCompatAfterPaid()) {
        refreshReportIfShowing();
        toast(T('결제가 확인되어 상세 궁합 해석이 열렸습니다.', 'Payment confirmed — the detailed compatibility reading is unlocked.'));
        return true;
      }
      if (payScope && payScope !== 'saju' && payScope !== 'compat') {
        /* v2.8 새 탭(화투·트럼프·결단·전생·꿈·징조·풍수·택일) — 단건은 결제한 그 리포트만 열린다 */
        setPaidScope(payScope);
        if (restoreV28AfterPaid(payScope)) {
          refreshReportIfShowing();
          if (typeof refreshCompatIfShowing === 'function') refreshCompatIfShowing();
          toast(T('결제가 확인되어 상세 풀이가 열렸습니다.', 'Payment confirmed — the detailed reading is unlocked.'));
          return true;
        }
      }
      openPaidReport();
      refreshCompatIfShowing();
      toast(T('결제가 확인되어 유료 리포트가 열렸습니다.', 'Payment confirmed — your paid report is unlocked.'));
      return true;
    }
    const code = d && d.ok === true && d.paid === false ? String(d.code || '') : '';
    if (code === 'AMOUNT_MISMATCH' || code === 'EXPIRED') break;
    if (Date.now() >= deadline) break;
    await new Promise(r => setTimeout(r, PAID_POLL_INTERVAL_MS));
  }
  const d = last && last.data;
  const code = d && d.ok === true && d.paid === false ? String(d.code || '') : '';
  if (code === 'AMOUNT_MISMATCH') {
    showPayCheck(T('결제 금액이 주문과 일치하지 않아요', 'The paid amount does not match the order'),
      T('열람이 열리지 않았습니다. 카드 승인이 되었다면 페이앱 거래 내역을 확인해 취소하거나 문의해 주세요.', 'Nothing was unlocked. If your card was charged, check the PayApp transaction to cancel it or contact us.'), { error: true });
  } else if (code === 'EXPIRED') {
    showPayCheck(T('구독이 만료되었어요', 'This subscription has expired'),
      T('구독 기간이 끝나 다시 결제하면 이어 볼 수 있습니다.', 'The subscription period has ended — pay again to continue.'), { error: true });
  } else {
    showPayCheck(T('결제가 아직 확인되지 않았어요', 'Payment is not confirmed yet'),
      T('카드 승인이 끝났다면 잠시 뒤 이 페이지를 새로고침해 주세요. 승인 내역이 없다면 다시 결제하시면 됩니다.', 'If your card was approved, reload this page in a moment. If there is no charge, you can simply try again.'), { error: true });
  }
  return false;
}
/* 재방문 — localStorage.fatelens_paid를 서버 상태로 재확인해 유효할 때만 유지 */
async function verifyStoredPaid() {
  const rec = readPaidRecord();
  if (!rec) return;
  paidInfo = rec;
  if (paidRecordAlive(rec)) paidActive = true;
  let r = null;
  try { r = await fetchFateStatus(rec.o); } catch (_) { r = null; }
  const d = r && r.data;
  if (d && d.ok === true && d.paid === true && d.plan) {
    savePaidRecord(paidRecordFromStatus(d, rec.o, rec));
  } else if (d && (d.ok === false || d.paid === false)) {
    clearPaidRecord();
  }
  refreshReportIfShowing();
  if (typeof refreshCompatIfShowing === 'function') refreshCompatIfShowing();
  if (typeof v28RefreshAll === 'function') v28RefreshAll();
}
async function initPaidState() {
  let usp = null;
  try { usp = new URLSearchParams(location.search); } catch (_) {}
  const paidParam = usp ? String(usp.get('paid') || '') : '';
  const oid = usp ? String(usp.get('o') || '').trim() : '';
  if (paidParam === '1' && oid) {
    const payfail = String(usp.get('payfail') || '').trim();
    const tParam = String(usp.get('t') || '').trim();
    cleanPaidParams();
    if (payfail) {
      showPayFailNotice(payfail);
      await verifyStoredPaid();
      return;
    }
    await verifyReturnOrder(oid, tParam);
    return;
  }
  await verifyStoredPaid();
}
function switchReportTab(name) {
  if (REPORT_TABS.indexOf(name) < 0) return;
  currentReportTab = name;
  document.querySelectorAll('.report-tab').forEach(b => {
    const on = b.dataset.rtab === name;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
    b.setAttribute('tabindex', on ? '0' : '-1');
  });
  REPORT_TABS.forEach(k => {
    const p = $('rpanel-' + k);
    if (p) p.classList.toggle('hidden', k !== name);
  });
}
function stripTags(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, ''); }
function monthMoLabel(mo) { return lang === 'ko' ? `${mo}월` : MONTH_SHORT_EN[mo - 1]; }
function yrLabel(y) { return lang === 'ko' ? `${y}년` : String(y); }
function godThemeShort(gs, monthlyMode) {
  let s = L(GOD_THEME[gs]).split('—')[0].trim();
  if (monthlyMode && lang === 'ko') s = s.replace(/해$/, '달');
  return s;
}
function resolveColorName(elKey) { return lang === 'ko' ? EL_META[elKey].ko.colorName : EL_META[elKey].en.colorName; }
function yongDirection(elKey) {
  return { wood: T('동쪽', 'East'), fire: T('남쪽', 'South'), earth: T('중앙·남서', 'centre / southwest'), metal: T('서쪽', 'West'), water: T('북쪽', 'North') }[elKey];
}

const FOCUS_META = {
  wealth: { ico: '💰', label: { ko: '재물', en: 'Wealth' } },
  relation: { ico: '🤝', label: { ko: '관계', en: 'Relationships' } },
  notes: { ico: '✦', label: { ko: '특이사항', en: 'Key Notes' } }
};
function focusBlock(tab, counters, f) {
  const m = FOCUS_META[f.kind];
  return `<div class="report-block focus-sec focus-${f.kind}" data-focus="${f.kind}">
    <h3><span>${++counters[tab]}. <span class="focus-h">${m.ico} ${L(m.label)}</span></span>${f.small ? `<small>${f.small}</small>` : ''}</h3>
    <div class="focus-card">
      <p class="focus-body">${f.body}</p>
      ${f.list ? `<ul class="focus-list">${Array.isArray(f.list) ? f.list.join('') : f.list}</ul>` : ''}
      ${f.extra || ''}
    </div>
  </div>`;
}

/* ---------- Daily (오늘) helpers ---------- */
const DAILY_MONEY = {
  '비견': { ko: '내 페이스대로 버는 날입니다. 남과 비교하지 말고 이미 잡은 수입·단가에 집중하세요.', en: 'A day to earn at your own pace; skip comparisons and focus on income and prices already secured.' },
  '겁재': { ko: '지출과 경쟁이 튀는 날입니다. 큰 결제·보증·충동 구매는 하루 미루세요.', en: 'Spending and rivalry flare today; postpone big payments, guarantees and impulse buys by a day.' },
  '식신': { ko: '꾸준히 만든 것이 결과로 남는 날입니다. 실무·제작·납품에 집중하면 수입으로 이어집니다.', en: 'What you steadily make remains as results; focus on craft, production and delivery to turn it into income.' },
  '상관': { ko: '틀을 깨는 아이디어가 오르는 날입니다. 말은 부드럽게, 계약 문구는 한 번 더 확인하세요.', en: 'Mould-breaking ideas rise; keep words gentle and re-read contract wording once more.' },
  '편재': { ko: '기회와 거래가 움직이는 날입니다. 작은 제안·연락을 먼저 건네되 즉흥 지출은 줄이세요.', en: 'Opportunity and deals move; make the small proposal first, but hold back impulse spending.' },
  '정재': { ko: '수입·정산이 반듯하게 쌓이는 날입니다. 장부·청구·미수금을 확인하고 계약을 정리하세요.', en: 'Income and settlement stack up cleanly; check ledgers, invoices and receivables, and tidy contracts.' },
  '편관': { ko: '압박과 책임이 몰리는 날입니다. 우선순위 하나만 잡고 지출·서명은 한 박자 늦추세요.', en: 'Pressure and responsibility pile up; hold one priority and delay spending or signing one beat.' },
  '정관': { ko: '질서와 신뢰가 힘을 발휘하는 날입니다. 약속·서류·납기를 단정히 챙기면 평가가 올라갑니다.', en: 'Order and trust work for you; tidy promises, papers and deadlines and your standing rises.' },
  '편인': { ko: '새 도구·기획이 꿰뚫는 날입니다. 배움과 아이디어 메모에 시간을 쓰면 수익화의 씨앗이 됩니다.', en: 'New tools and ideas cut through; time spent learning and noting ideas seeds future income.' },
  '정인': { ko: '공부·문서·조력자의 도움이 채워지는 날입니다. 도움을 청하고 자료·자격에 투자하세요.', en: 'Study, documents and helpers fill up; ask for help and invest in materials and credentials.' }
};
const DAILY_LOVE = {
  clash: { ko: '일지 충(冲)이 겹쳐 감정 충돌·이동·계약 변경이 생기기 쉬운 날입니다. 중요한 대화는 한 박자 늦추고 메시지로 남기세요.', en: 'A day-branch clash makes emotional friction, travel or changed plans likely; slow important talks and put them in writing.' },
  combine: { ko: '일지 합(合)이 들어와 약속·협업·관계에 좋은 날입니다. 미뤄 둔 연락을 먼저 건네보세요.', en: 'A day-branch combination favours appointments, collaboration and relationships; send the call you have been putting off.' },
  none: { ko: '잡음이 적은 무난한 흐름입니다. 가까운 사람에게 먼저 안부를 건네면 관계의 온도가 올라갑니다.', en: 'A calm day with little noise; reaching out to someone close first warms the bond.' }
};
const DAILY_NOTE_HEAD = {
  clash: { ko: '일지 충 — 이동·계약·감정 충돌을 줄이세요.', en: 'Day-branch clash — limit travel, contracts and emotional collisions.' },
  combine: { ko: '일지 합 — 약속·협업·관계에 좋습니다.', en: 'Day-branch combination — good for appointments, collaboration and ties.' },
  none: { ko: '충합 특이 없음 — 평소 리듬을 유지하세요.', en: 'No notable clash or combination — keep your usual rhythm.' }
};
const DAY_SLOTS = [
  { label: { ko: '아침 05–09', en: 'Morning 05–09' }, tip: { ko: '조용히 하루를 설계하기 좋은 시간 — 오늘의 우선순위 1개만 정하세요.', en: 'A quiet slot to design the day — pick just one priority.' } },
  { label: { ko: '오전 09–12', en: 'Late morning 09–12' }, tip: { ko: '집중이 가장 잘 붙는 시간 — 문서·계약·결제 확인과 중요한 연락을 먼저 처리하세요.', en: 'Focus lands best — check papers, contracts and payments, and make the key call first.' } },
  { label: { ko: '점심·오후 12–17', en: 'Afternoon 12–17' }, tip: { ko: '사람과 거래가 움직이는 시간 — 제안·미팅·판매에 적극적으로, 과식은 조심하세요.', en: 'People and deals move — be active in proposals, meetings and sales; watch overeating.' } },
  { label: { ko: '저녁 17–21', en: 'Evening 17–21' }, tip: { ko: '정리와 관계의 시간 — 오늘의 수입·지출을 기록하고 가까운 사람과 통화해 보세요.', en: 'Time to tidy and connect — log today’s income and spending and call someone close.' } },
  { label: { ko: '밤 21–24', en: 'Night 21–24' }, tip: { ko: '감정이 올라오기 쉬운 시간 — 큰 결정·문자·지출은 내일로 미루세요.', en: 'Emotions rise easily — defer big decisions, texts and spending to tomorrow.' } }
];
const DAY_BEST_SLOT = { '비견': 1, '겁재': 0, '식신': 2, '상관': 2, '편재': 3, '정재': 1, '편관': 1, '정관': 1, '편인': 0, '정인': 1 };

function buildDayHours(today) {
  const best = DAY_BEST_SLOT[today.god] != null ? DAY_BEST_SLOT[today.god] : 1;
  return DAY_SLOTS.map((s, idx) => ({ label: L(s.label), tip: L(s.tip), best: idx === best }));
}
function buildTodayDetail(d) {
  const { today, saju } = d;
  const g = today.god;
  const good = (GOD_GOOD[g] || 0) >= 6;
  const neutral = ['편재', '편인', '비견', '상관'].includes(g);
  const dos = good
    ? [T('오전에 가장 중요한 결재·계약 1건 처리', 'Clear the single most important approval or contract before noon'), T('미수금·지출 내역 5분 점검', 'A five-minute check of receivables and spending'), T('고마운 사람에게 감사 메시지 1개', 'Send one thank-you message')]
    : (neutral
      ? [T('새 제안·아이디어 1개만 메모해 두기', 'Note just one new proposal or idea'), T('작은 연락·제안을 먼저 건네기', 'Make the small call or proposal first'), T('도구·자료 정리 15분', '15 minutes tidying tools and files')]
      : [T('지출 내역부터 점검하기', 'Review your spending first'), T('우선순위 1개만 남기고 나머지 내려놓기', 'Keep one priority and drop the rest'), T('산책·스트레칭 10분으로 리듬 회복', 'Recover your rhythm with a 10-minute walk or stretch')]);
  const donts = good
    ? [T('즉흥적인 큰 지출', 'Impulse big spending'), T('늦은 밤 카페인·야식', 'Late-night caffeine or snacks'), T('추측으로 사람·조건 단정하기', 'Judging people or terms on guesswork')]
    : (neutral
      ? [T('여러 일을 동시에 벌리기', 'Opening several things at once'), T('충동 결제', 'Impulse purchases'), T('늦은 시간에 계약 확정하기', 'Locking in contracts late at night')]
      : [T('큰 결제·보증·대여', 'Big payments, guarantees or loans'), T('감정적인 문자·통화', 'Emotional texts or calls'), T('과음·야식', 'Heavy drinking or late snacks')]);
  const num = ((today.score + today.p.stem + today.p.br) % 9) + 1;
  return { dos, donts, luckyColor: resolveColorName(saju.yongEl), luckyNumber: num, luckyDir: yongDirection(saju.yongEl) };
}

/* ---------- Focus block builders per tab ---------- */
function buildOverviewFocus(d) {
  const { saju, zodiac, dm, mStr, mInfo, dmEl, monthly, aiOut, picked, moneyScore, loveScore, faceFeatures, palmFeatures } = d;
  const yongEl = saju.yongEl;
  const yongName = L(EL_META[yongEl].name);
  const yongYong = L(EL_META[yongEl].yong);
  const sortedMo = [...monthly].sort((a, b) => b.score - a.score);
  const top3 = sortedMo.slice(0, 3).sort((a, b) => a.mo - b.mo);
  const low2 = sortedMo.slice(-2).sort((a, b) => a.mo - b.mo);
  const clashYears = saju.sewoon.filter(s => s.clash).map(s => s.yr);
  const benefMos = monthly.filter(m => ['정인', '편인', '정관'].includes(m.gs)).sort((a, b) => b.score - a.score).slice(0, 3).sort((a, b) => a.mo - b.mo);
  const curDu = saju.daeun.find(x => x.current) || saju.daeun[0];
  const faceTop = faceFeatures[0] ? L(faceFeatures[0].name) : '';
  const palmTop = palmFeatures[0] ? L(palmFeatures[0].name) : '';
  const fpNames = [faceTop ? T(`관상 ‘${faceTop}’`, `face ‘${faceTop}’`) : '', palmTop ? T(`손금 ‘${palmTop}’`, `palm ‘${palmTop}’`) : ''].filter(Boolean);
  const fpItem = fpNames.length ? `<li><b>${T('관상·손금', 'Face & palm')}</b> ${T(`${fpNames.join(' · ')} — ${yongName} 기운을 돕는 복식·브랜드 컬러(${resolveColorName(yongEl)})를 쓰면 재물 흐름이 안정됩니다.`, `${fpNames.join(' · ')} — wearing ${resolveColorName(yongEl)} accents that support ${yongName} steadies money flow.`)}</li>` : '';
  const relText = saju.rels.length ? saju.rels.map(r => L(r)).join(', ') : T('뚜렷한 충합 없음', 'no notable clash or combination');
  const tarot1 = picked[0] ? (lang === 'ko' ? `「${picked[0].card.ko.name}」` : `“${picked[0].card.en.name}”`) : '-';
  const tarot2 = picked[1] ? (lang === 'ko' ? `「${picked[1].card.ko.name}」` : `“${picked[1].card.en.name}”`) : '-';
  const tarot3 = picked[2] ? (lang === 'ko' ? `「${picked[2].card.ko.name}」` : `“${picked[2].card.en.name}”`) : '-';

  const wealth = {
    kind: 'wealth',
    small: T(`자산·소득 ${moneyScore}점`, `Wealth ${moneyScore}`),
    body: T(
      `용신은 <strong>${yongName}</strong> — ${yongYong}에 시간과 자원을 먼저 배분할 때 수입이 붙는 구조입니다. 이번 해(2026)는 ${monthMoLabel(top3[0].mo)}·${monthMoLabel(top3[1].mo)}·${monthMoLabel(top3[2].mo)}이 기회 달, ${monthMoLabel(low2[0].mo)}·${monthMoLabel(low2[1].mo)}이 주의 달입니다.`,
      `Your yong element is <strong>${yongName}</strong> — income sticks when time and resources go first to ${yongYong}. In 2026 the opportunity months are ${monthMoLabel(top3[0].mo)}, ${monthMoLabel(top3[1].mo)}, ${monthMoLabel(top3[2].mo)} and the caution months ${monthMoLabel(low2[0].mo)}, ${monthMoLabel(low2[1].mo)}.`
    ),
    list: [
      `<li><b>${T('기회 달', 'Opportunity months')}</b> ${top3.map(m => `${monthMoLabel(m.mo)} ${m.score}${T('점', '')} ${escapeHtml(godName(m.gs))}`).join(' · ')}</li>`,
      `<li><b>${T('주의 달', 'Caution months')}</b> ${low2.map(m => `${monthMoLabel(m.mo)} ${m.score}${T('점', '')} ${escapeHtml(godName(m.gs))}`).join(' · ')}${clashYears.length ? ` · ${T('일지 충 해', 'day-clash years')} ${clashYears.join(', ')}` : ''}</li>`,
      `<li><b>${T('타로 1번', 'Tarot 1')}</b> ${tarot1} — ${picked[0].rev ? T('역방향: 회수 조건을 문서로 못 박은 뒤 움직이세요.', 'Reversed: lock collection terms in writing before moving.') : T('정방향: 작은 검증을 먼저 해 보고 확대하세요.', 'Upright: run a small test first, then scale.')}</li>`,
      fpItem
    ],
    extra: realtyCompatHtml(d)
  };

  const relation = {
    kind: 'relation',
    small: T(`인연·관계 ${loveScore}점`, `Relationships ${loveScore}`),
    body: T(
      `별자리 <strong>${L(zodiac.name)}</strong>(${L(zodiac.el)}·${L(zodiac.ruler)}) × 일지 <strong>${BR[saju.dayBr]}(${BR_KR[saju.dayBr]})</strong> × <strong>${mStr}</strong>(${L(mInfo.title)}). ${L(mInfo.love)}.`,
      `Zodiac <strong>${L(zodiac.name)}</strong> (${L(zodiac.el)} · ${L(zodiac.ruler)}) × day branch <strong>${BR[saju.dayBr]}</strong> × <strong>${mStr}</strong> (${L(mInfo.title)}). ${L(mInfo.love)}.`
    ),
    list: [
      `<li><b>${T('귀인·협업 달', 'Benefactor months')}</b> ${benefMos.length ? benefMos.map(m => `${monthMoLabel(m.mo)} ${m.score}${T('점', '')}`).join(' · ') : T('뚜렷한 달 없음', 'none standout')} — ${T('이 달들에 먼저 연락하고 제안하세요.', 'reach out and propose first in these months.')}</li>`,
      `<li><b>${T('타로 2번', 'Tarot 2')}</b> ${tarot2} — ${picked[1].rev ? T('역방향: 거리를 두고 신뢰를 천천히 쌓으세요.', 'Reversed: keep distance and build trust slowly.') : T('정방향: 한 번의 깊은 대화로 신뢰를 굳히세요.', 'Upright: seal trust with one deep conversation.')}</li>`,
      `<li><b>${T('합충형', 'Relations')}</b> ${escapeHtml(relText)}</li>`
    ]
  };

  const notes = {
    kind: 'notes',
    small: T(`용신 ${L(EL_META[yongEl].short)} · AI 레버리지 ${aiOut.leverage}점`, `yong ${L(EL_META[yongEl].short)} · AI leverage ${aiOut.leverage}`),
    body: T(
      `원국은 <strong>${L(STRENGTH_LABEL[saju.strengthKey])}</strong>이고 합충형은 ${escapeHtml(relText)}입니다. 현재 대운은 ${curDu.yr0}~${curDu.yr1} ${STEMS[curDu.stem]}${BR[curDu.br]}(${godName(curDu.godStem)}·${godName(curDu.godBr)}) — ${godDesc(curDu.godStem)} ${clashYears.length ? `일지 충이 겹치는 해(${clashYears.join(', ')})는 이동·계약·감정 변동을 한 달 여유를 두고 움직이세요.` : '일지 충이 겹치는 해는 없습니다.'}`,
      `Your chart is <strong>${L(STRENGTH_LABEL[saju.strengthKey])}</strong> with ${escapeHtml(relText)}. Current luck cycle ${curDu.yr0}–${curDu.yr1} ${STEMS[curDu.stem]}${BR[curDu.br]} (${godName(curDu.godStem)} · ${godName(curDu.godBr)}) — ${godDesc(curDu.godStem)} ${clashYears.length ? `In the clash years (${clashYears.join(', ')}), leave a month of margin on moves, contracts and emotional decisions.` : 'No day-branch clash year falls in 2026–2030.'}`
    ),
    list: [
      `<li><b>${T('타로 3번', 'Tarot 3')}</b> ${tarot3} — ${picked[2].rev ? T('역방향: 묵은 것을 비우고 재정비하세요.', 'Reversed: empty out old things and reset.') : T('정방향: 정해 둔 방향을 한 걸음 더 밀고 나가세요.', 'Upright: push the chosen direction one step further.')}</li>`,
      `<li><b>AI</b> ${T(`레버리지 ${aiOut.leverage}점 · 단순 반복 대체 노출 ${aiOut.replaceRisk}점 — ${aiOut.role}`, `leverage ${aiOut.leverage} · routine-replacement exposure ${aiOut.replaceRisk} — ${aiOut.role}`)}</li>`,
      `<li><b>${mStr}</b> ${T('함정', 'Trap')}: ${escapeHtml(L(mInfo.trap))}</li>`
    ]
  };

  return [wealth, relation, notes];
}

function buildDailyFocus(d) {
  const { today, saju, zodiac, mInfo, mStr, dm } = d;
  const relKey = today.rel;
  const yongName = L(EL_META[saju.yongEl].name);
  const yongYong = L(EL_META[saju.yongEl].yong);
  const hours = buildDayHours(today);
  const detail = buildTodayDetail(d);
  const hoursHtml = `<div class="hour-points"><div class="hour-head">${T('시간대별 포인트', 'Hour-by-hour points')}</div>` +
    hours.map(h => `<div class="hour-row${h.best ? ' best' : ''}"><span class="hour-time">${escapeHtml(h.label)}${h.best ? ` <em>${T('추천 시간', 'Best slot')}</em>` : ''}</span><span class="hour-tip">${escapeHtml(h.tip)}</span></div>`).join('') + `</div>`;
  const detailHtml = (ownerUnlocked || paidActive)
    ? `<div class="today-detail unlocked">
        <div class="td-head"><strong>${T('오늘의 상세 운세', 'Today’s detailed fortune')}</strong><span class="td-owner-tag">${ownerUnlocked ? T('오너 공개', 'Owner view') : T('유료 열람', 'Paid view')}</span></div>
        <div class="td-cols">
          <div class="td-col"><h5>${T('해야 할 일', 'Do')}</h5><ul>${detail.dos.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul></div>
          <div class="td-col"><h5>${T('피할 일', 'Avoid')}</h5><ul>${detail.donts.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul></div>
        </div>
        <div class="td-lucky"><span>${T('행운의 색', 'Lucky colour')} <b>${escapeHtml(detail.luckyColor)}</b></span><span>${T('숫자', 'Number')} <b>${detail.luckyNumber}</b></span><span>${T('방향', 'Direction')} <b>${escapeHtml(detail.luckyDir)}</b></span></div>
      </div>`
    : `<div class="lock-box">
        <div class="lock-text"><strong>🔒 ${T('오늘의 상세 운세', 'Today’s detailed fortune')}</strong>${T('해야 할 일/피할 일 3가지 · 행운의 색·숫자·방향 (구독 월 1,900원~)', '3 do’s and don’ts · lucky colour, number and direction (from $1.99/mo)')}</div>
        <button type="button" class="lock-btn" data-open-paywall>${T('상세 보기', 'Open details')}</button>
      </div>`;

  const wealth = {
    kind: 'wealth',
    small: T(`오늘 ${today.score}점`, `today ${today.score}`),
    body: T(
      `${L(DAILY_MONEY[today.god])}${today.elGood ? ' 용신 기운이 들어와 회수·정산에 유리합니다.' : ''} 오늘 일진은 ${STEMS[today.p.stem]}${BR[today.p.br]}(${godName(today.god)})로 ${today.score}점 흐름입니다.`,
      `${L(DAILY_MONEY[today.god])}${today.elGood ? ' Yong energy enters — favourable for collecting and settling.' : ''} Today’s day pillar is ${STEMS[today.p.stem]}${BR[today.p.br]} (${godName(today.god)}), a ${today.score}-point flow.`
    ),
    list: [
      `<li><b>${T('일진 · 십성', 'Day pillar · ten god')}</b> ${STEMS[today.p.stem]}${BR[today.p.br]} · ${escapeHtml(godName(today.god))}</li>`,
      `<li><b>${T('용신 보강', 'Yong boost')}</b> ${today.elGood ? T('있음 (+)', 'yes (+)') : T('없음', 'none')} — ${escapeHtml(yongName)}(${escapeHtml(yongYong)})</li>`,
      `<li><b>${T('오늘의 타로 힌트', 'Today’s tarot hint')}</b> ${escapeHtml(cardName(today.card))} (${today.rev ? T('역방향', 'Reversed') : T('정방향', 'Upright')})</li>`
    ],
    extra: realtyCompatHtml(d)
  };

  const relation = {
    kind: 'relation',
    small: T(relKey === 'clash' ? '일지 충' : (relKey === 'combine' ? '일지 합' : '충합 없음'), relKey === 'clash' ? 'day clash' : (relKey === 'combine' ? 'day combine' : 'no clash')),
    body: T(
      `${L(DAILY_LOVE[relKey])} 별자리 ${L(zodiac.name)}(${L(zodiac.el)}·${L(zodiac.ruler)}) 기질 — ${L(zodiac.trait)} ${mStr}의 인연 결은 ${L(mInfo.love)}.`,
      `${L(DAILY_LOVE[relKey])} Zodiac ${L(zodiac.name)} (${L(zodiac.el)} · ${L(zodiac.ruler)}) — ${L(zodiac.trait)} Your ${mStr} bond: ${L(mInfo.love)}.`
    ),
    list: [
      `<li><b>${T('일지 관계', 'Day-branch relation')}</b> ${relKey === 'clash' ? T('충(冲)', 'clash') : relKey === 'combine' ? T('합(合)', 'combination') : T('특이 없음', 'none')}</li>`,
      `<li><b>${T('타로 카드', 'Tarot card')}</b> ${escapeHtml(today.rev ? L(today.card.rev) : L(today.card.up))}</li>`
    ]
  };

  const notes = {
    kind: 'notes',
    small: T('시간대별 포인트', 'hour-by-hour points'),
    body: T(
      `${L(DAILY_NOTE_HEAD[relKey])} 일간 ${L(dm.name)} 기준 ${godDesc(today.god)}${today.elGood ? ' · 용신 보강(+).' : '.'} 아래 시간대별 포인트로 하루의 순서를 잡으세요.`,
      `${L(DAILY_NOTE_HEAD[relKey])} Against your ${L(dm.name)} day master: ${godDesc(today.god)}${today.elGood ? ' · yong boost (+).' : '.'} Use the hour-by-hour points below to set the order of the day.`
    ),
    list: '',
    extra: hoursHtml + detailHtml
  };

  return [wealth, relation, notes];
}

function buildMonthlyFocus(d) {
  const { saju, monthly, zodiac, mInfo, mStr } = d;
  const curM = monthly.find(m => m.isNow) || monthly[0];
  const sortedMo = [...monthly].sort((a, b) => b.score - a.score);
  const top3 = sortedMo.slice(0, 3).sort((a, b) => a.mo - b.mo);
  const low2 = sortedMo.slice(-2).sort((a, b) => a.mo - b.mo);
  const yongName = L(EL_META[saju.yongEl].name);
  const yongYong = L(EL_META[saju.yongEl].yong);
  const moneyMos = monthly.filter(m => ['정재', '편재'].includes(m.gs) || m.elGood).sort((a, b) => b.score - a.score).slice(0, 3).sort((a, b) => a.mo - b.mo);
  const benefMos = monthly.filter(m => ['정인', '편인', '정관'].includes(m.gs)).sort((a, b) => b.score - a.score).slice(0, 3).sort((a, b) => a.mo - b.mo);
  const combineMos = monthly.filter(m => SIX_HARMONY.some(([a, b]) => (m.mBr === a && saju.dayBr === b) || (m.mBr === b && saju.dayBr === a)));
  const clashMos = monthly.filter(m => m.clash);
  const curTheme = godThemeShort(curM.gs, true);
  const curKw = [];
  [curM, top3[0], top3[1], top3[2], low2[0], low2[1]].forEach(m => {
    const k = godThemeShort(m.gs, true);
    if (k && curKw.indexOf(k) < 0) curKw.push(k);
  });

  const wealth = {
    kind: 'wealth',
    small: T(`이번 달 ${curM.score}점`, `this month ${curM.score}`),
    body: T(
      `이번 달(${monthMoLabel(curM.mo)}) 재물 흐름은 <strong>${curM.score}점 · ${godName(curM.gs)} · ${escapeHtml(curTheme)}</strong>. 용신 ${yongName}(${yongYong}) 방향으로 자금을 움직이면 회수가 빠릅니다. ${curM.elGood ? '이번 달은 용신 기운이 들어 수입·정산에 유리합니다.' : '이번 달은 용신 기운이 약하니 지출 통제를 우선하세요.'}`,
      `This month (${monthMoLabel(curM.mo)}) money flow is <strong>${curM.score} · ${godName(curM.gs)} · ${escapeHtml(curTheme)}</strong>. Move funds toward your yong element ${yongName} (${yongYong}) for faster recovery. ${curM.elGood ? 'Yong energy enters this month — favourable for income and settlement.' : 'Yong energy is weak this month — control spending first.'}`
    ),
    list: [
      `<li><b>${T('기회 달', 'Opportunity months')}</b> ${top3.map(m => `${monthMoLabel(m.mo)} ${m.score}${T('점', '')}`).join(' · ')}</li>`,
      `<li><b>${T('자금 회전 좋은 달', 'Cash-turn months')}</b> ${moneyMos.length ? moneyMos.map(m => `${monthMoLabel(m.mo)} ${m.score}${T('점', '')}`).join(' · ') : T('두드러진 달 없음', 'none standout')}</li>`,
      `<li><b>${T('주의 달', 'Caution months')}</b> ${low2.map(m => `${monthMoLabel(m.mo)} ${m.score}${T('점', '')} ${escapeHtml(godName(m.gs))}`).join(' · ')}</li>`
    ],
    extra: realtyCompatHtml(d)
  };

  const relation = {
    kind: 'relation',
    small: T(`귀인 달 ${benefMos.length}개`, `benefactor months ${benefMos.length}`),
    body: T(
      `이번 달 관계 흐름은 ${curM.clash ? '일지 충이 들어 관계·거처·약속에 변동 신호가 있습니다' : (combineMos.some(m => m.mo === curM.mo) ? '일지 합이 들어 약속·협업에 좋은 달입니다' : '충합이 크지 않아 평소 관계 리듬을 유지하기 좋습니다')}. 별자리 ${L(zodiac.name)}의 지배성 ${L(zodiac.ruler)} — ${L(zodiac.trait)}`,
      `This month’s relationship flow: ${curM.clash ? 'a day-branch clash signals shifts in ties, residence or promises' : (combineMos.some(m => m.mo === curM.mo) ? 'a day-branch combination favours appointments and collaboration' : 'no strong clash or combination, so keep your usual relational rhythm')}. Zodiac ${L(zodiac.name)} ruled by ${L(zodiac.ruler)} — ${L(zodiac.trait)}`
    ),
    list: [
      `<li><b>${T('귀인·협업 달', 'Benefactor months')}</b> ${benefMos.length ? benefMos.map(m => `${monthMoLabel(m.mo)} ${m.score}${T('점', '')}`).join(' · ') : T('뚜렷한 달 없음', 'none standout')}</li>`,
      `<li><b>${T('일지 합 달', 'Combine months')}</b> ${combineMos.length ? combineMos.map(m => monthMoLabel(m.mo)).join(' · ') : T('없음', 'none')}</li>`,
      `<li><b>${T('일지 충 달', 'Clash months')}</b> ${clashMos.length ? clashMos.map(m => monthMoLabel(m.mo)).join(' · ') : T('없음', 'none')}</li>`
    ]
  };

  const notes = {
    kind: 'notes',
    small: T(`주의 달 ${low2.map(m => monthMoLabel(m.mo)).join('·')}`, `caution ${low2.map(m => monthMoLabel(m.mo)).join(' · ')}`),
    body: T(
      `이번 달 특이사항은 ${curM.clash ? '일지 충' : (curM.elGood ? '용신 보강' : '충합 없음')}입니다. 12개월 중 ${low2.map(m => monthMoLabel(m.mo)).join('·')}이(가) 주의 달${clashMos.length ? `, 일지 충 달은 ${clashMos.map(m => monthMoLabel(m.mo)).join('·')}` : ''}입니다.`,
      `This month’s key note: ${curM.clash ? 'day-branch clash' : (curM.elGood ? 'yong boost' : 'no clash or combination')}. Across the 12 months, ${low2.map(m => monthMoLabel(m.mo)).join(' · ')} are caution months${clashMos.length ? `, with day-branch clash in ${clashMos.map(m => monthMoLabel(m.mo)).join(' · ')}` : ''}.`
    ),
    list: `<li><b>${T('이번 달 키워드', 'This month’s keyword')}</b> ${escapeHtml(curTheme)}</li>`
  };
  const extraChips = `<div class="kw-wrap"><div class="kw-head">${T('핵심 키워드', 'Key keywords')}</div><div class="kw-chips">${curKw.slice(0, 5).map(k => `<span class="kw-chip">${escapeHtml(k)}</span>`).join('')}</div></div>`;
  notes.extra = extraChips;

  return [wealth, relation, notes];
}

function buildYearlyFocus(d) {
  const { saju, zodiac } = d;
  const sewoon = saju.sewoon;
  const bestSw = [...sewoon].sort((a, b) => b.score - a.score)[0];
  const lowSw = [...sewoon].sort((a, b) => a.score - b.score)[0];
  const clashSw = sewoon.filter(s => s.clash);
  const yongSw = sewoon.filter(s => s.elGood);
  const moneySw = sewoon.filter(s => ['정재', '편재'].includes(s.gs));
  const loveSw = sewoon.filter(s => ['정인', '편인', '정관'].includes(s.gs));
  const curDu = saju.daeun.find(x => x.current) || saju.daeun[0];
  const nextDu = saju.daeun.find(x => x.yr0 > curDu.yr1) || null;
  const swText = sewoon.map(s => `${s.yr} ${s.score}${T('점', '')}`).join(' → ');

  const wealth = {
    kind: 'wealth',
    small: T(`최고 ${bestSw.yr} ${bestSw.score}점`, `peak ${bestSw.yr} ${bestSw.score}`),
    body: T(
      `2026~2030 재물 흐름은 ${swText}입니다. 최고점은 ${bestSw.yr}년(${bestSw.score}점 · ${godName(bestSw.gs)}), 최저점은 ${lowSw.yr}년(${lowSw.score}점 · ${godName(lowSw.gs)})입니다. 재물 기운이 직접 드는 해는 ${moneySw.length ? moneySw.map(s => s.yr + '년').join(', ') : '뚜렷하지 않음'}이며, 용신 기운이 함께 드는 해는 ${yongSw.length ? yongSw.map(s => s.yr + '년').join(', ') : '없음'}입니다.`,
      `The 2026–2030 money flow is ${swText}. The peak is ${bestSw.yr} (${bestSw.score}, ${godName(bestSw.gs)}) and the low is ${lowSw.yr} (${lowSw.score}, ${godName(lowSw.gs)}). Years with direct wealth energy: ${moneySw.length ? moneySw.map(s => s.yr).join(', ') : 'none standout'}; years with yong energy: ${yongSw.length ? yongSw.map(s => s.yr).join(', ') : 'none'}.`
    ),
    list: [
      `<li><b>${T('재물 확장 해', 'Wealth expansion years')}</b> ${moneySw.length ? moneySw.map(s => `${s.yr} ${s.score}${T('점', '')} ${escapeHtml(godName(s.gs))}`).join(' · ') : T('두드러진 해 없음', 'none standout')}</li>`,
      `<li><b>${T('현금 관리 해', 'Cash-control years')}</b> ${lowSw.yr}${T('년', '')} (${lowSw.score}${T('점', '')}) — ${escapeHtml(godThemeShort(lowSw.gs))}</li>`,
      `<li><b>${T('용신 보강 해', 'Yong years')}</b> ${yongSw.length ? yongSw.map(s => yrLabel(s.yr)).join(' · ') : T('없음', 'none')}</li>`
    ],
    extra: realtyCompatHtml(d)
  };

  const relation = {
    kind: 'relation',
    small: T(`귀인 해 ${loveSw.length}개`, `benefactor years ${loveSw.length}`),
    body: T(
      `관계·귀인은 ${loveSw.length ? loveSw.map(s => `${s.yr}년(${godName(s.gs)})`).join(', ') + '에 움직입니다' : '뚜렷한 귀인 해는 없고 스스로 만든 신뢰가 중심입니다'}. ${clashSw.length ? `일지 충 해(${clashSw.map(s => s.yr + '년').join(', ')})에는 이동·관계·거처의 변화가 크니 중요한 약속은 두 번 확인하세요.` : '일지 충이 겹치는 해는 없습니다.'} 별자리 ${L(zodiac.name)}(${L(zodiac.ruler)}) — ${L(zodiac.trait)}`,
      `Ties and benefactors move ${loveSw.length ? 'in ' + loveSw.map(s => `${s.yr} (${godName(s.gs)})`).join(', ') : 'through trust you build yourself — no standout benefactor year'}. ${clashSw.length ? `In the day-branch clash years (${clashSw.map(s => s.yr).join(', ')}) travel, ties and residence shift more — confirm important promises twice.` : 'No day-branch clash year appears.'} Zodiac ${L(zodiac.name)} (${L(zodiac.ruler)}) — ${L(zodiac.trait)}`
    ),
    list: [
      `<li><b>${T('귀인 세운', 'Benefactor years')}</b> ${loveSw.length ? loveSw.map(s => `${s.yr} ${s.score}${T('점', '')}`).join(' · ') : T('없음', 'none')}</li>`,
      `<li><b>${T('일지 충 해', 'Day-clash years')}</b> ${clashSw.length ? clashSw.map(s => yrLabel(s.yr)).join(' · ') : T('없음', 'none')}</li>`,
      `<li><b>${T('대운 전환', 'Luck-cycle turn')}</b> ${nextDu ? `${yrLabel(nextDu.yr0)} ${STEMS[nextDu.stem]}${BR[nextDu.br]} (${godName(nextDu.godStem)}·${godName(nextDu.godBr)})` : T('현재 대운 유지', 'stay in the current cycle')}</li>`
    ]
  };

  const pv = [];
  pv.push(`<li><b>${T('최고 변곡점', 'Peak turn')}</b> ${yrLabel(bestSw.yr)} ${bestSw.score}${T('점', '')} · ${escapeHtml(godName(bestSw.gs))} — ${escapeHtml(L(yearTone(bestSw.score)))}</li>`);
  pv.push(`<li><b>${T('최저 변곡점', 'Low turn')}</b> ${yrLabel(lowSw.yr)} ${lowSw.score}${T('점', '')} · ${escapeHtml(godName(lowSw.gs))} — ${escapeHtml(L(yearTone(lowSw.score)))}</li>`);
  pv.push(`<li><b>${T('일지 충', 'Day clash')}</b> ${clashSw.length ? clashSw.map(s => yrLabel(s.yr)).join(' · ') : T('없음', 'none')}</li>`);
  pv.push(`<li><b>${T('현재 대운', 'Current cycle')}</b> ${curDu.yr0}~${curDu.yr1} ${STEMS[curDu.stem]}${BR[curDu.br]} (${godName(curDu.godStem)}·${godName(curDu.godBr)})</li>`);
  const notes = {
    kind: 'notes',
    small: T(`변곡점 ${bestSw.yr} · ${lowSw.yr}`, `turns ${bestSw.yr} · ${lowSw.yr}`),
    body: T(
      `5개년의 핵심 변곡점은 ${bestSw.yr}년(최고 ${bestSw.score}점)과 ${lowSw.yr}년(최저 ${lowSw.score}점)입니다. ${clashSw.length ? `${clashSw.map(s => s.yr + '년').join('·')}은 일지 충으로 변동성이 큰 해입니다.` : ''} ${nextDu ? `대운은 ${nextDu.yr0}년 ${godName(nextDu.godStem)}·${godName(nextDu.godBr)}로 넘어갑니다.` : ''}`,
      `The key turns across the five years are ${bestSw.yr} (peak ${bestSw.score}) and ${lowSw.yr} (low ${lowSw.score}). ${clashSw.length ? `${clashSw.map(s => s.yr).join(', ')} are high-volatility day-clash years. ` : ''}${nextDu ? `The luck cycle turns in ${nextDu.yr0} to ${godName(nextDu.godStem)} · ${godName(nextDu.godBr)}.` : ''}`
    ),
    list: pv.join('')
  };
  return [wealth, relation, notes];
}

function buildAnnualStrategy(d) {
  return d.saju.sewoon.map(sw => {
    const tone = yearTone(sw.score);
    const parts = [L(GOD_THEME[sw.gs])];
    if (sw.clash) parts.push(T('일지 충이 겹쳐 이동·계약·관계 변화가 크니 서류와 약속을 두 번 확인하세요.', 'A day-branch clash brings big shifts in travel, contracts and ties — double-check papers and promises.'));
    if (sw.elGood) parts.push(T('용신 기운이 들어 회복·확장에 유리합니다.', 'Yong energy enters — favourable for recovery and expansion.'));
    if (sw.score >= 76) parts.push(T('점수가 높은 확장기 — 실행을 몰아넣기 좋은 해입니다.', 'A high-scoring expansion year — a good year to push execution.'));
    else if (sw.score < 56) parts.push(T('점수가 낮은 조정기 — 고정비와 확장을 한 박자 늦추세요.', 'A low-scoring adjustment year — hold back fixed costs and expansion one beat.'));
    return { yr: sw.yr, gz: STEMS[sw.ys] + BR[sw.yb], gs: sw.gs, score: sw.score, tone, text: parts.join(' ') };
  });
}
function buildRoadmap(d) {
  return d.saju.sewoon.map(sw => {
    const mo = computeMonthly(d.saju, sw.yr, 0);
    const sorted = [...mo].sort((a, b) => b.score - a.score);
    const top = sorted.slice(0, 2).sort((a, b) => a.mo - b.mo);
    const low = sorted[sorted.length - 1];
    const topTxt = top.map(m => monthMoLabel(m.mo)).join(' · ');
    const lowTxt = monthMoLabel(low.mo);
    const head = godThemeShort(sw.gs, true);
    const strategy = T(
      `${head} — 기회 달 ${topTxt}에 실행·계약·제안을 몰고, ${lowTxt}${sw.clash ? '과 일지 충 구간' : ''}에는 큰 지출·보증·확장을 보류하세요.`,
      `${head} — concentrate launches, contracts and proposals in ${topTxt}, and hold big spending, guarantees and expansion in ${lowTxt}${sw.clash ? ' and around the day-branch clash' : ''}.`
    );
    return { yr: sw.yr, gz: STEMS[sw.ys] + BR[sw.yb], gs: sw.gs, score: sw.score, tone: yearTone(sw.score), strategy };
  });
}

/* ---------- Wisdom (Bible + Four Books & Five Classics) ---------- */
function wisdomFullHtml(w) {
  const item = it => `<div class="wisdom-item">
      <div class="wisdom-item-head"><strong>${escapeHtml(L(it.book))}</strong><span>${escapeHtml(L(it.ref))}</span></div>
      <p class="wisdom-quote">“${escapeHtml(L(it.quote))}”</p>
      <p class="wisdom-note">${escapeHtml(L(it.note))}</p>
    </div>`;
  return `<div class="wisdom-bible">
      <div class="wisdom-item-head"><strong>${T('성경', 'Bible')}</strong><span>${escapeHtml(L(w.bibleRef))}</span></div>
      <p class="wisdom-quote">“${escapeHtml(L(w.bible))}”</p>
      <p class="wisdom-note">${escapeHtml(L(w.bibleNote))}</p>
    </div>
    <div class="wisdom-sub">${T('사서삼경 — 논어 · 맹자 · 대학 · 중용', 'Four Books — Analects · Mencius · Great Learning · Mean')}</div>
    ${w.sishu.map(item).join('')}
    <div class="wisdom-sub">${T('오경 한 구절', 'One line from the Five Classics')}</div>
    ${item(w.extra)}`;
}
function wisdomSectionHtml(w) {
  const full = L(w.bible);
  const cut = lang === 'ko' ? 24 : 46;
  const teaser = T(
    `${L(w.bibleRef)} — “${full.slice(0, cut)}…”`,
    `${L(w.bibleRef)} — “${full.slice(0, cut)}…”`
  );
  const teaserHtml = `<div class="wisdom-teaser"><span class="wt-tag">${T('맛보기 1줄', 'One-line preview')}</span><p class="wt-line">${escapeHtml(teaser)}</p></div>`;
  if (ownerUnlocked || paidActive) {
    return `<div class="wisdom-full">${teaserHtml}${wisdomFullHtml(w)}</div>`;
  }
  return `${teaserHtml}
    <div class="paywall-box wisdom-lock">
      <div class="paywall-blur" aria-hidden="true">${wisdomFullHtml(w)}</div>
      <div class="paywall-overlay">
        <h4>${T('성경 · 사서삼경 조언 전체', 'Full Bible & classics advice')}</h4>
        <p>${T('성경 구절 전문 + 논어·맹자·대학·중용 + 시경·서경·역경 1구절 해설', 'Full Bible verse + Analects, Mencius, Great Learning, Mean + one line from Songs, Documents or I Ching')}</p>
        <p class="wisdom-unlock-line"><strong>${T('1,900원 결제 시 전체 열람', '$1.99 to unlock full advice')}</strong></p>
        <button type="button" class="paywall-btn" data-open-paywall>${T('유료 결제하고 전체 보기', 'Unlock the full advice')}</button>
      </div>
    </div>`;
}

/* ---------- Grand Synthesis (paid module) ---------- */
function buildGrand(d) {
  const { name, dm, zodiac, mStr, mInfo, nameInfo, picked, faceFeatures, palmFeatures, faceUploaded, palmUploaded, saju, aiOut, topic, moneyScore, loveScore, careerScore, monthly } = d;
  const yongEl = saju.yongEl;
  const yongName = L(EL_META[yongEl].name);
  const yongShort = T(EL_META[yongEl].ko.short, EL_META[yongEl].en.short);
  const yongYong = L(EL_META[yongEl].yong);
  const swNext = saju.sewoon[1] || saju.sewoon[0];
  const sortedMo = [...monthly].sort((a, b) => b.score - a.score);
  const topMonths = sortedMo.slice(0, 3).sort((a, b) => a.mo - b.mo);
  const topMonth = sortedMo[0];
  const lowMonth = sortedMo[sortedMo.length - 1];
  const bestSw = [...saju.sewoon].sort((a, b) => b.score - a.score)[0];
  const lowSw = [...saju.sewoon].sort((a, b) => a.score - b.score)[0];
  const clashYears = saju.sewoon.filter(s => s.clash).map(s => s.yr);
  const curDu = saju.daeun.find(x => x.current) || saju.daeun[0];
  const nextDu = saju.daeun.find(x => x.yr0 > curDu.yr1) || null;
  const hasFace = faceFeatures.length > 0, hasPalm = palmFeatures.length > 0;
  const faceTop = hasFace ? L(faceFeatures[0].name) : '';
  const palmTop = hasPalm ? L(palmFeatures[0].name) : '';
  const fpState = facePalmState(d);
  const axis = axisInfoOf(d);
  const fpListKo = [hasFace ? `관상 ‘${faceTop}’` : '', hasPalm ? `손금 ‘${palmTop}’` : ''].filter(Boolean).join(' · ');
  const fpListEn = [hasFace ? `face ‘${faceTop}’` : '', hasPalm ? `palm ‘${palmTop}’` : ''].filter(Boolean).join(' · ');
  const tarotNames = picked.map(p => lang === 'ko' ? `「${p.card.ko.name}」` : '“' + p.card.en.name + '”').join(' → ');
  const tarotName = p => lang === 'ko' ? `「${p.card.ko.name}」` : '“' + p.card.en.name + '”';
  const tarotLast = tarotName(picked[2]);
  const themeShort = godThemeShort(swNext.gs, false);
  const dayBrTxt = lang === 'ko' ? `${BR[saju.dayBr]}(${BR_KR[saju.dayBr]})` : BR[saju.dayBr];
  const relText = saju.rels.length ? saju.rels.map(r => L(r)).join(', ') : T('특이한 충합 없음', 'no notable clash or combination');
  const topMonthLabels = topMonths.map(m => monthMoLabel(m.mo)).join(' · ');
  const godMonths = gods => monthly.filter(m => gods.includes(m.gs) || gods.includes(m.gb)).sort((a, b) => b.score - a.score).slice(0, 3).sort((a, b) => a.mo - b.mo);
  const benefMonths = godMonths(['정인', '편인', '정관']);
  const w = WISDOM[topic] || WISDOM.general;
  const elArr = Object.entries(saju.elCount).sort((a, b) => b[1] - a[1]);
  const topEl = elArr[0], lowEl = elArr[elArr.length - 1];

  const line1KoAxes = [
    `<strong>${escapeHtml(name)}</strong>님은 <strong>${escapeHtml(L(dm.name))}</strong>(${escapeHtml(L(dm.tag))}) 일간`,
    `<strong>${escapeHtml(L(zodiac.name))}</strong>(${escapeHtml(L(zodiac.el))})`,
    `<strong>${mStr}</strong>`,
    nameInfo ? `이름 ‘${escapeHtml(nameInfo.clean)}’ ${nameInfo.yongShort} 기운` : '',
    `타로 ${tarotNames}`,
    hasFace ? `관상 ‘${escapeHtml(faceTop)}’` : '',
    hasPalm ? `손금 ‘${escapeHtml(palmTop)}’` : ''
  ].filter(Boolean);
  const line1EnAxes = [
    `<strong>${escapeHtml(name)}</strong> is a <strong>${escapeHtml(L(dm.name))}</strong> (${escapeHtml(L(dm.tag))}) day master`,
    `<strong>${escapeHtml(L(zodiac.name))}</strong> (${escapeHtml(L(zodiac.el))})`,
    `<strong>${mStr}</strong>`,
    nameInfo ? `name ‘${escapeHtml(nameInfo.clean)}’ ${nameInfo.yongShort} energy` : '',
    `tarot ${tarotNames}`,
    hasFace ? `face ‘${escapeHtml(faceTop)}’` : '',
    hasPalm ? `palm ‘${escapeHtml(palmTop)}’` : ''
  ].filter(Boolean);
  const line1 = lang === 'ko'
    ? `${line1KoAxes.join(' × ')} — <strong>${axis.count}개 축이 ${escapeHtml(yongName)} 한 점에서 교차</strong>합니다.`
    : `${line1EnAxes.join(' × ')} — <strong>${axis.count} lenses meet at one point: ${escapeHtml(yongName)}</strong>.`;
  const line2 = lang === 'ko'
    ? `<strong>${swNext.yr} ${STEMS[swNext.ys]}${BR[swNext.yb]} ${godName(swNext.gs)} 세운(${swNext.score}점)</strong>이 ${tarotLast}의 방향과 겹쳐 — ${escapeHtml(themeShort)}${swNext.clash ? ' (일지 충이 겹쳐 순서를 정해 움직이는 것이 핵심)' : ''}. 정밀 교차 예측 5개 모듈과 3,000자 총평이 아래 프리미엄 구간에서 열립니다.`
    : `The <strong>${swNext.yr} ${STEMS[swNext.ys]}${BR[swNext.yb]} ${godName(swNext.gs)} year pillar (${swNext.score})</strong> overlaps the direction of ${tarotLast} — ${escapeHtml(themeShort)}${swNext.clash ? ' (with a day-branch clash, the order of moves is what matters)' : ''}. Five crossed prediction modules and a 3,000-character synthesis open in the premium section below.`;

  const moneyMove = {
    wood: T('작게 시작해 배우고 콘텐츠·권한으로 키우는 방식', 'starting small, learning, and growing through content and rights'),
    fire: T('드러내고 브랜딩해 단가를 올리는 방식', 'showing up, branding and raising your price'),
    earth: T('기반·루틴·고정비를 정리해 현금을 남기는 방식', 'tidying the base, routines and fixed costs to leave cash'),
    metal: T('선택과 집중, 계약·정산으로 수익화하는 방식', 'focusing, and monetising through contracts and settlement'),
    water: T('유동성을 지키고 흐름을 타 우회하는 방식', 'keeping liquidity and detouring with the flow')
  }[yongEl];
  const avoidDeal = {
    wood: T('지인 보증·설명 없는 지분 투자', 'guarantees for friends and unexplained equity stakes'),
    fire: T('과열된 유행성 단기 베팅·무이자 대여', 'overheated fad bets and interest-free loans'),
    earth: T('고정비가 큰 확장·장기 임대 계약', 'high-fixed-cost expansion and long leases'),
    metal: T('구두 약속·계약서 없는 거래', 'verbal promises and deals without a contract'),
    water: T('묶이는 장기 자금·확정 없는 공동투자', 'locked-up long-term money and undefined joint investments')
  }[yongEl];

  const benLabel = benefMonths.length ? benefMonths.map(m => monthMoLabel(m.mo)).join(' · ') : T('뚜렷한 달 없음', 'none standout');
  const c1 = picked[0], c2 = picked[1], c3 = picked[2];
  const risk3 = saju.sewoon.filter(s => s.yr >= 2027 && s.yr <= 2029);
  const risk3Text = risk3.map(s => `${s.yr}(${s.score}${s.clash ? '·' + T('충', 'clash') : ''})`).join(' · ');

  const items = [
    {
      title: T('① 재물·기회 교차 시그널', '① Wealth & opportunity cross-signal'),
      desc: T(`‘${yongShort}’ 용신 × 재물 ${moneyScore}점${hasFace ? ` × 관상 ‘${faceTop}’` : ''}${hasPalm ? ` × 손금 ‘${palmTop}’` : ''} × 타로 ‘${c1.card.ko.name}’ — 수입이 열리는 달과 피해야 할 거래 유형`,
        `‘${yongShort}’ yong × wealth score ${moneyScore}${hasFace ? ` × face ‘${faceTop}’` : ''}${hasPalm ? ` × palm ‘${palmTop}’` : ''} × tarot ‘${c1.card.en.name}’ — the months income opens and deal types to avoid`),
      full: T(
        `용신 ${yongName}이 재물의 축이고 자산·소득 점수는 ${moneyScore}점입니다. ${yongYong}에 시간과 돈을 먼저 배분할 때 수입으로 가장 빨리 돌아옵니다. 이번 해 기회 달은 ${topMonthLabels}이고, ${monthMoLabel(lowMonth.mo)}${clashYears.length ? '과 일지 충 해(' + clashYears.join('·') + ')' : ''}에는 큰 지출·보증·신규 고정비를 한 박자 늦추세요. 타로 1번 ${tarotName(c1)}(${c1.rev ? T('역방향', 'reversed') : T('정방향', 'upright')}) — ${L(c1.rev ? c1.card.rev : c1.card.up)} ${fpListKo ? `${fpListKo} 조합은 ${moneyMove}.` : `관상·손금 데이터가 아직 없어 사주·타로 축 기준으로 보면, 수입 방식은 ${moneyMove}입니다.`} 피할 거래: ${avoidDeal}.`,
        `Yong element ${yongName} is the axis of your wealth and the wealth score is ${moneyScore}. Money returns fastest when time and funds go first to ${yongYong}. The opportunity months this year are ${topMonthLabels}; delay big spending, guarantees and new fixed costs one beat in ${monthMoLabel(lowMonth.mo)}${clashYears.length ? ' and the day-clash years (' + clashYears.join(', ') + ')' : ''}. Tarot 1 ${tarotName(c1)} (${c1.rev ? 'reversed' : 'upright'}) — ${L(c1.rev ? c1.card.rev : c1.card.up)} ${fpListEn ? `The ${fpListEn} mix favours ${moneyMove}.` : `With no face or palm data yet, read from the saju and tarot axes the income approach is ${moneyMove}.`} Deal types to avoid: ${avoidDeal}.`
      )
    },
    {
      title: T('② 인연·귀인·파트너십 타이밍', '② Ties, benefactors & partnership timing'),
      desc: T(`${L(zodiac.name)}의 지배성 ${L(zodiac.ruler)} × 일지 ${dayBrTxt} × 타로 ‘${c2.card.ko.name}’ — 귀인이 들어오는 시기와 거리를 둘 관계`,
        `Ruler ${L(zodiac.ruler)} of ${L(zodiac.name)} × day branch ${dayBrTxt} × tarot ‘${c2.card.en.name}’ — when benefactors arrive and which ties to keep at a distance`),
      full: T(
        `${L(zodiac.name)}의 지배성 ${L(zodiac.ruler)}과 일지 ${dayBrTxt}, ${mStr}(${L(mInfo.title)})의 결이 인연의 축입니다. 인연·관계 점수는 ${loveScore}점이며 ${L(mInfo.love)}. 귀인이 움직이는 달은 ${benLabel}이니 먼저 연락하고 제안하세요. 타로 2번 ${tarotName(c2)}(${c2.rev ? T('역방향', 'reversed') : T('정방향', 'upright')}) — ${L(c2.rev ? c2.card.rev : c2.card.up)} ${c2.rev ? T('조급하게 관계를 확정하지 말고 거리를 두며 신뢰를 검증하세요.', 'Do not lock the relationship in yet; keep a distance and verify trust.') : T('한 번의 깊은 대화로 신뢰를 굳히세요.', 'Seal trust with one deep conversation.')} 거리를 둘 관계: 감정 소비가 크고 약속을 자주 어기는 관계${clashYears.length ? ', 그리고 ' + clashYears[0] + '년 충 구간의 급한 동업 제안' : ''}.`,
        `The ruler ${L(zodiac.ruler)} of ${L(zodiac.name)}, your day branch ${dayBrTxt} and ${mStr} (${L(mInfo.title)}) form the axis of your ties. The relationship score is ${loveScore} and ${L(mInfo.love)}. Benefactors move in ${benLabel} — reach out and propose first. Tarot 2 ${tarotName(c2)} (${c2.rev ? 'reversed' : 'upright'}) — ${L(c2.rev ? c2.card.rev : c2.card.up)} ${c2.rev ? 'Do not lock the relationship in yet; keep a distance and verify trust.' : 'Seal trust with one deep conversation.'} Keep at a distance: ties that drain emotion and break promises${clashYears.length ? ', and rushed partnership offers in the ' + clashYears[0] + ' clash window' : ''}.`
      )
    },
    {
      title: T('③ 2027~2029 전환·리스크 경고', '③ 2027–2029 turning & risk warnings'),
      desc: T(`세운 ${risk3Text} 중 충·압박이 겹치는 해를 피해 움직이는 순서${clashYears.length ? ` — 충 해: ${clashYears.join(', ')}` : ''}`,
        `Year pillars ${risk3Text} — the order of moves that avoids clash and pressure years${clashYears.length ? ` — clash years: ${clashYears.join(', ')}` : ''}`),
      full: T(
        `2026년 ${saju.sewoon[0].score}점 → 2027년 ${saju.sewoon[1].score}점 → 2028년 ${saju.sewoon[2].score}점 → 2029년 ${saju.sewoon[3].score}점 → 2030년 ${saju.sewoon[4].score}점 흐름입니다. 최고점은 ${bestSw.yr}년(${bestSw.score}점 · ${godName(bestSw.gs)}), 최저점은 ${lowSw.yr}년(${lowSw.score}점 · ${godName(lowSw.gs)})입니다. 2027~2029 세운은 ${risk3Text}이며, ${clashYears.length ? `${clashYears.join('·')}년은 일지 충이 들어 이동·관계·거처·계약에 변동 신호가 강하니 중요한 계약은 한 달 여유를 두고 서명하세요.` : '일지 충이 겹치는 해는 없지만 점수가 낮은 해에 압박이 몰리니 무리한 확장을 피하세요.'} 대운은 ${curDu.yr0}~${curDu.yr1} ${godName(curDu.godStem)}·${godName(curDu.godBr)} 흐름${nextDu ? `이고 ${nextDu.yr0}년 ${godName(nextDu.godStem)}·${godName(nextDu.godBr)} 대운으로 넘어갑니다` : '입니다'}. 순서 처방: ${bestSw.yr}년에 승부수를, ${lowSw.yr}년에는 현금·건강·관계 회복에 집중하세요.`,
        `The flow runs 2026 ${saju.sewoon[0].score} → 2027 ${saju.sewoon[1].score} → 2028 ${saju.sewoon[2].score} → 2029 ${saju.sewoon[3].score} → 2030 ${saju.sewoon[4].score}. The peak is ${bestSw.yr} (${bestSw.score}, ${godName(bestSw.gs)}) and the low is ${lowSw.yr} (${lowSw.score}, ${godName(lowSw.gs)}). The 2027–2029 pillars are ${risk3Text}; ${clashYears.length ? `the ${clashYears.join(', ')} clash years strongly signal shifts in travel, ties, residence and contracts — sign important deals with a month of margin.` : 'no clash year falls here, but pressure gathers in low-scoring years — avoid over-expansion.'} The luck cycle runs ${curDu.yr0}–${curDu.yr1} as ${godName(curDu.godStem)} · ${godName(curDu.godBr)}${nextDu ? ` and turns in ${nextDu.yr0} to ${godName(nextDu.godStem)} · ${godName(nextDu.godBr)}` : ''}. Order of play: bet big in ${bestSw.yr}, and focus on cash, health and relationships in ${lowSw.yr}.`
      )
    },
    {
      title: T('④ AI 시대 레버리지 & 인생 행동 처방', '④ AI-era leverage & life-action prescription'),
      desc: T(`레버리지 ${aiOut.leverage}점 · 대체 노출 ${aiOut.replaceRisk}점 — ${mStr} × ${L(dm.name)} 기준 2027~2030 실행 처방`,
        `Leverage ${aiOut.leverage} · replacement exposure ${aiOut.replaceRisk} — 2027–2030 action prescription for ${mStr} × ${L(dm.name)}`),
      full: T(
        `AI 레버리지 ${aiOut.leverage}점 · 단순 반복 대체 노출 ${aiOut.replaceRisk}점입니다. 예상 포지션은 ‘${aiOut.role}’이고 돈이 남는 방식은 ${aiOut.best}입니다. AI에 넘길 일: ${aiOut.handoff}. 2027~2030 생존 전략: ${aiOut.move}. ${mStr}의 강점(${L(mInfo.title)})과 ${yongShort} 기운(${yongYong})을 묶어 반복 업무는 자동화하고, 최종 판단·신뢰·계약에 시간을 남기세요.`,
        `AI leverage ${aiOut.leverage} · routine-replacement exposure ${aiOut.replaceRisk}. Your likely position is ‘${aiOut.role}’, and money is left through ${aiOut.best}. Hand off to AI: ${aiOut.handoff}. 2027–2030 strategy: ${aiOut.move}. Tie your ${mStr} strength (${L(mInfo.title)}) to ${yongShort} energy (${yongYong}): automate repetitive work and keep time for final judgement, trust and contracts.`
      )
    },
    {
      title: T('⑤ 성경·사서삼경 결론 조언', '⑤ Concluding advice from the Bible & classics'),
      desc: T(`${topicLabel(topic)} 주제 × ${L(w.bibleRef)} · ${L(w.classicRef)} — 지금 결정에 적용할 실천 결론`,
        `${topicLabel(topic)} × ${L(w.bibleRef)} · ${L(w.classicRef)} — a practical conclusion for the decision in front of you`),
      full: T(
        `${topicLabel(topic)} 주제에 맞춰 성경 ${L(w.bibleRef)} — “${L(w.bible)}” ${L(w.bibleNote)} 사서삼경으로는 ${L(w.classicRef)} — “${L(w.classic)}” ${L(w.classicNote)} 여기에 ${L(w.extra.book)} ${L(w.extra.ref)}의 “${L(w.extra.quote)}”가 더해집니다. 실천 결론: 오늘 결정 앞에서 이 한 문장을 기준으로 삼고, 나머지는 기록으로 검증하세요.`,
        `For the ${topicLabel(topic)} theme, the Bible says (${L(w.bibleRef)}): “${L(w.bible)}” ${L(w.bibleNote)} From the classics (${L(w.classicRef)}): “${L(w.classic)}” ${L(w.classicNote)} Add ${L(w.extra.book)} ${L(w.extra.ref)}: “${L(w.extra.quote)}”. Practical conclusion: hold this one sentence as your standard for today’s decision and verify the rest with records.`
      )
    }
  ];

  const p1 = T(
    `${escapeHtml(name)}님의 ${L(dm.name)} 일간, ${L(zodiac.name)} ${L(zodiac.el)}, ${mStr}${nameInfo ? `, ‘${escapeHtml(nameInfo.clean)}’의 이름 기운` : ''}, 타로 ${tarotNames}${hasFace ? `, 관상 ‘${escapeHtml(faceTop)}’` : ''}${hasPalm ? `, 손금 ‘${escapeHtml(palmTop)}’` : ''} — 이 ${axis.count}개 축이 ${yongName} 기운에서 만납니다. 이 교차점은 ${swNext.yr}년 ${STEMS[swNext.ys]}${BR[swNext.yb]} 세운이 들어올 때 가장 크게 열립니다.`,
    `${escapeHtml(name)}’s ${L(dm.name)} day master, ${L(zodiac.name)} ${L(zodiac.el)}, ${mStr}${nameInfo ? `, the name energy of ‘${escapeHtml(nameInfo.clean)}’` : ''}, tarot ${tarotNames}${hasFace ? `, face ‘${escapeHtml(faceTop)}’` : ''}${hasPalm ? `, palm ‘${escapeHtml(palmTop)}’` : ''} — these ${axis.count} lenses meet at the ${yongName} element. That crossing opens widest as the ${swNext.yr} ${STEMS[swNext.ys]}${BR[swNext.yb]} year pillar arrives.`
  );
  const p2 = T(
    `재물은 ${moneyScore}점 축과 ${tarotName(c1)} 카드가 같은 방향을 가리키며, ${topMonth.mo}월과 ${swNext.yr}년 상반기에 확장 신호가 집중됩니다. 반대로 ${lowMonth.mo}월과${clashYears.length ? ' 일지 충이 겹치는 ' + clashYears.join('·') + '년에는' : ' 압박이 들어오는 해에는'} 큰 계약·고정비 확장을 한 박자 늦추는 편이 안전합니다. 인연은 ${L(zodiac.ruler)} 지배의 ${L(zodiac.name)} 기질상 ${L(dm.tag)}인 당신의 강점을 알아보는 소수와의 깊은 연결이 핵심입니다.`,
    `Wealth turns on the ${moneyScore}-point axis and the ${tarotName(c1)} card pointing the same way, with expansion signals concentrated in ${MONTH_SHORT_EN[topMonth.mo - 1]} and the first half of ${swNext.yr}. For caution, hold back big contracts and fixed-cost expansion one beat in ${MONTH_SHORT_EN[lowMonth.mo - 1]}${clashYears.length ? ' and in the clash years ' + clashYears.join('/') : ''}. In ties, the ${L(zodiac.ruler)}-ruled ${L(zodiac.name)} nature points to a few deep connections that recognise your ${L(dm.tag)} strength.`
  );
  const p3 = T(
    `2027~2029년은 ${risk3Text} 흐름으로, ${aiOut.move} AI 시대에는 ‘${aiOut.role}’ 포지션(레버리지 ${aiOut.leverage}점)과 ${L(w.bibleRef)}·${L(w.classicRef)}의 결론을 실행 순서로 옮기는 것이 핵심입니다.`,
    `Across 2027–2029 (${risk3Text}), ${aiOut.move} In the AI era, the key is turning the ‘${aiOut.role}’ position (leverage ${aiOut.leverage}) and the conclusion of ${L(w.bibleRef)} · ${L(w.classicRef)} into an order of action.`
  );
  const p4 = T(
    `사주 구조를 보면 일간은 ${L(dm.name)}(${L(dm.tag)})이고 원국은 ${L(STRENGTH_LABEL[saju.strengthKey])}입니다. 오행 분포는 ${elArr.map(([k, v]) => `${L(EL_META[k].short)} ${v}개`).join(' · ')}로 ${L(EL_META[topEl[0]].name)}이 가장 강하고 ${L(EL_META[lowEl[0]].name)}이 가장 약합니다. 합충형은 ${relText}. 그래서 용신은 ${yongName} — ${yongYong}으로 잡습니다.`,
    `Looking at the chart: the day master is ${L(dm.name)} (${L(dm.tag)}) and the chart is ${L(STRENGTH_LABEL[saju.strengthKey])}. The element counts are ${elArr.map(([k, v]) => `${L(EL_META[k].short)} ${v}`).join(' · ')}, strongest in ${L(EL_META[topEl[0]].name)} and weakest in ${L(EL_META[lowEl[0]].name)}. Relations: ${relText}. The yong element is therefore ${yongName} — ${yongYong}.`
  );
  const p5 = T(
    `대운은 ${saju.forward ? '순행' : '역행'}으로 흐르며 현재는 ${curDu.yr0}~${curDu.yr1} ${STEMS[curDu.stem]}${BR[curDu.br]}(${godName(curDu.godStem)}·${godName(curDu.godBr)}) 대운입니다. ${godDesc(curDu.godStem)}${nextDu ? ` 다음 대운 ${nextDu.yr0}~${nextDu.yr1} ${STEMS[nextDu.stem]}${BR[nextDu.br]}(${godName(nextDu.godStem)}·${godName(nextDu.godBr)})는 ${godDesc(nextDu.godStem)} — 전환점을 6개월 전부터 준비하세요.` : ''}`,
    `The luck cycle flows ${saju.forward ? 'forward' : 'reverse'}; now it is ${curDu.yr0}–${curDu.yr1} ${STEMS[curDu.stem]}${BR[curDu.br]} (${godName(curDu.godStem)} · ${godName(curDu.godBr)}). ${godDesc(curDu.godStem)}${nextDu ? ` The next cycle ${nextDu.yr0}–${nextDu.yr1} ${STEMS[nextDu.stem]}${BR[nextDu.br]} (${godName(nextDu.godStem)} · ${godName(nextDu.godBr)}) is ${godDesc(nextDu.godStem)} — prepare the turn six months ahead.` : ''}`
  );
  const revWord = p => p.rev ? T('역방향', 'reversed') : T('정방향', 'upright');
  const p6 = T(
    `타로 3장은 ${rolesOf(3).join(' / ')} ${tarotName(c1)}(${revWord(c1)}), ${tarotName(c2)}(${revWord(c2)}), ${tarotName(c3)}(${revWord(c3)})입니다. ${L(c1.rev ? c1.card.rev : c1.card.up)} ${L(c2.rev ? c2.card.rev : c2.card.up)} ${L(c3.rev ? c3.card.rev : c3.card.up)}`,
    `The three tarot cards are ${rolesOf(3).join(' / ')}: ${tarotName(c1)} (${revWord(c1)}), ${tarotName(c2)} (${revWord(c2)}), ${tarotName(c3)} (${revWord(c3)}). ${L(c1.rev ? c1.card.rev : c1.card.up)} ${L(c2.rev ? c2.card.rev : c2.card.up)} ${L(c3.rev ? c3.card.rev : c3.card.up)}`
  );
  const p7 = T(
    `별자리 ${L(zodiac.name)}(${L(zodiac.el)}·${L(zodiac.ruler)})는 ${L(zodiac.trait)} MBTI ${mStr}(${L(mInfo.title)})의 수익 체질은 ${L(mInfo.money)}, 인연은 ${L(mInfo.love)}, 함정은 ${L(mInfo.trap)}.`,
    `Zodiac ${L(zodiac.name)} (${L(zodiac.el)} · ${L(zodiac.ruler)}): ${L(zodiac.trait)} MBTI ${mStr} (${L(mInfo.title)}) earns through ${L(mInfo.money)}; bonds: ${L(mInfo.love)}; trap: ${L(mInfo.trap)}.`
  );
  const featCount = faceFeatures.length + palmFeatures.length;
  const p8 = fpState === 'features'
    ? T(
      `${hasFace ? `관상은 ‘${escapeHtml(faceTop)}’ — ${L(faceFeatures[0].short)}` : ''} ${hasPalm ? `손금은 ‘${escapeHtml(palmTop)}’ — ${L(palmFeatures[0].short)}` : ''}${featCount > 1 ? ` AI가 판독한 특징은 모두 ${featCount}개로, 상위 특징이 같은 방향을 가리킬 때 해석의 신뢰도가 높아집니다.` : ''} ${hasFace && hasPalm ? '' : (hasFace ? '손금 사진은 아직 판독되지 않아 이번 교차에서 제외했습니다.' : '관상 사진은 아직 판독되지 않아 이번 교차에서 제외했습니다.')}`.replace(/\s+/g, ' ').trim(),
      `${hasFace ? `Face: ‘${escapeHtml(faceTop)}’ — ${L(faceFeatures[0].short)}` : ''} ${hasPalm ? `Palm: ‘${escapeHtml(palmTop)}’ — ${L(palmFeatures[0].short)}` : ''}${featCount > 1 ? ` ${featCount} traits were read by AI in all; the reading is stronger when the top traits point the same way.` : ''} ${hasFace && hasPalm ? '' : (hasFace ? 'No palm photo has been read yet, so the palm lens is left out of this crossing.' : 'No face photo has been read yet, so the face lens is left out of this crossing.')}`.replace(/\s+/g, ' ').trim()
    )
    : (fpState === 'photo'
      ? T('관상·손금 사진은 올라와 있지만 AI 자동 판독에서 뚜렷한 특징을 찾지 못해, 이번 해설에서는 관상·손금 축을 제외했습니다. 밝은 정면 사진으로 다시 올리면 자동으로 판독되어 해설에 반영됩니다.',
        'A face or palm photo was uploaded, but the AI reading could not find clear traits, so the face and palm lenses are left out of this reading. Upload a bright, straight-on photo again and it is read and reflected automatically.')
      : T('관상·손금 데이터가 아직 없어 이번 해설에서는 관상·손금 축을 제외했습니다. 1단계에서 사진을 올리면 AI가 관상·손금 특징을 자동으로 판독해 교차 해석이 정교해집니다.',
        'No face or palm data yet, so the face and palm lenses are left out of this reading. Upload a photo in step 1 and AI reads the face or palm traits automatically to sharpen the cross-reading.'));
  const p9 = nameInfo
    ? T(
      `이름 ‘${escapeHtml(nameInfo.clean)}’의 발음오행은 ${escapeHtml(nameInfo.flow)}로 조화 점수 ${nameInfo.score}점입니다. ${stripTags(nameInfo.summary)}`,
      `The sound elements of ‘${escapeHtml(nameInfo.clean)}’ read ${escapeHtml(nameInfo.flow)} with a harmony score of ${nameInfo.score}. ${stripTags(nameInfo.summary)}`
    )
    : T(
      '이름을 입력하지 않아 성명학은 생략했습니다. 한글 이름을 넣고 다시 보면 용신 보완 여부까지 교차해 보여 드립니다.',
      'No name was entered, so the name reading is skipped. Enter a Korean name and re-run to cross-check how it supports your yong element.'
    );
  const p10 = T(
    `실천 순서는 셋입니다. 첫째, ${yongYong}에 이번 주 1시간을 먼저 고정하세요. 둘째, ${L(mInfo.trap).split('→').pop().trim()}. 셋째, 타로 3번 ${tarotName(c3)} 기준으로 묵은 일 1개를 정리하세요. ${swNext.yr}년 ${STEMS[swNext.ys]}${BR[swNext.yb]} ${godName(swNext.gs)} 세운이 열리는 ${monthMoLabel(topMonth.mo)}에 이 계획을 다시 점검하면 좋습니다.`,
    `Three steps to act on: first, book one hour this week for ${yongYong}. Second, ${L(mInfo.trap).split('→').pop().trim()}. Third, clear one old task by the standard of tarot card 3 ${tarotName(c3)}. Review this plan again in ${monthMoLabel(topMonth.mo)}, when the ${swNext.yr} ${STEMS[swNext.ys]}${BR[swNext.yb]} ${godName(swNext.gs)} year pillar opens.`
  );

  function rolesOf(n) {
    return [Sget('s2.slot0'), Sget('s2.slot1'), Sget('s2.slot2')].slice(0, n);
  }

  return {
    line1, line2, items,
    p1, p2, p3,
    synthesis: [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10],
    roadmap: buildRoadmap(d)
  };
}
function dayBranchOf(saju) { return saju.dayBr; }

/* ---------- Report render ---------- */
function renderReport(d) {
  if (!window.__fateExtrasReady) { ensureExtras().then(function () { if (window.__fateExtrasReady) renderReport(d); }); return; }
  const { name, dateStr, timeVal, contextText, mStr, mInfo, saju, zodiac, dm, dmEl, today, monthly, past, aiOut, nameInfo, faceFeatures, palmFeatures, moneyScore, loveScore, careerScore } = d;
  const P = PRICING[lang];
  const timeLabel = timeLabelOf(timeVal);
  const grand = buildGrand(d);
  d.grand = grand;
  const axis = axisInfoOf(d);
  const fpState = facePalmState(d);
  if (readOwnerFlag()) ownerUnlocked = true;
  const fullUnlocked = ownerUnlocked || paidActive;

  const elArr = Object.entries(saju.elCount).sort((a, b) => b[1] - a[1]);
  const totalEl = elArr.reduce((s, [, v]) => s + v, 0) || 1;

  const pillarHtml = saju.pillars.map(item => {
    const label = L(PILLAR_LABEL[item.key]);
    if (!item.p) {
      return `<div class="pillar"><div class="pillar-top">${label}</div><div class="pillar-char" style="color:#a99f8d;">?</div><div class="pillar-god">${T('미입력', '—')}</div><div class="pillar-divider"></div><div class="pillar-char" style="color:#a99f8d;">?</div><div class="pillar-god">—</div></div>`;
    }
    const sGodRaw = tenGod(saju.dayStem, item.p.stem);
    const bGodRaw = tenGod(saju.dayStem, BR_MAIN_STEM[item.p.br]);
    const sGodLabel = item.isDay ? T('일간(나)', 'Day master') : godName(sGodRaw);
    const bGodLabel = godName(bGodRaw);
    return `<div class="pillar">
      <div class="pillar-top">${label}</div>
      <div class="pillar-char el-${STEM_EL[item.p.stem]}">${STEMS[item.p.stem]}</div>
      <div class="pillar-god">${lang === 'ko' ? `${STEMS_KR[item.p.stem]} · ${sGodLabel}` : sGodLabel}</div>
      <div class="pillar-divider"></div>
      <div class="pillar-char el-${BR_EL[item.p.br]}">${BR[item.p.br]}</div>
      <div class="pillar-god">${lang === 'ko' ? `${BR_KR[item.p.br]} · ${bGodLabel}` : bGodLabel}</div>
    </div>`;
  }).join('');

  const barsHtml = elArr.map(([k, v]) => {
    const pct = Math.round((v / totalEl) * 100);
    const nm = lang === 'ko' ? EL_META[k].ko.name : EL_META[k].en.short;
    return `<div class="elem-row"><strong>${nm}</strong><div class="elem-track"><div class="elem-fill" style="width:${Math.max(pct, v > 0 ? 12 : 3)}%;background:${EL_META[k].color};"></div></div><span style="text-align:right;font-weight:700;">${v}${T('개', '')}</span></div>`;
  }).join('');

  const relChips = saju.rels.length
    ? saju.rels.map(r => `<span class="chip ${r.cls}">${escapeHtml(L(r))}</span>`).join('')
    : `<span class="chip">${T('뚜렷한 충돌 없는 완만한 원국', 'A gentle chart without sharp clashes')}</span>`;

  const sewoonHtml = saju.sewoon.map(sw => {
    const cls = sw.score >= 76 ? 'peak' : (sw.score < 56 ? 'caution' : '');
    return `<div class="sw-col">
      <span class="sw-score">${sw.score}</span>
      <div class="sw-bar-wrap"><div class="sw-bar ${cls}" style="height:${sw.score}%;"></div></div>
      <span class="sw-yr">${sw.yr}</span>
      <span class="sw-gz">${STEMS[sw.ys]}${BR[sw.yb]}·${godName(sw.gs)}</span>
    </div>`;
  }).join('');

  const daeunHtml = saju.daeun.map(du => `
    <div class="daeun-item ${du.current ? 'current' : ''}">
      <div class="daeun-head">
        <span class="daeun-gz">${STEMS[du.stem]}${BR[du.br]}${lang === 'ko' ? ` (${STEMS_KR[du.stem]}${BR_KR[du.br]})` : ''}${du.current ? T(' · 현재', ' · current') : ''}</span>
        <span class="daeun-age">${du.yr0}–${du.yr1} (${lang === 'ko' ? `${du.a0}~${du.a1}세` : `age ${du.a0}–${du.a1}`})</span>
      </div>
      <div class="daeun-desc"><strong>${godName(du.godStem)} · ${godName(du.godBr)}</strong> — ${godDesc(du.godStem)}</div>
    </div>
  `).join('');

  const roles = [Sget('s2.slot0'), Sget('s2.slot1'), Sget('s2.slot2')];
  const tarotHtml = picked.map((p, i) => `
    <div class="tarot-mini">
      <div class="tarot-mini-top">
        <div class="tarot-mini-card">${tarotFrontSvg(p.card, p.rev)}</div>
        <div>
          <div class="tarot-mini-role">${escapeHtml(roles[i])}</div>
          <div class="tarot-mini-name">${escapeHtml(cardName(p.card))}</div>
          <div class="tarot-mini-orient">${lang === 'ko' ? `${p.card.ko.en} · ${p.rev ? '역방향' : '정방향'}` : (p.rev ? 'Reversed' : 'Upright')}</div>
        </div>
      </div>
      <p>${p.rev ? L(p.card.rev) : L(p.card.up)}</p>
    </div>
  `).join('');

  const checks = [
    T(`용신 보강: <strong>${L(EL_META[saju.yongEl].name)}</strong> — ${L(EL_META[saju.yongEl].yong)}에 이번 주 1시간 먼저 쓰기`,
      `Reinforce your yong element: <strong>${L(EL_META[saju.yongEl].name)}</strong> — give the first hour this week to ${L(EL_META[saju.yongEl].yong)}`),
    T(`${mStr} 함정 방지: ${escapeHtml(L(mInfo.trap).split('→').pop().trim())}`, `${mStr} trap check: ${escapeHtml(L(mInfo.trap).split('→').pop().trim())}`),
    T(`타로 결론 실천: 「${picked[2].card.ko.name}」 기준으로 묵은 일 1개 정리하기`, `Act on the final tarot card: clear one old task by the standard of “${picked[2].card.en.name}”`)
  ];

  const nowY = new Date().getFullYear();
  const nowM = new Date().getMonth() + 1;
  const swNow = saju.sewoon.find(s => s.yr === nowY) || saju.sewoon[0];
  const tone = yearTone(swNow.score);
  const isCautionGod = ['겁재', '편관', '상관'].includes(swNow.gs);
  const annualOpp = L(GOD_THEME[swNow.gs]);
  let annualCaution = swNow.clash
    ? T('일지 충이 겹쳐 이동·관계·거처의 변화가 크니 계약서와 약속을 두 번 확인하세요.', 'A day-branch clash brings big changes in travel, ties or residence — double-check contracts and promises.')
    : (isCautionGod
      ? T('압박·지출이 커지는 해이니 무리한 확장은 한 박자 늦추세요.', 'Pressure and spending grow; delay aggressive expansion by one beat.')
      : T('큰 승부보다 기반 다지기가 안전합니다. 무리한 확장은 다음 해로 미루세요.', 'Building the base is safer than a big bet; defer aggressive expansion to next year.'));
  if (swNow.elGood) annualCaution += ' ' + T('용신 기운이 들어와 회복·확장에 유리합니다.', 'Yong energy enters — favourable for recovery and expansion.');

  const top3 = [...monthly].sort((a, b) => b.score - a.score).slice(0, 3).sort((a, b) => a.mo - b.mo);
  const low2 = [...monthly].sort((a, b) => a.score - b.score).slice(0, 2).sort((a, b) => a.mo - b.mo);
  const monthChart = monthly.map(m => {
    const cls = m.score >= 76 ? 'peak' : (m.score < 56 ? 'caution' : '');
    return `<div class="mo-col ${m.isNow ? 'now' : ''}">
      <span class="mo-score">${m.score}</span>
      <div class="mo-bar-wrap"><div class="mo-bar ${cls} ${m.isNow ? 'now' : ''}" style="height:${m.score}%"></div></div>
      <span class="mo-label">${lang === 'ko' ? m.mo + '월' : MONTH_SHORT_EN[m.mo - 1]}</span>
    </div>`;
  }).join('');
  const moLabel = (mo) => lang === 'ko' ? `${mo}월` : MONTH_SHORT_EN[mo - 1];

  const pastHtml = past.length ? past.map(e => {
    const catCls = { money: 'cat-money', love: 'cat-love', doc: 'cat-doc', turn: 'cat-turn', health: 'cat-health', family: 'cat-family' }[e.cat];
    const basis = lang === 'ko'
      ? `세운 ${STEMS[e.ys]}${BR[e.yb]}(${e.gs}) · 대운 ${e.duGod ? `${STEMS[saju.daeun.find(x => x.godStem === e.duGod).stem]}${BR[saju.daeun.find(x => x.godStem === e.duGod).br]}(${e.duGod})` : '없음'}${e.clash ? ' · 일지 충' : ''}${e.xing ? ' · 형' : ''}${e.yearClash || e.monthClash ? ' · 가족궁 충' : ''}${e.elGood ? ' · 용신' : ''}${e.noble ? ' · 귀인' : ''}`
      : `Year ${STEMS[e.ys]}${BR[e.yb]} (${godName(e.gs)}) · luck ${e.duGod ? godName(e.duGod) : 'none'}${e.clash ? ' · day clash' : ''}${e.xing ? ' · punishment' : ''}${e.yearClash || e.monthClash ? ' · family-palace clash' : ''}${e.elGood ? ' · yong' : ''}${e.noble ? ' · benefactor' : ''}`;
    return `<div class="past-item">
      <div class="past-head"><span class="past-year">${e.yr}</span><span class="past-age">${lang === 'ko' ? `${e.age}세` : `age ${e.age}`} · ${STEMS[e.ys]}${BR[e.yb]}</span></div>
      <span class="past-cat ${catCls}">${escapeHtml(L(PAST_CATS[e.cat]))}</span>
      <p class="past-desc">${escapeHtml(pastDesc(e))}</p>
      <p class="past-basis">${escapeHtml(basis)}</p>
    </div>`;
  }).join('') : `<p class="past-note">${T('변곡점 후보를 계산할 만큼의 기간이 아직 짧습니다.', 'Not enough years yet to compute turning-point candidates.')}</p>`;

  const todayPillar = lang === 'ko'
    ? `${STEMS_KR[today.p.stem]}${BR_KR[today.p.br]}(${STEMS[today.p.stem]}${BR[today.p.br]})`
    : `${STEMS[today.p.stem]}${BR[today.p.br]}`;
  const todayDate = dateLabelOf(today.y, today.m, today.d);

  const faceSelCount = faceFeatures.length, palmSelCount = palmFeatures.length;
  const featCard = (f, side) => `<div class="fp-group">${escapeHtml(L(READING.groups[side][f.group]))}${f.hanja ? ' · ' + escapeHtml(f.hanja) : ''}</div>
    <div class="fp-name">${escapeHtml(L(f.name))}</div>
    <p class="fp-short">${escapeHtml(L(f.short))}</p>`;
  const fpEmptyNote = T('아직 관상·손금 특징이 없습니다. 1단계에서 사진을 올리면 AI가 특징을 자동으로 판독해 바로 반영합니다.', 'No face or palm traits yet. Upload a photo in step 1 and AI reads the traits automatically and applies them at once.');
  const facePreviewHtml = faceSelCount
    ? faceFeatures.slice(0, 4).map(f => featCard(f, 'face')).join('<hr style="border:none;border-top:1px solid #efe7d5;margin:8px 0;">') +
      (faceSelCount > 4 ? `<p class="feat-more-note">${T(`AI가 판독한 ${faceSelCount}개 중 상위 4개를 표시합니다.`, `Showing 4 of ${faceSelCount} traits read by AI.`)}</p>` : '')
    : `<p class="fp-short">${fpEmptyNote}</p>`;
  const palmPreviewHtml = palmSelCount
    ? palmFeatures.slice(0, 4).map(f => featCard(f, 'palm')).join('<hr style="border:none;border-top:1px solid #efe7d5;margin:8px 0;">') +
      (palmSelCount > 4 ? `<p class="feat-more-note">${T(`AI가 판독한 ${palmSelCount}개 중 상위 4개를 표시합니다.`, `Showing 4 of ${palmSelCount} traits read by AI.`)}</p>` : '')
    : `<p class="fp-short">${fpEmptyNote}</p>`;

  const faceTop = faceFeatures[0] ? L(faceFeatures[0].name) : '';
  const palmTop = palmFeatures[0] ? L(palmFeatures[0].name) : '';
  const fpNamesNow = [faceTop ? T(`관상 ‘${faceTop}’`, `face ‘${faceTop}’`) : '', palmTop ? T(`손금 ‘${palmTop}’`, `palm ‘${palmTop}’`) : ''].filter(Boolean);
  const fpChosenNote = fpNamesNow.length ? T(`AI가 자동 판독한 ${fpNamesNow.join(' · ')}을 전통 상법 DB와 대운·세운에 교차한 정밀 판독이 유료 리포트에서 열립니다.`, `A deep reading crossing the AI-read ${fpNamesNow.join(' · ')} against the traditional feature DB and your luck cycles opens in the paid report.`) : T('관상·손금 데이터가 아직 없어 지금은 교차 해석에서 제외했습니다. 1단계에서 사진을 올리면 AI가 특징을 자동으로 판독해 전통 상법 DB와 대운·세운을 교차한 정밀 판독이 열립니다.', 'No face or palm data yet, so this lens is left out of the cross-reading. Upload a photo in step 1 and AI reads the traits automatically, opening a deep reading against the traditional feature DB and your luck cycles.');
  const fpStateBody = fpState === 'features'
    ? `<div class="face-preview-grid">
      <div class="feat-preview-card">${facePreviewHtml}</div>
      <div class="feat-preview-card">${palmPreviewHtml}</div>
    </div>`
    : `<div class="fp-empty" id="fp-empty">
      <p class="fp-empty-msg">${escapeHtml(fpState === 'photo' ? L(S['gloss.photoMsg']) : L(S['gloss.noneMsg']))}</p>
      <button type="button" class="fp-empty-btn" data-goto-photo>${escapeHtml(L(S['gloss.addBtn']))}</button>
    </div>`;
  const hookItems = [
    { t: T('총체적 교차 해석 (Grand Synthesis)', 'Grand Synthesis cross-reading'),
      d: T(`${axis.labels.join(' × ')}, ${axis.count}개 축을 교차한 구체적 예측 5개 모듈`, `Five concrete prediction modules crossing ${axis.count} lenses: ${axis.labels.join(' × ')}`) },
    { t: T('삼정·오관·십이궁 비율 분석', 'Three zones · five officials · twelve palaces'),
      d: T('상·중·하정과 오관의 강약으로 초·중·말년 균형 해석', 'Early, middle and later-life balance read from classical proportions') },
    { t: T('손금 3대주선 + 보조선 판독', 'Three major lines + auxiliary lines'),
      d: T('생명·두뇌·감정선, 운명·태양·결혼선, 손의 구까지 16특징 정밀 판독', '16 traits incl. Life/Head/Heart, Fate, Sun, Marriage lines and mounts') },
    { t: T('대운 × 세운 3,000자 총평', '3,000-character synthesis of daeun × sewoon'),
      d: T('10년 대운과 세운·타로 3장을 교차한 심층 총평', 'Deep synthesis crossing 10-year cycles, annual pillars and 3 tarot cards') },
    { t: T('2026~2030 월별 행동 로드맵', '2026–2030 monthly action roadmap'),
      d: T('5개년 월별 행동 가이드와 주의 시점, 기회 달', 'Monthly actions, caution windows and opportunity months') }
  ].map(it => `<li><span class="lock-ico">🔒</span><span><b>${escapeHtml(it.t)}</b>${escapeHtml(it.d)}</span></li>`).join('');
  const grandItemsHtml = grand.items.map(it => `<li><span class="lock-ico">🔒</span><span><b>${escapeHtml(it.title)}</b>${escapeHtml(it.desc)}</span></li>`).join('');

  const w = WISDOM[d.topic] || WISDOM.general;
  const insightMap = {
    money: `<p><strong>${T('수익 체질:', 'Money constitution:')}</strong> ${escapeHtml(L(mInfo.money))}</p><p><strong>${T('흐름 전환:', 'Flow shift:')}</strong> ${d.curSw.yr}(${STEMS[d.curSw.ys]}${BR[d.curSw.yb]}) ${godDesc(d.curSw.gs)} → ${d.nextSw.yr}(${STEMS[d.nextSw.ys]}${BR[d.nextSw.yb]}) ${godDesc(d.nextSw.gs)}</p>`,
    love: `<p><strong>${T('맞는 인연 결:', 'Fitting bond:')}</strong> ${escapeHtml(L(mInfo.love))}</p><p><strong>${T(`별자리(${L(zodiac.name)}) 시너지:`, `Zodiac (${L(zodiac.name)}) synergy:`)}</strong> ${T(`${L(zodiac.el)} 원소가 안정될 때 감정보다 신뢰와 역할 분담이 자연스럽게 자리 잡습니다.`, `When the ${L(zodiac.el)} element settles, trust and role-sharing take hold naturally over emotion.`)}</p>`,
    trap: `<p><strong>${T('핵심 함정:', 'Core trap:')}</strong> ${escapeHtml(L(mInfo.trap))}</p><p><strong>${T('원국 주의점:', 'Chart cautions:')}</strong> ${escapeHtml(saju.rels.filter(r => r.cls === 'warn').map(r => L(r)).join(', ') || T('큰 충돌은 없으나 과도한 에너지 분산만 주의하세요.', 'No major clash; only avoid scattering your energy too widely.'))}</p>`
  };

  const counters = { overview: 0, daily: 0, monthly: 0, yearly: 0 };
  const mkSec = (tab, title, small, body, id) => `<div class="report-block"${id ? ` id="${id}"` : ''}><h3><span>${++counters[tab]}. ${title}</span>${small ? `<small>${small}</small>` : ''}</h3>${body}</div>`;

  /* ===== Overview (총평) ===== */
  const ov = [];
  ov.push(buildOverviewFocus(d).map(f => focusBlock('overview', counters, f)).join(''));
  ov.push(mkSec('overview', T('사주 원국 · 신강약 · 합충형', 'Four Pillars · strength · relations'), T(`용신 ${L(EL_META[saju.yongEl].name)}`, `yong element ${L(EL_META[saju.yongEl].name)}`), `
    <div class="pillar-grid">${pillarHtml}</div>
    <div class="chip-row">
      <span class="chip accent">${escapeHtml(L(STRENGTH_LABEL[saju.strengthKey]))}</span>
      <span class="chip accent">${T('용신', 'Yong')}: ${escapeHtml(L(EL_META[saju.yongEl].name))}</span>
      ${relChips}
    </div>
    <div class="elem-bars">${barsHtml}</div>
  `));
  ov.push(mkSec('overview', T('별자리 × 사주 × MBTI', 'Zodiac × Saju × MBTI'), escapeHtml(L(zodiac.name)) + ' · ' + mStr, `
    <div class="zodiac-card">
      <div class="zodiac-badge">${zodiacSvg(zodiac, '#f0d79e')}<span>${escapeHtml(L(zodiac.el))}</span></div>
      <div class="zodiac-info">
        <h4>${escapeHtml(L(zodiac.name))} · ${T('지배성', 'Ruler')} ${escapeHtml(L(zodiac.ruler))}</h4>
        <p>${escapeHtml(L(zodiac.trait))}</p>
      </div>
    </div>
    <div class="summary-box" style="margin-top:10px;">
      <p>${crossElementText(dmEl, zodiac)}</p>
      <p><strong>${mStr} (${escapeHtml(L(mInfo.title))})</strong> — ${escapeHtml(L(dm.trait))}</p>
    </div>
  `));
  ov.push(mkSec('overview', T('10년 대운 타임라인', '10-year luck-cycle timeline'), T('60년 주기', '60-year cycle'), `
    <div class="daeun-list">${daeunHtml}</div>
  `));
  ov.push(mkSec('overview', T('과거 주요 사건 맞추기', 'Past turning points'), T('대운·세운·충형 기준 변곡점 후보 · 어린 시절 → 최근 순', 'Candidates from luck cycles, annual pillars and clashes — earliest first'), `
    <div class="past-list">${pastHtml}</div>
    <p class="past-note">${T('과거 변곡점은 대운·세운·일지 충합·형 계산으로 뽑은 후보 연도를 어린 시절부터 최근 순으로 정리한 것입니다. 건강·가족 테마는 충·형·귀인·전환 대운을 조심·돌봄·회복의 관점에서 부드럽게 풀어낸 참고용이며, 실제 겪은 일과 맞춰 보세요 — 맞는 해가 많을수록 아래 교차 예측의 참고 가치가 올라갑니다.', 'Past turning points are candidate years computed from luck cycles, annual pillars and day-branch clashes/combinations and punishments, listed from earliest to most recent. Health and family themes are gentle caution · care · recovery notes drawn from clashes, punishments, benefactors and luck-cycle changes — for reference only. Match them against what you actually lived; the more that fit, the more useful the crossed predictions below.')}</p>
  `));
  ov.push(mkSec('overview', T('영역별 심화 풀이', 'Area deep-dive'), '', `
    <div class="insight-tabs">
      <button type="button" class="tab-btn active" data-itab="money">${T('자산·소득', 'Wealth')}</button>
      <button type="button" class="tab-btn" data-itab="love">${T('인연·관계', 'Relationships')}</button>
      <button type="button" class="tab-btn" data-itab="trap">${T('주의·함정', 'Cautions')}</button>
    </div>
    <div class="summary-box" id="insight-body">
      <p><strong>${T('수익 체질:', 'Money constitution:')}</strong> ${escapeHtml(L(mInfo.money))}</p>
      <p><strong>${T(`올해 흐름(${d.curSw.yr} ${STEMS[d.curSw.ys]}${BR[d.curSw.yb]}):`, `This year (${d.curSw.yr} ${STEMS[d.curSw.ys]}${BR[d.curSw.yb]}):`)}</strong> ${escapeHtml(godDesc(d.curSw.gs))} — ${T(`내년(${d.nextSw.yr} ${STEMS[d.nextSw.ys]}${BR[d.nextSw.yb]})은`, `next year (${d.nextSw.yr} ${STEMS[d.nextSw.ys]}${BR[d.nextSw.yb]}) moves to`)} ${escapeHtml(godDesc(d.nextSw.gs))}</p>
    </div>
  `));
  ov.push(mkSec('overview', T('직접 뽑은 타로 3장', 'Your 3-card tarot spread'), '', `
    <div class="tarot-report-grid">${tarotHtml}</div>
    <div class="synergy-box">${tarotSynergy(picked)}</div>
  `));
  ov.push(mkSec('overview', T('관상 · 손금 AI 자동 판독', 'Face & palm AI reading'), T(`${(d.faceUploaded || d.palmUploaded) ? '사진 판독됨 · ' : ''}관상 16 · 손금 16특징 AI 판독 DB`, `${(d.faceUploaded || d.palmUploaded) ? 'photo read · ' : ''}16 face + 16 palm features · AI reading`), `
    ${fpStateBody}
    <div class="hook-card">
      <h4>${T('정밀 관상 · 손금 리포트 (유료)', 'In-depth face & palm report (paid)')}</h4>
      <p class="hook-lead">${escapeHtml(fpChosenNote)}</p>
      <ul class="hook-list">${hookItems}</ul>
      <button type="button" class="hook-cta" data-open-paywall>${T(`유료 정밀 리포트 열기 — 단건 ${P.single}`, `Open the paid in-depth report — ${P.single}`)}</button>
      <p class="hook-foot">${T('결제는 페이앱 원화 결제(국내 카드)로 연결됩니다. 사진 판독은 AI 자동 판독 결과를 바탕으로 합니다.', 'Payment runs through PayApp (KRW domestic cards). The photo reading is based on the AI auto-reading result.')}</p>
    </div>
  `));
  if (nameInfo) {
    ov.push(mkSec('overview', T('한글 이름 성명학 (발음오행)', 'Name reading (sound elements · initials)'), `${T('조화 점수', 'Harmony score')} ${nameInfo.score}${T('점', '')}`, `
      <div class="summary-box">
        <p><strong>${escapeHtml(nameInfo.clean)}:</strong> ${escapeHtml(nameInfo.flow)}</p>
        <p>${nameInfo.summary}</p>
      </div>
    `));
  }
  ov.push(mkSec('overview', T('AI 시대에 어떻게 살게 될까?', 'How will you live in the AI era?'), T('사주 · 별자리 · MBTI 예측', 'saju · zodiac · MBTI outlook'), `
    <div class="ai-grid">
      <div class="ai-stat">
        <div class="lbl">${T('AI 레버리지(증폭) 적합도', 'AI leverage (amplification) fit')}</div>
        <div class="num">${aiOut.leverage}${T('점', '')}</div>
        <div class="bar"><span style="width:${aiOut.leverage}%;background:linear-gradient(90deg,#1d4e47,#3b8d80);"></span></div>
      </div>
      <div class="ai-stat">
        <div class="lbl">${T('단순 반복 대체 노출도', 'Routine-replacement exposure')}</div>
        <div class="num warn">${aiOut.replaceRisk}${T('점', '')}</div>
        <div class="bar"><span style="width:${aiOut.replaceRisk}%;background:linear-gradient(90deg,#c75a4a,#e28a7d);"></span></div>
      </div>
    </div>
    <div class="summary-box">
      <p><strong>${T('예상 포지션:', 'Likely position:')}</strong> ${escapeHtml(aiOut.role)}</p>
      <p><strong>${T('돈이 남는 방식:', 'Where money is left:')}</strong> ${escapeHtml(aiOut.best)}</p>
      <p><strong>${T('AI에 넘길 일:', 'Hand off to AI:')}</strong> ${escapeHtml(aiOut.handoff)}</p>
      <p><strong>${T('2027~2030 생존 전략:', '2027–2030 survival strategy:')}</strong> ${escapeHtml(aiOut.move)}</p>
    </div>
  `));
  ov.push(mkSec('overview', T('시대별 · 연도별 예언 아카이브', 'Prophecy archive by era'), T('문화·상징 참고용', 'cultural symbolism for reference'), `
    <div class="prophecy-list">
      ${PROPHECY.map(p => `<div class="prophecy-item"><div class="prophecy-head"><strong>${escapeHtml(L(p.title))}</strong><span class="prophecy-src">${escapeHtml(L(p.src))}</span></div>${escapeHtml(L(p.body))}</div>`).join('')}
    </div>
  `));
  ov.push(mkSec('overview', T('고전과 성경 · 사서삼경의 한 문장', 'One line from the Bible & classics'), T(`${topicLabel(d.topic)} 맞춤 조언 · 무료는 맛보기, 결제 시 전체`, `tailored to ${topicLabel(d.topic)} · preview free, full after payment`), wisdomSectionHtml(w), 'wisdom-block'));
  ov.push(mkSec('overview', T('바로 해 볼 3가지 체크', 'Three checks to do now'), '', `
    <div class="check-list">
      ${checks.map((c, idx) => `<button type="button" class="check-item" data-ck="${idx}"><span class="check-box"></span><span>${c}</span></button>`).join('')}
    </div>
  `));

  const premiumTitle = T('상세 총평 · 총체적 교차 해석 (프리미엄)', 'In-depth synthesis · Grand cross-reading (premium)');
  let premiumInner = '';
  if (fullUnlocked) {
    const modulesHtml = grand.items.map(it => `<div class="grand-module"><h4>${escapeHtml(it.title)}</h4><p>${it.full}</p></div>`).join('');
    const synthHtml = grand.synthesis.map(p => `<p>${p}</p>`).join('');
    const roadmapHtml = grand.roadmap.map(r => `<div class="roadmap-item">
        <div class="rm-head"><strong>${r.yr} ${r.gz}</strong><span>${escapeHtml(godName(r.gs))} · ${r.score}${T('점', '')} · ${escapeHtml(L(r.tone))}</span></div>
        <p>${escapeHtml(r.strategy)}</p>
      </div>`).join('');
    premiumInner = `<div class="owner-full" id="owner-full">
      <div class="hook-card" style="margin-top:0;">
        <h4>${T(`총체적 교차 해석 (Grand Synthesis) — ${axis.count}축 교차`, `Grand Synthesis — ${axis.count}-lens cross-reading`)}</h4>
        <p class="hook-lead">${grand.line1}</p>
        <p class="hook-lead">${grand.line2}</p>
      </div>
      <div class="grand-modules">${modulesHtml}</div>
      <div class="grand-full">
        <h4 class="grand-full-title">${T('상세 총평 — 약 3,000자', 'In-depth synthesis — about 3,000 characters')}</h4>
        ${synthHtml}
      </div>
      <div class="grand-roadmap">
        <h4 class="grand-full-title">${T('2026~2030 월별 행동 로드맵', '2026–2030 monthly action roadmap')}</h4>
        ${roadmapHtml}
      </div>
      <p class="owner-full-note">${ownerUnlocked
        ? T('오너 미리보기로 유료 구간 전체를 공개한 상태입니다. 일반 방문자는 페이앱 결제 후 서버 확인을 거쳐 열립니다.', 'Owner preview unlocks the entire paid section. Regular visitors unlock it after PayApp payment is verified by the server.')
        : T(`결제가 확인되어 유료 구간 전체가 열렸습니다 (${paidStatusLine(paidInfo)}). 이 기기 브라우저에 저장되어 다음 방문에도 이어집니다.`, `Payment confirmed — the full paid section is unlocked (${paidStatusLine(paidInfo)}). It is saved in this browser for your next visit.`)}</p>
    </div>`;
  } else {
    premiumInner = `<div class="hook-card" style="margin-top:0;">
      <h4>${T(`총체적 교차 해석 (Grand Synthesis) — ${axis.count}축 교차 티저`, `Grand Synthesis — ${axis.count}-lens cross teaser`)}</h4>
      <p class="hook-lead">${grand.line1}</p>
      <p class="hook-lead">${grand.line2}</p>
      <div class="hook-sub">${T('유료 리포트에서 열리는 교차 모듈 5', 'Five crossed modules opening in the paid report')}</div>
      <ul class="hook-list">${grandItemsHtml}</ul>
    </div>

    <div class="paywall-box" style="margin-top:10px;">
      <div class="paywall-blur">
        <p><strong>${T('미리보기 · 결제 완료 즉시 이 화면에서 전체가 열립니다', 'Preview · unlocks fully on this screen right after payment')}</strong></p>
        <p>${grand.p1}</p>
        <p>${grand.p2}</p>
        <p>${grand.p3}</p>
      </div>
      <div class="paywall-overlay" id="paywall-overlay">
        <h4>${T('결과 저장 · 상세 총평 · 총체적 교차 해석 열기', 'Save result · open the synthesis & Grand Synthesis')}</h4>
        <p>${T('5개 교차 모듈 · 3,000자 정밀 총평 · 성경·사서삼경 조언 전체 · 2026~2030 월별 로드맵이 열립니다.', 'Opens the 5 crossed modules, the 3,000-character synthesis, full Bible & classics advice and the 2026–2030 monthly roadmap.')}</p>
        <div class="paywall-instant">${T('결제 완료 즉시 이 화면에서 바로 열립니다 · 메일 대기 없음', 'Unlocks instantly on this screen after payment · No email wait')}</div>
        <div class="paywall-price">${P.single}</div>
        <button type="button" class="paywall-btn" id="btn-unlock-preview">${T('유료 총평 결제하고 바로 보기', 'Pay & unlock instantly')}</button>
        <p class="paywall-rate">${T(`구독 요금: 월 ${P.monthly} · 연 ${P.yearly} (약 35% 할인)`, `Subscription: ${P.monthly}/mo · ${P.yearly}/yr (about 35% off)`)}</p>
      </div>
    </div>

    <div class="plan-grid" id="plan-grid">
      <div class="plan-card">
        <span class="pc-name">${T('단건 체험', 'One-off')}</span>
        <span class="pc-price">${P.single} <small>${T('1회', 'once')}</small></span>
        <span class="pc-sub">${T('통합 정밀 리포트 1회 · 3,000자 총평 + 총체적 교차 해석 + 관상·손금 정밀 판독', 'One full report · 3,000-character synthesis + Grand Synthesis + face & palm deep read')}</span>
        <button type="button" class="pc-btn" data-plan="single">${T('단건 결제', 'Buy once')}</button>
      </div>
      <div class="plan-card">
        <span class="pc-name">${T('월 구독', 'Monthly')}</span>
        <span class="pc-price">${P.monthly} <small>${T('/월', '/mo')}</small></span>
        <span class="pc-sub">${T('매일 오늘의 운세 상세 · 월간/연간 업데이트 · 타로 무제한 · 고민별 재분석', 'Daily detailed fortune · monthly/yearly updates · unlimited tarot · re-analysis by question')}</span>
        <button type="button" class="pc-btn" data-plan="monthly">${T('월 구독 시작', 'Subscribe monthly')}</button>
      </div>
      <div class="plan-card best">
        <span class="pc-badge">${T('BEST · 약 35% 할인', 'BEST · about 35% off')}</span>
        <span class="pc-name">${T('연 구독', 'Yearly')}</span>
        <span class="pc-price">${P.yearly} <small>${T('/년', '/yr')}</small></span>
        <span class="pc-sub">${T('월 구독 혜택 전체 + 가족·지인 궁합 · 연간 총평 리포트 (월 구독 12개월 대비 약 35% 할인)', 'All monthly benefits + family & friend compatibility · annual outlook report (about 35% off 12 monthly payments)')}</span>
        <button type="button" class="pc-btn" data-plan="yearly">${T('연 구독 시작', 'Subscribe yearly')}</button>
      </div>
    </div>
    <p class="paywall-note">${T('결제 수단: 페이앱 원화 결제(국내 카드) — 단건·월 구독 1,900원, 연 구독 14,900원. 결제가 완료되면 서버가 결제를 확인해 이 화면에서 유료 구간 전체를 즉시 열고 이 기기 브라우저에 저장합니다. 단건은 영구 열람, 월 구독은 매월 결제일마다 30일씩 연장, 연 구독은 365일 열람입니다.', 'Payment: PayApp (KRW domestic cards) — ₩1,900 one-off or monthly, ₩14,900 yearly. When the payment completes, the server verifies it and unlocks the full paid section right on this screen, saved in this browser. One-off is lifetime; monthly renews every month (+30 days each payment); yearly lasts 365 days.')}</p>
    <div class="paywall-gateway">
      <span class="gw-tag">${T('페이앱 KRW 결제', 'PayApp (KRW domestic cards)')}</span>
      <span class="gw-tag">${T('PayPal paypal.me/zlbu · 자동 해제 연동 예정', 'PayPal (paypal.me/zlbu · auto-unlock API coming soon)')}</span>
      <a href="https://paypal.me/zlbu" target="_blank" rel="noopener noreferrer">paypal.me/zlbu ↗</a>
    </div>

    <div class="save-panel" id="save-panel">
      <div class="save-panel-head">
        <strong>${T('결과 저장하기', 'Save your result')}</strong>
        <span class="proto-tag">${T('이 기기 자동 저장 · 카카오 연동 예정', 'Auto-saved on this device · Kakao sign-in coming soon')}</span>
      </div>
      <p class="save-lead">${T('결제하면 이 화면에서 바로 열리고 이 기기 브라우저에 자동 저장됩니다. 다른 기기에서 다시 볼 때만 카카오 로그인을 연결하면 됩니다(연동 예정).', 'After payment the report opens right on this screen and is saved automatically in this browser. To reopen it on another device, just connect Kakao sign-in (coming soon).')}</p>
      <button type="button" class="kakao-btn" id="btn-kakao-login">${T('카카오 간편로그인', 'Kakao quick sign-in')} <small>${T('(기기 변경·재열람용 · 선택 · 연동 예정)', '(another device · optional · coming soon)')}</small></button>

      <label class="agree-row" for="agree-privacy">
        <input type="checkbox" id="agree-privacy">
        <span><strong>${T('[필수]', '[Required]')}</strong> ${T('개인정보 수집·이용 동의', 'Consent to collect and use personal data')}</span>
      </label>
      <details class="agree-detail">
        <summary>${T('수집 항목 · 목적 · 보유 기간 보기', 'View items · purpose · retention')}</summary>
        <ul>
          <li><strong>${T('수집 항목:', 'Collected:')}</strong> ${T('닉네임, 생년월일시, 성별, MBTI, 주제, 고민 한 줄', 'nickname, birth date/time, gender, MBTI, topic, one-line worry')}</li>
          <li><strong>${T('이용 목적:', 'Purpose:')}</strong> ${T('통합 리포트 생성 및 이 기기 브라우저 자동 저장 · 카카오 로그인 시 다른 기기에서 재열람', 'generating the report, saving it in this browser, and reopening it on another device after Kakao sign-in')}</li>
          <li><strong>${T('보유 기간:', 'Retention:')}</strong> ${T('동의 철회 또는 삭제 요청 시까지(회원 탈퇴 시 즉시 삭제)', 'until consent is withdrawn or deletion is requested (deleted immediately on account closure)')}</li>
          <li><strong>${T('사진:', 'Photos:')}</strong> ${T('얼굴·손금 사진은 AI 판독 후 저장하지 않으며, 로그인 후 직접 선택한 경우에만 계정에 비공개 보관합니다.', 'face and palm photos are never stored on a server.')}</li>
        </ul>
      </details>

      <label class="agree-row" for="agree-marketing">
        <input type="checkbox" id="agree-marketing">
        <span>${T('[선택] 신년운세·이벤트 알림 수신 동의 (마케팅)', '[Optional] Receive new-year fortune and event notices (marketing)')}</span>
      </label>

      <div class="save-msg" id="save-msg" role="status" aria-live="polite"></div>
      <button type="button" class="paywall-btn save-btn" id="btn-save-result">${T('결과 저장하기', 'Save result')}</button>
      <p class="save-note">${T('※ 결과는 이 기기 브라우저에 자동 저장됩니다. 결제는 페이앱 원화 결제(국내 카드)로 이루어지며, 카카오 로그인·서버 동기화는 연동 예정입니다.', '※ Results are saved automatically in this browser. Payment is via PayApp (KRW domestic cards). Kakao sign-in and cross-device sync are coming soon.')}</p>
    </div>

    <div class="owner-entry">
      <button type="button" class="owner-link" id="btn-owner-open">${escapeHtml(L(S['owner.open']))}</button>
      <form class="owner-form hidden" id="owner-form" autocomplete="off">
        <input id="owner-code-input" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${escapeHtml(L(S['owner.ph']))}" aria-label="${escapeHtml(L(S['owner.aria']))}">
        <button type="submit" class="owner-submit">${escapeHtml(L(S['owner.confirm']))}</button>
        <span class="owner-msg" id="owner-msg" role="status" aria-live="polite"></span>
      </form>
    </div>`;
  }
  ov.push(mkSec('overview', premiumTitle, ownerUnlocked ? T('오너 전체 공개', 'owner view · all unlocked') : (paidActive ? T('결제 완료 · 전체 공개', 'paid · all unlocked') : T('약 3,000자 · 유료 구간', 'about 3,000 characters · paid')), premiumInner, 'premium-block'));
  ov.push(`<div class="report-block ov-share-block" id="ov-share-block">
    <h3>${T('결과지 PNG 저장 · 공유', 'Save & share the PNG card')}</h3>
    <p class="ov-share-lead">${T('이 리포트를 1080×1350 결과지 이미지로 저장해 카카오톡·SNS에 공유할 수 있습니다.', 'Save this report as a 1080×1350 card image to share on chat or social.')}</p>
    <div class="ov-share-row">
      <a class="ov-share-link" id="ov-share-link" download="fatelens-report.png" href="#">${T('결과지 PNG 저장', 'Save PNG card')}</a>
      <button type="button" class="ov-copy-btn" id="ov-copy-btn">${T('요약 텍스트 보기', 'View summary text')}</button>
    </div>
  </div>`);
  ov.push(glossDictHtml());

  /* ===== Daily (일간) ===== */
  const dy = [];
  dy.push(mkSec('daily', T('오늘의 운세', 'Today’s fortune'), T('일진 × 일간 · 십성 · 타로 원카드', 'Day pillar × day master · ten god · one-card tarot'), `
    <div class="today-card">
      <div class="today-head">
        <span class="today-date">${escapeHtml(todayDate)} · ${T('오늘의 운세', 'TODAY’S FORTUNE')}</span>
        <span class="today-score-badge">${today.score}<small>/100</small></span>
      </div>
      <div class="today-pillars">
        <span class="today-pill">${T('일진', 'Day pillar')} ${todayPillar}</span>
        <span class="today-pill">${T('십성', 'Ten god')} ${escapeHtml(godName(today.god))}</span>
        ${today.elGood ? `<span class="today-pill">${T('용신 보강', 'Yong boost')} +</span>` : ''}
        ${today.rel === 'clash' ? `<span class="today-pill">${T('일지 충', 'Day clash')}</span>` : today.rel === 'combine' ? `<span class="today-pill">${T('일지 합', 'Day combine')}</span>` : ''}
      </div>
      <p class="today-advice">${escapeHtml(todayAdviceString(today))}</p>
      <div class="today-tarot">
        <div class="mini-card mini-card-sm">${tarotFrontSvg(today.card, today.rev)}</div>
        <div>
          <div class="tt-role">${T('오늘의 타로 원카드', 'Today’s one-card tarot')} · ${today.rev ? T('역방향', 'Reversed') : T('정방향', 'Upright')}</div>
          <div class="tt-name">${escapeHtml(cardName(today.card))}</div>
          <div class="tt-desc">${escapeHtml(today.rev ? L(today.card.rev) : L(today.card.up))}</div>
        </div>
      </div>
    </div>
  `));
  dy.push(buildDailyFocus(d).map(f => focusBlock('daily', counters, f)).join(''));

  /* ===== Monthly (월간) ===== */
  const curM = monthly.find(m => m.isNow) || monthly[0];
  const mo = [];
  mo.push(mkSec('monthly', T('이번 달 흐름', 'This month’s flow'), `${nowY}${T('년', '')} ${monthMoLabel(curM.mo)}`, `
    <div class="month-now-card">
      <div class="mn-top"><span class="mn-date">${nowY}${T('년', ' ')}${monthMoLabel(curM.mo)} · ${STEMS[curM.mStem]}${BR[curM.mBr]} · ${escapeHtml(godName(curM.gs))}</span><span class="mn-score">${curM.score}<small>/100</small></span></div>
      <p class="mn-theme">${escapeHtml(godThemeShort(curM.gs, true))}</p>
      <div class="today-pillars">
        <span class="today-pill">${T('월건', 'Month pillar')} ${STEMS[curM.mStem]}${BR[curM.mBr]}</span>
        <span class="today-pill">${T('십성', 'Ten god')} ${escapeHtml(godName(curM.gs))}</span>
        ${curM.elGood ? `<span class="today-pill">${T('용신 보강', 'Yong boost')} +</span>` : ''}
        ${curM.clash ? `<span class="today-pill">${T('일지 충', 'Day clash')}</span>` : ''}
      </div>
    </div>
  `));
  mo.push(buildMonthlyFocus(d).map(f => focusBlock('monthly', counters, f)).join(''));
  mo.push(mkSec('monthly', T('12개월 월간 캘린더 · 막대', '12-month calendar & bars'), T(`${nowY}년 월건 × 세운`, `${nowY} month pillars × year pillar`), `
    <div class="month-chart">${monthChart}</div>
    <div class="month-highlights">
      <div class="mh-box good"><strong>${T('기회 달', 'Opportunity months')}</strong>${top3.map(m => `${moLabel(m.mo)} ${m.score}${T('점', '')}·${escapeHtml(godName(m.gs))}`).join(' / ')} — ${escapeHtml(L(GOD_THEME[top3[0].gs]).split('—')[0].trim())}</div>
      <div class="mh-box warn"><strong>${T('주의 달', 'Caution months')}</strong>${low2.map(m => `${moLabel(m.mo)} ${m.score}${T('점', '')}·${escapeHtml(godName(m.gs))}`).join(' / ')} — ${escapeHtml(L(GOD_THEME[low2[0].gs]).split('—')[0].trim())}</div>
    </div>
  `));

  /* ===== Yearly (연간) ===== */
  const yr = [];
  yr.push(mkSec('yearly', T('올해 총평', `${nowY} annual summary`), `${nowY} ${STEMS[swNow.ys]}${BR[swNow.yb]} · ${godName(swNow.gs)} · ${swNow.score}${T('점', '')} — ${escapeHtml(L(tone))}`, `
    <div class="summary-box">
      <p><strong>${T('기회 포인트:', 'Opportunity:')}</strong> ${escapeHtml(annualOpp)}</p>
      <p><strong>${T('주의 포인트:', 'Caution:')}</strong> ${escapeHtml(annualCaution)}</p>
    </div>
  `));
  yr.push(buildYearlyFocus(d).map(f => focusBlock('yearly', counters, f)).join(''));
  yr.push(mkSec('yearly', T('2026~2030년 5개년 세운 흐름', '2026–2030 five-year flow'), T('점수 높을수록 확장기', 'higher score = expansion'), `
    <div class="sewoon-chart">${sewoonHtml}</div>
  `));
  yr.push(mkSec('yearly', T('연도별 전략', 'Year-by-year strategy'), T('2026~2030 실행 가이드', '2026–2030 action guide'), `
    <div class="strategy-list">${buildAnnualStrategy(d).map(s => `<div class="strategy-item">
      <div class="st-head"><strong>${s.yr} ${s.gz}</strong><span>${escapeHtml(godName(s.gs))} · ${s.score}${T('점', '')} · ${escapeHtml(L(s.tone))}</span></div>
      <p>${escapeHtml(s.text)}</p>
    </div>`).join('')}</div>
  `));

  /* ===== Hero, owner bar, tabs ===== */
  const ownerBarHtml = ownerUnlocked ? `<div class="owner-bar" id="owner-bar">
      <span class="owner-badge"><span class="owner-dot" aria-hidden="true">◆</span>${escapeHtml(L(S['owner.badge']))}</span>
      <button type="button" class="owner-exit" id="btn-owner-exit">${escapeHtml(L(S['owner.exit']))}</button>
    </div>` : '';
  const paidBarHtml = (paidActive && !ownerUnlocked) ? `<div class="owner-bar paid-bar" id="paid-bar">
      <span class="owner-badge paid-badge"><span class="owner-dot" aria-hidden="true">✓</span>${escapeHtml(T('유료 리포트 열람 중', 'Paid report unlocked'))} · ${escapeHtml(paidStatusLine(paidInfo))}</span>
    </div>` : '';
  const heroHtml = `
    <div class="report-hero">
      <div class="hero-emblem">${zodiacSvg(zodiac, '#f0d79e')}</div>
      <div class="archetype">${escapeHtml(L(dm.tag))} · ${escapeHtml(L(zodiac.name))} · ${mStr}</div>
      <h2>${escapeHtml(name)}${T('님의 통합 리포트', ' — FateLens Report')}</h2>
      <div class="report-meta">${dateStr} (${escapeHtml(timeLabel)}) · ${d.gender === 'M' ? T('남', 'Male') : T('여', 'Female')} · ${escapeHtml(L(STRENGTH_LABEL[saju.strengthKey]))} · ${T('대운', 'Luck cycle')} ${saju.forward ? T('순행', 'forward') : T('역행', 'reverse')}</div>
      <div class="score-strip">
        <div class="score-card"><div class="lbl">${T('자산·소득', 'Wealth')}</div><div class="val">${moneyScore}</div><div class="bar"><span style="width:${moneyScore}%"></span></div></div>
        <div class="score-card"><div class="lbl">${T('인연·관계', 'Relationships')}</div><div class="val">${loveScore}</div><div class="bar"><span style="width:${loveScore}%"></span></div></div>
        <div class="score-card"><div class="lbl">${T('일·전환', 'Work & change')}</div><div class="val">${careerScore}</div><div class="bar"><span style="width:${careerScore}%"></span></div></div>
      </div>
    </div>
    ${contextText ? `<div class="report-block"><h3>${T('입력한 고민', 'Your question')}</h3><div class="summary-box">${escapeHtml(contextText)}</div></div>` : ''}
  `;
  const tabsHtml = `<div class="report-tabs" role="tablist" aria-label="${escapeHtml(L(S['tabs.aria']))}">
    ${REPORT_TABS.map(k => `<button type="button" class="report-tab${k === currentReportTab ? ' active' : ''}" role="tab" id="rtab-${k}" data-rtab="${k}" aria-selected="${k === currentReportTab ? 'true' : 'false'}" aria-controls="rpanel-${k}" tabindex="${k === currentReportTab ? '0' : '-1'}">${escapeHtml(L(S['tab.' + k]))}</button>`).join('')}
  </div>`;
  const panelMap = { overview: ov, daily: dy, monthly: mo, yearly: yr };
  const panelsHtml = REPORT_TABS.map(k => `<div class="report-panel${k === currentReportTab ? '' : ' hidden'}" id="rpanel-${k}" role="tabpanel" aria-labelledby="rtab-${k}">${panelMap[k].join('')}</div>`).join('');

  const disclaimerHtml = `<div class="disclaimer">
    ${T('사주·별자리·MBTI·타로·관상·손금은 미래를 단정하는 예언이 아니라 성향·강점·타이밍을 정리하는 해석 프레임입니다.<br>월주 절기는 근사 기준이며, 절기 경계일 출생은 정밀 만세력을 함께 확인해 주세요. 사진은 서버에 저장되지 않습니다.',
      'Saju, zodiac, MBTI, tarot, physiognomy and palmistry are interpretive frames for personality, strengths and timing — not fixed predictions.<br>Month pillars use approximate solar-term dates; births near a term boundary should be checked against a precise almanac. Photos are never stored on a server.')}
  </div>`;

  $('report-sheet').innerHTML = ownerBarHtml + paidBarHtml + heroHtml + tabsHtml + panelsHtml + disclaimerHtml;
  decorateGlossary($('report-sheet'));

  d._insightMap = insightMap;
  bindReportEvents(d);

  // Summary text
  const curDu = saju.daeun.find(x => x.current);
  lastReportText = [
    `[FateLens] ${T(`${name}님의 통합 리포트`, `${name} — Integrated Report`)}`,
    T(`출생: ${dateStr} (${timeLabel}, ${d.gender === 'M' ? '남' : '여'}) | 별자리: ${L(zodiac.name)}(${L(zodiac.el)}) | MBTI: ${mStr}`,
      `Birth: ${dateStr} (${timeLabel}, ${d.gender === 'M' ? 'Male' : 'Female'}) | Zodiac: ${L(zodiac.name)} (${L(zodiac.el)}) | MBTI: ${mStr}`),
    T(`일간: ${L(dm.name)} (${L(STRENGTH_LABEL[saju.strengthKey])}, 용신 ${L(EL_META[saju.yongEl].name)}) | 대운: ${saju.forward ? '순행' : '역행'}${curDu ? ` (현재 ${STEMS[curDu.stem]}${BR[curDu.br]} ${curDu.yr0}~${curDu.yr1})` : ''}`,
      `Day master: ${L(dm.name)} (${L(STRENGTH_LABEL[saju.strengthKey])}, yong ${L(EL_META[saju.yongEl].name)}) | Luck cycle: ${saju.forward ? 'forward' : 'reverse'}${curDu ? ` (now ${STEMS[curDu.stem]}${BR[curDu.br]} ${curDu.yr0}–${curDu.yr1})` : ''}`),
    T(`오늘의 운세: ${today.score}점 · ${godName(today.god)} · ${cardName(today.card)}(${today.rev ? '역' : '정'})`, `Today: ${today.score} · ${godName(today.god)} · ${cardName(today.card)} (${today.rev ? 'rev' : 'up'})`),
    T(`점수: 자산 ${moneyScore} · 인연 ${loveScore} · 일/전환 ${careerScore}`, `Scores: wealth ${moneyScore} · ties ${loveScore} · work ${careerScore}`),
    T(`AI 시대 포지션: ${aiOut.role} (증폭 ${aiOut.leverage}점 / 대체 노출 ${aiOut.replaceRisk}점)`, `AI-era position: ${aiOut.role} (leverage ${aiOut.leverage} / exposure ${aiOut.replaceRisk})`),
    T(`5개년 세운: ${saju.sewoon.map(s => `${s.yr}(${s.score})`).join(' → ')}`, `Five-year flow: ${saju.sewoon.map(s => `${s.yr} (${s.score})`).join(' → ')}`),
    T(`타로: ${picked.map((p, i) => `${roles[i]} ${p.card.ko.name}(${p.rev ? '역' : '정'})`).join(' / ')}`, `Tarot: ${picked.map((p, i) => `${roles[i]} ${p.card.en.name} (${p.rev ? 'rev' : 'up'})`).join(' / ')}`),
    contextText ? T(`고민: ${contextText}`, `Question: ${contextText}`) : ''
  ].filter(Boolean).join('\n');

  // PNG share card
  const cardUrl = generateShareCard(d, timeLabel);
  if (cardUrl) {
    $('share-card-img').src = cardUrl;
    $('share-card-wrap').classList.remove('hidden');
    $('btn-share-img').href = cardUrl;
    $('btn-share-img').download = `fatelens-report-${dateStr}-${lang}.png`;
    const ovShare = $('ov-share-link');
    if (ovShare) { ovShare.href = cardUrl; ovShare.download = `fatelens-report-${dateStr}-${lang}.png`; }
  }
  const copyBox = $('copy-box');
  if (copyBox) copyBox.classList.add('hidden');
}

/* ---------- Report event binding ---------- */
function showSaveMsg(text, kind) {
  const m = $('save-msg');
  if (!m) return;
  m.textContent = text;
  m.className = 'save-msg' + (kind ? ' ' + kind : '');
}
function payErrorText(data, status) {
  const code = data && data.code ? String(data.code) : '';
  if (lang !== 'ko') {
    if (code === 'ORIGIN_NOT_ALLOWED') return 'This site is not allowed to start a payment.';
    if (code === 'NO_KEY') return 'The payment service is not ready yet.';
    if (code === 'PAYAPP_UNREACHABLE') return 'Could not reach PayApp. Please try again in a moment.';
    if (code.indexOf('PAYAPP') === 0) return 'PayApp declined the payment request. Please try again later.';
    return `Could not start the payment (HTTP ${status || 'network'}). Please try again in a moment.`;
  }
  if (data && data.message) return String(data.message);
  return `결제 요청에 실패했습니다 (HTTP ${status || '네트워크'}). 잠시 뒤 다시 시도해 주세요.`;
}
function setPayBusy(busy, clicked) {
  payBusy = !!busy;
  document.querySelectorAll('#btn-unlock-preview, #btn-compat-unlock, .pc-btn[data-plan]').forEach(btn => {
    btn.disabled = !!busy;
    btn.classList.toggle('is-busy', !!busy);
    btn.setAttribute('aria-busy', busy ? 'true' : 'false');
  });
  if (clicked) {
    if (busy) {
      if (!clicked.dataset.origHtml) clicked.dataset.origHtml = clicked.innerHTML;
      clicked.textContent = T('결제창 여는 중…', 'Opening checkout…');
    } else if (clicked.dataset.origHtml) {
      clicked.innerHTML = clicked.dataset.origHtml;
      delete clicked.dataset.origHtml;
    }
  }
}
function payScopeOf(el) {
  if (!el) return 'saju';
  if (el.dataset && el.dataset.v28pay) return String(el.dataset.v28pay);
  if (el.closest) {
    if (el.closest('#mode-compat')) return 'compat';
    const pane = el.closest('.mode-pane');
    if (pane && pane.id) {
      const m = pane.id.replace(/^mode-/, '');
      if (m && m !== 'saju') return m;
    }
  }
  return 'saju';
}
function payWriteMsg(el, text, kind) {
  const box = el && el.closest ? el.closest('.fs-lock') : null;
  if (box) { const m = box.querySelector('.save-msg'); if (m) { m.textContent = text; m.className = 'save-msg' + (kind ? ' ' + kind : ''); } return; }
  const scope = payScopeOf(el);
  if (scope === 'compat') { const cm = $('compat-save-msg'); if (cm) { cm.textContent = text; cm.className = 'save-msg' + (kind ? ' ' + kind : ''); } return; }
  showSaveMsg(text, kind);
}
function payAgreeOf(el) {
  if (el && el.closest) {
    const box = el.closest('.fs-lock');
    if (box) { const cb = box.querySelector('input[type="checkbox"]'); if (cb) return cb; }
    if (el.closest('#mode-compat')) { const c = $('agree-privacy-compat'); if (c) return c; }
  }
  return $('agree-privacy') || $('agree-privacy-compat');
}
function setPaidScope(scope) {
  try {
    if (!paidInfo) return;
    paidInfo.scope = scope;
    localStorage.setItem(PAID_STORAGE_KEY, JSON.stringify(paidInfo));
  } catch (_) {}
}
function v28ModeForScope(scope) {
  if (scope === 'hwatu' || scope === 'trump') return 'tarot';
  if (scope === 'iching' || scope === 'dream' || scope === 'fengshui') return scope;
  return '';
}
function restoreV28AfterPaid(scope) {
  const mode = v28ModeForScope(scope);
  if (!mode) return false;
  try { setMode(mode); } catch (_) {}
  if (typeof v28RefreshAll === 'function') v28RefreshAll();
  return true;
}
async function handlePay(kind, ev) {
  const plan = (kind === 'single' || kind === 'monthly' || kind === 'yearly') ? kind : 'single';
  const clicked = ev && ev.currentTarget ? ev.currentTarget : null;
  const scope = payScopeOf(clicked);
  if (payBusy) return;
  const agree = payAgreeOf(clicked);
  if (agree && !agree.checked) {
    const cmsg = T('결제 전에 개인정보 수집·이용 동의(필수)에 체크해 주세요.', 'Please tick the required privacy consent before paying.');
    payWriteMsg(clicked, cmsg, 'err');
    toast(cmsg);
    agree.scrollIntoView({ behavior: 'smooth', block: 'center' });
    try { agree.focus({ preventScroll: true }); } catch (_) { agree.focus(); }
    return;
  }
  setPayBusy(true, clicked);
  try { fateTrack('payClick'); } catch (_) {}
  payWriteMsg(clicked, T('결제창을 여는 중입니다…', 'Opening the checkout…'), 'info');
  try {
    const res = await fetch(FATE_API_BASE + '/api/fate-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ plan: plan })
    });
    let data = null;
    try { data = await res.json(); } catch (_) {}
    if (!res.ok || !data || data.ok !== true || !data.payurl) {
      const msg = payErrorText(data, res.status);
      setPayBusy(false, clicked);
      const emsg = T('결제를 시작하지 못했습니다: ', 'Could not start the payment: ') + msg;
      payWriteMsg(clicked, emsg, 'err');
      toast(T('결제를 시작하지 못했습니다. 잠시 뒤 다시 시도해 주세요.', 'Could not start the payment. Please try again.'));
      return;
    }
    try {
      sessionStorage.setItem(PENDING_ORDER_KEY, String(data.orderId || ''));
      sessionStorage.setItem(PENDING_ORDER_KEY + '_plan', plan);
      sessionStorage.setItem(PENDING_ORDER_KEY + '_scope', scope);
    } catch (_) {}
    payWriteMsg(clicked, T('페이앱 결제창으로 이동합니다…', 'Moving to the PayApp checkout…'), 'info');
    location.href = data.payurl;
  } catch (err) {
    setPayBusy(false, clicked);
    const netMsg = T('네트워크 오류로 결제를 시작하지 못했습니다. 연결을 확인하고 잠시 뒤 다시 시도해 주세요.', 'A network error stopped the payment from starting. Check your connection and try again in a moment.');
    payWriteMsg(clicked, netMsg, 'err');
    toast(netMsg);
  }
}
function handleSaveLocal() {
  const agree = $('agree-privacy');
  if (agree && !agree.checked) {
    showSaveMsg(T('개인정보 수집·이용 동의(필수)에 체크해 주세요.', 'Please tick the required privacy consent.'), 'err');
    try { agree.focus(); } catch (_) {}
    return;
  }
  try { if (lastReportText) localStorage.setItem('last_summary', lastReportText); } catch (_) {}
  showSaveMsg(T('이 기기 브라우저에 결과가 저장되었습니다. 결제하면 유료 구간이 이 화면에서 바로 열립니다.', 'Your result is saved in this browser. After payment the paid section opens right on this screen.'), 'ok');
  toast(T('이 기기 브라우저에 저장되었습니다.', 'Saved in this browser.'));
}
function bindReportEvents(d) {
  document.querySelectorAll('.report-tab').forEach(btn => {
    btn.addEventListener('click', () => switchReportTab(btn.dataset.rtab));
  });
  document.querySelectorAll('[data-goto-photo]').forEach(btn => {
    btn.addEventListener('click', () => {
      const det = $('feat-details');
      if (det) det.open = true;
      setStep(1, { keepScroll: true });
      const field = $('photo-field');
      setTimeout(() => { if (field) field.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
    });
  });
  document.querySelectorAll('[data-itab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-itab]').forEach(b => b.classList.toggle('active', b === btn));
      const body = $('insight-body');
      if (body && d._insightMap) body.innerHTML = d._insightMap[btn.dataset.itab];
    });
  });
  document.querySelectorAll('[data-ck]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('checked');
      const box = btn.querySelector('.check-box');
      if (box) box.textContent = btn.classList.contains('checked') ? '✓' : '';
    });
  });
  document.querySelectorAll('[data-open-paywall]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentReportTab !== 'overview') switchReportTab('overview');
      const el = $('premium-block');
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
    });
  });
  const ownerOpen = $('btn-owner-open');
  const ownerForm = $('owner-form');
  if (ownerOpen && ownerForm) {
    ownerOpen.addEventListener('click', () => {
      ownerForm.classList.toggle('hidden');
      if (!ownerForm.classList.contains('hidden')) {
        const inp = $('owner-code-input');
        if (inp) inp.focus();
      }
    });
  }
  if (ownerForm) {
    ownerForm.addEventListener('submit', async e => {
      e.preventDefault();
      const inp = $('owner-code-input');
      const msg = $('owner-msg');
      const ok = await tryOwnerUnlock(inp ? inp.value : '');
      if (ok) {
        if (msg) msg.textContent = '';
        toast(Sget('owner.unlocked'));
        renderReport(lastData);
        if (typeof refreshCompatIfShowing === 'function') refreshCompatIfShowing();
      } else if (msg) {
        msg.textContent = L(S['owner.wrong']);
      }
    });
  }
  const ownerExit = $('btn-owner-exit');
  if (ownerExit) {
    ownerExit.addEventListener('click', () => {
      setOwnerUnlocked(false);
      toast(Sget('owner.locked'));
      renderReport(lastData);
      if (typeof refreshCompatIfShowing === 'function') refreshCompatIfShowing();
    });
  }
  const ovCopy = $('ov-copy-btn');
  if (ovCopy) {
    ovCopy.addEventListener('click', () => {
      const box = $('copy-box');
      if (box) box.textContent = lastReportText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastReportText).catch(() => {});
      }
      toast(Sget('toast.copyHint'));
    });
  }
  const payBtn = $('btn-unlock-preview');
  if (payBtn) payBtn.addEventListener('click', (e) => handlePay('single', e));
  document.querySelectorAll('[data-plan]').forEach(btn => {
    btn.addEventListener('click', (e) => handlePay(btn.dataset.plan, e));
  });
  const kakaoBtn = $('btn-kakao-login');
  if (kakaoBtn) {
    kakaoBtn.addEventListener('click', () => {
      showSaveMsg(T('카카오 간편로그인은 아직 연동 전입니다 (연동 예정).', 'Kakao sign-in is not connected yet (coming soon).'), 'info');
      toast(L(S['toast.kakaoDemo']));
    });
  }
  const saveBtn = $('btn-save-result');
  if (saveBtn) {
    saveBtn.addEventListener('click', handleSaveLocal);
  }
}

/* ---------- PNG result card (1080×1350, language-aware) ---------- */
function fitCanvasFont(ctx, text, maxW, startSize, minSize, buildFont) {
  let size = startSize;
  while (size > minSize) {
    ctx.font = buildFont(size);
    if (ctx.measureText(text).width <= maxW) break;
    size -= 2;
  }
  ctx.font = buildFont(size);
  return size;
}
function generateShareCard(d, timeLabel) {
  const c = document.createElement('canvas');
  c.width = 1080; c.height = 1350;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const P = PRICING[lang];
  const isKo = lang === 'ko';
  const serif = isKo ? "Hahmlet, 'Noto Serif KR', Georgia, serif" : "Georgia, 'Times New Roman', serif";
  const sans = isKo ? "Pretendard, 'Noto Sans KR', -apple-system, sans-serif" : "-apple-system, 'Segoe UI', Roboto, sans-serif";

  // Background — light warm ivory / champagne frame (v2.4 light tone)
  const bg = ctx.createLinearGradient(0, 0, 0, 1350);
  bg.addColorStop(0, '#fbf5e8'); bg.addColorStop(0.5, '#f6ecd8'); bg.addColorStop(1, '#efe2c6');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1350);
  ctx.strokeStyle = 'rgba(124,91,32,0.45)'; ctx.lineWidth = 3;
  roundRect(ctx, 40, 40, 1000, 1270, 32); ctx.stroke();

  ctx.fillStyle = '#faf5ea'; roundRect(ctx, 74, 86, 932, 1178, 28); ctx.fill();
  ctx.strokeStyle = '#d4be8e'; ctx.lineWidth = 2; ctx.stroke();

  // Header badge (adaptive width)
  ctx.textAlign = 'center';
  ctx.font = `bold 23px ${sans}`;
  const badgeText = `${L(d.dm.tag)} · ${L(d.zodiac.name)} · ${d.mStr}`;
  fitCanvasFont(ctx, badgeText, 820, 23, 15, s => `bold ${s}px ${sans}`);
  const bw = Math.min(880, Math.max(320, ctx.measureText(badgeText).width + 64));
  ctx.fillStyle = '#173430'; roundRect(ctx, 540 - bw / 2, 132, bw, 48, 24); ctx.fill();
  ctx.fillStyle = '#f0d79e'; ctx.fillText(badgeText, 540, 164);

  // Title
  ctx.fillStyle = '#191510';
  const title = isKo ? `${d.name}님의 통합 리포트` : `${d.name} — FateLens Report`;
  fitCanvasFont(ctx, title, 820, 50, 28, s => `bold ${s}px ${serif}`);
  ctx.fillText(title, 540, 246);

  ctx.fillStyle = '#60584c';
  const meta = `${d.dateStr} (${timeLabel}) · ${d.gender === 'M' ? (isKo ? '남' : 'Male') : (isKo ? '여' : 'Female')} · ${L(STRENGTH_LABEL[d.saju.strengthKey])} · ${isKo ? '대운 ' + (d.saju.forward ? '순행' : '역행') : 'Luck cycle ' + (d.saju.forward ? 'forward' : 'reverse')}`;
  fitCanvasFont(ctx, meta, 820, 24, 15, s => `${s}px ${sans}`);
  ctx.fillText(meta, 540, 290);

  ctx.strokeStyle = '#dfd4bc'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(128, 322); ctx.lineTo(952, 322); ctx.stroke();

  // 4 pillars
  const elHex = { wood: '#3d8b6b', fire: '#d25c4b', earth: '#b88938', metal: '#56626c', water: '#3477a1' };
  ctx.textAlign = 'center';
  const pxStart = 128, pw = 190, gap = 22;
  d.saju.pillars.forEach((item, idx) => {
    const x = pxStart + idx * (pw + gap);
    ctx.fillStyle = '#fffdf8'; roundRect(ctx, x, 352, pw, 206, 18); ctx.fill();
    ctx.strokeStyle = '#dfd4bc'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#efe7d5'; roundRect(ctx, x + 1, 353, pw - 2, 42, 16); ctx.fill();
    ctx.fillStyle = '#60584c'; ctx.font = `bold 20px ${sans}`;
    ctx.fillText(L(PILLAR_LABEL[item.key]), x + pw / 2, 381);
    ctx.font = `bold 52px ${serif}`;
    ctx.fillStyle = item.p ? elHex[STEM_EL[item.p.stem]] : '#9e9585';
    ctx.fillText(item.p ? STEMS[item.p.stem] : '?', x + pw / 2, 456);
    ctx.fillStyle = item.p ? elHex[BR_EL[item.p.br]] : '#9e9585';
    ctx.fillText(item.p ? BR[item.p.br] : '?', x + pw / 2, 526);
  });

  // 3 score cards
  const scores = [
    { l: isKo ? '자산·소득' : 'Wealth', v: d.moneyScore },
    { l: isKo ? '인연·관계' : 'Relationships', v: d.loveScore },
    { l: isKo ? '일·전환' : 'Work & change', v: d.careerScore }
  ];
  scores.forEach((s, idx) => {
    const x = 128 + idx * 282;
    ctx.fillStyle = '#eef5f3'; roundRect(ctx, x, 594, 260, 118, 18); ctx.fill();
    ctx.fillStyle = '#3b514d'; ctx.font = `bold 22px ${sans}`;
    ctx.fillText(s.l, x + 130, 636);
    ctx.fillStyle = '#173430'; ctx.font = `bold 48px ${sans}`;
    ctx.fillText(`${s.v}`, x + 130, 690);
  });

  // 5-year flow
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1c322e'; ctx.font = `bold 26px ${serif}`;
  ctx.fillText(isKo ? '2026~2030년 5개년 흐름' : 'Five-year flow 2026–2030', 128, 766);
  ctx.fillStyle = '#fffdf8'; roundRect(ctx, 128, 784, 824, 178, 18); ctx.fill();
  ctx.strokeStyle = '#dfd4bc'; ctx.stroke();
  d.saju.sewoon.forEach((sw, idx) => {
    const cx = 212 + idx * 164;
    const bh = Math.round(sw.score * 0.92);
    ctx.fillStyle = sw.score >= 76 ? '#c99c4a' : (sw.score < 56 ? '#c75a4a' : '#256057');
    roundRect(ctx, cx - 28, 912 - bh, 56, bh, 10); ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#3a3121'; ctx.font = `bold 19px ${sans}`;
    ctx.fillText(`${sw.score}`, cx, 902 - bh);
    ctx.fillStyle = '#191510'; ctx.font = `bold 21px ${sans}`;
    ctx.fillText(`${sw.yr}`, cx, 946);
  });

  // AI & tarot box
  ctx.textAlign = 'left';
  ctx.fillStyle = '#173430'; roundRect(ctx, 128, 992, 824, 182, 20); ctx.fill();
  ctx.fillStyle = '#f0d79e';
  const aiLine = isKo ? `AI 시대 포지션 · ${d.aiOut.role}` : `AI-era position · ${d.aiOut.role}`;
  fitCanvasFont(ctx, aiLine, 760, 24, 14, s => `bold ${s}px ${sans}`);
  ctx.fillText(aiLine, 162, 1036);
  ctx.fillStyle = '#f3ede0';
  const levLine = isKo ? `레버리지 적합도 ${d.aiOut.leverage}점 / 단순 대체 노출 ${d.aiOut.replaceRisk}점` : `AI leverage ${d.aiOut.leverage} / routine replacement exposure ${d.aiOut.replaceRisk}`;
  fitCanvasFont(ctx, levLine, 760, 22, 15, s => `${s}px ${sans}`);
  ctx.fillText(levLine, 162, 1074);
  ctx.fillStyle = '#d9c491';
  const tarotLine = isKo
    ? `타로 3장 · ${picked.map(p => `${p.card.ko.name}(${p.rev ? '역' : '정'})`).join(' → ')}`
    : `Tarot · ${picked.map(p => `${p.card.en.name} (${p.rev ? 'R' : 'U'})`).join(' → ')}`;
  fitCanvasFont(ctx, tarotLine, 760, 22, 13, s => `bold ${s}px ${sans}`);
  ctx.fillText(tarotLine, 162, 1112);

  // Today line (small)
  ctx.fillStyle = '#9ec4bb';
  const todayLine = isKo
    ? `오늘의 운세 ${d.today.score}점 · ${godName(d.today.god)} · ${cardName(d.today.card)}`
    : `Today ${d.today.score} · ${godName(d.today.god)} · ${cardName(d.today.card)}`;
  fitCanvasFont(ctx, todayLine, 760, 18, 13, s => `${s}px ${sans}`);
  ctx.fillText(todayLine, 162, 1148);

  // Footer
  ctx.textAlign = 'center';
  ctx.fillStyle = '#756a5a';
  const footer = isKo ? 'FateLens · 사주·별자리·MBTI·타로·관상·손금 통합 리포트 | 성향과 타이밍 해석 도구' : 'FateLens · Saju · Zodiac · MBTI · Tarot · Face & Palm | reflection & timing tool';
  fitCanvasFont(ctx, footer, 820, 20, 12, s => `${s}px ${sans}`);
  ctx.fillText(footer, 540, 1226);
  ctx.fillStyle = '#8d8170'; ctx.font = `16px ${sans}`;
  ctx.fillText(isKo ? `단건 ${P.single} · 월 ${P.monthly} · 연 ${P.yearly}` : `One-off ${P.single} · Monthly ${P.monthly} · Yearly ${P.yearly}`, 540, 1252);

  return c.toDataURL('image/png');
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/* ---------- Photos cleared immediately after the report (v2.9: 로그인+보관 동의 시 유지) ---------- */
function clearPhotos() {
  const face = $('in-face'), palm = $('in-palm');
  if (face) face.value = '';
  if (palm) palm.value = '';
  if (typeof photoConsentOn === 'function' && typeof photoLoggedIn === 'function' && photoConsentOn() && photoLoggedIn() && (photoState.face || photoState.palm)) {
    faceUploaded = !!photoState.face;
    palmUploaded = !!photoState.palm;
    refreshPhotoLabels();
    renderPhotoGuides();
    return;
  }
  photoState = { face: null, palm: null };
  faceUploaded = false;
  palmUploaded = false;
  refreshPhotoLabels();
  renderPhotoGuides();
}

/* ---------- v2.9 — 기본 정보(생년월일·출생시간·이름·성별·MBTI·주제·고민·특징) 기기 자동 저장 ---------- */
function saveBasicProfile() {
  try {
    let p = null;
    try { p = JSON.parse(localStorage.getItem('last_profile') || 'null'); } catch (_) {}
    if (!p || typeof p !== 'object') p = {};
    const nameEl = $('in-name'), timeEl = $('in-time'), ctxEl = $('in-context');
    const yEl = $('in-year'), mEl = $('in-month'), dEl = $('in-day');
    if (nameEl) p.name = String(nameEl.value || '').trim();
    if (yEl && mEl && dEl && yEl.value && mEl.value && dEl.value) {
      p.dateStr = yEl.value + '-' + String(mEl.value).padStart(2, '0') + '-' + String(dEl.value).padStart(2, '0');
    }
    if (timeEl) p.timeVal = timeEl.value;
    p.gender = gender;
    p.mbti = (mbti || []).join('');
    p.topic = topic;
    if (ctxEl) p.context = ctxEl.value || '';
    p.face = Array.from(selectedFace || []);
    p.palm = Array.from(selectedPalm || []);
    p.savedAt = Date.now();
    localStorage.setItem('last_profile', JSON.stringify(p));
  } catch (_) {}
  if (typeof scheduleBasicSaveToAccount === 'function') scheduleBasicSaveToAccount();
}

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  if (toast._timer) clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.remove('show'), 2000);
}

/* ---------- Language switch ---------- */
function setLang(next) {
  if (next === lang) return;
  lang = next;
  if (!window.__fateExtrasReady) ensureExtras();
  try { localStorage.setItem('fatelens_lang', lang); } catch (_) {}
  applyStaticI18n();
  renderChips();
  renderPhotoGuides();
  if (typeof refreshVisionLanguage === 'function') refreshVisionLanguage();
  updateLivePreview();
  if (deckOrder.length) { renderDeck(); renderSlots(); }
  if (currentStep === 3 && lastData) {
    lastData = computeReportData();
    renderReport(lastData);
  }
  if (typeof refreshCompatIfShowing === 'function') refreshCompatIfShowing();
  if (typeof refreshTarotHome === 'function') refreshTarotHome();
  if (typeof v28RefreshAll === 'function') v28RefreshAll();
  toast(Sget('toast.langSwitched', { lang: lang === 'ko' ? '한국어' : 'English' }));
}

/* ---------- showReport ---------- */
async function showReport() {
  if (picked.length !== 3) return;
  /* 사진이 아직 판독 중이거나 판독에 실패한 상태면 먼저 판독을 끝낸 뒤 p8 에 반영한다 */
  if (typeof ensurePhotoVisionReady === 'function') { try { await ensurePhotoVisionReady(); } catch (_) {} }
  if (!window.__fateExtrasReady) { try { await ensureExtras(); } catch (_) {} }
  currentReportTab = 'overview';
  const d = computeReportData();
  lastData = d;
  renderReport(d);
  try {
    localStorage.setItem('last_profile', JSON.stringify({
      name: ($('in-name').value || '').trim(), dateStr: d.dateStr, timeVal: d.timeVal, gender: d.gender, mbti: d.mStr || mbti.join(''), topic: d.topic || topic,
      context: d.contextText || '', face: Array.from(selectedFace || []), palm: Array.from(selectedPalm || []),
      tarot: (picked || []).map(p => [p.card && p.card.id, p.rev ? 1 : 0])
    }));
    localStorage.setItem('last_summary', lastReportText);
  } catch (_) {}
  setStep(3);
  clearPhotos();
}

/* ---------- PWA: home screen install (v2.4 — always-visible button + device guide) ---------- */
let deferredInstallPrompt = null;

function isStandaloneMode() {
  try {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  } catch (_) { return false; }
}

function syncInstallButton() {
  const btn = $('btn-install');
  if (btn) btn.hidden = false; // v2.4 — the install button stays visible at the top on every device
}

function detectInstallPlatform() {
  const ua = (navigator.userAgent || '') + ' ' + (navigator.platform || '');
  if (/Android/i.test(ua)) return 'android';
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints && navigator.maxTouchPoints > 1)) return 'ios';
  return 'desktop';
}

function renderInstallGuide() {
  const plat = detectInstallPlatform();
  const k = plat === 'android' ? 'android' : (plat === 'ios' ? 'ios' : 'desktop');
  const title = $('install-modal-title');
  const sub = document.querySelector('.install-sub');
  const steps = $('install-steps');
  const hint = $('install-hint');
  if (title) title.textContent = L(S['install.' + k + '.title']);
  if (sub) sub.textContent = L(S['install.' + k + '.sub']);
  if (steps) {
    steps.innerHTML = `<li><span class="install-step-ico" aria-hidden="true">1</span><span>${escapeHtml(L(S['install.' + k + '.step1']))}</span></li>` +
      `<li><span class="install-step-ico" aria-hidden="true">2</span><span>${escapeHtml(L(S['install.' + k + '.step2']))}</span></li>`;
  }
  if (hint) hint.textContent = L(S['install.' + k + '.hint']);
  return plat;
}

function openInstallModal() {
  const m = $('install-modal');
  if (!m) return;
  renderInstallGuide();
  m.hidden = false;
  const ok = $('install-modal-ok');
  if (ok) ok.focus();
}

function closeInstallModal() {
  const m = $('install-modal');
  if (!m) return;
  m.hidden = true;
  const btn = $('btn-install');
  if (btn && !btn.hidden) btn.focus();
}

function onInstallClick() {
  try { fateTrack('installClick'); } catch (_) {}
  if (deferredInstallPrompt) {
    const ev = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      ev.prompt();
      if (ev.userChoice && ev.userChoice.then) {
        ev.userChoice.then(() => { syncInstallButton(); }).catch(() => {});
      }
    } catch (_) {
      openInstallModal();
    }
    return;
  }
  // No native prompt → device-specific guide (Android Chrome / iOS Safari / desktop browser).
  openInstallModal();
}

/* ---------- v2.4 — top share button (OS share sheet or clipboard copy) ---------- */
async function onShareClick() {
  try { fateTrack('shareClick'); } catch (_) {}
  const url = 'https://fate.zlbu.kr/';
  const text = L(S['share.text']);
  if (navigator.share) {
    try { await navigator.share({ title: text, text: text, url: url }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast(L(S['share.copied']));
  } catch (_) {
    toast(L(S['share.fail']));
  }
}
function initShareButton() {
  const btn = $('btn-share-top');
  if (btn) btn.addEventListener('click', onShareClick);
}

/* ---------- v2.4 — home modes: 사주 / 궁합 / 타로 · 점괘카드 ---------- */
function syncHeroMode() {
  const hero = $('home-hero');
  if (hero) hero.classList.toggle('hidden', !(currentMode === 'saju' && currentStep === 1));
  const steps = document.querySelector('.steps');
  if (steps) steps.classList.toggle('hidden', currentMode !== 'saju');
  document.querySelectorAll('.hero-card').forEach(b => b.classList.toggle('active', b.dataset.gotoMode === currentMode));
}
function setMode(mode, opts) {
  if (V28_MODES.indexOf(mode) < 0) return;
  currentMode = mode;
  try { document.body.setAttribute('data-mode', mode); } catch (_) {}
  V28_MODES.forEach(m => {
    const el = $('mode-' + m);
    if (el) el.classList.toggle('hidden', m !== mode);
  });
  document.querySelectorAll('.home-tab').forEach(b => {
    const on = b.dataset.mode === mode;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
    b.setAttribute('tabindex', on ? '0' : '-1');
  });
  const initTab = function () {
    if (mode === 'compat' && typeof initCompatTab === 'function') initCompatTab();
    if (mode === 'tarot' && typeof initTarotHome === 'function') initTarotHome();
    if (mode === 'iching' && typeof initIchingTab === 'function') initIchingTab();
    if (mode === 'dream' && typeof initDreamTab === 'function') initDreamTab();
    if (mode === 'fengshui' && typeof initFengshuiTab === 'function') initFengshuiTab();
  };
  if (mode === 'saju' || window.__fateExtrasReady) initTab();
  else ensureExtras().then(initTab);
  if (typeof v28WireOnce === 'function') v28WireOnce();
  syncHeroMode();
  try { fateTrackModeEnter(mode); } catch (_) {}
  if (!(opts && opts.keepScroll)) window.scrollTo({ top: 0, behavior: 'smooth' });
}
function initModeTabs() {
  document.querySelectorAll('.home-tab').forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });
  document.querySelectorAll('[data-goto-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.gotoMode;
      if (m === 'saju') { setMode('saju'); setStep(1); }
      else setMode(m);
    });
  });
  setMode('saju', { keepScroll: true });
}

function initPWAInstall() {
  syncInstallButton();

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    syncInstallButton();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    toast(Sget('install.done'));
    syncInstallButton();
  });

  const btn = $('btn-install');
  if (btn) btn.addEventListener('click', onInstallClick);
  const closeBtn = $('install-modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeInstallModal);
  const okBtn = $('install-modal-ok');
  if (okBtn) okBtn.addEventListener('click', closeInstallModal);
  const modal = $('install-modal');
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeInstallModal(); });
  document.addEventListener('keydown', (e) => {
    const m = $('install-modal');
    if (e.key === 'Escape' && m && !m.hidden) closeInstallModal();
  });

  // v3.1 — service worker v12: 정적 자산/HTML 은 캐시 우선 + 뒤에서 갱신, /api·결제·POST·교차출처는 건드리지 않음.
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }
}

/* ============================================================
   FateLens v3.1 — 로딩 최적화: 탭 전용 코드(app-tabs.js) 지연 로딩
   · 첫 화면(사주)에 필요 없는 궁합·타로·화투·트럼프·결단·전생·꿈·징조·풍수·택일 코드는
     app-tabs.js 로 따로 두고, 그 탭을 열거나 타로 뽑기·리포트를 그릴 때만 내려받는다.
   ============================================================ */
const FATE_EXTRAS_URL = '/app-tabs.js?v=c843e525';
let __fateExtrasPromise = null;
function ensureExtras() {
  if (window.__fateExtrasReady) return Promise.resolve();
  if (__fateExtrasPromise) return __fateExtrasPromise;
  __fateExtrasPromise = new Promise(function (resolve) {
    const s = document.createElement('script');
    s.src = FATE_EXTRAS_URL;
    s.async = true;
    s.onload = function () {
      window.__fateExtrasReady = true;
      try { if (typeof v28RefreshAll === 'function') v28RefreshAll(); } catch (_) {}
      try { if (typeof refreshCompatIfShowing === 'function') refreshCompatIfShowing(); } catch (_) {}
      resolve();
    };
    s.onerror = function () { __fateExtrasPromise = null; if (s.parentNode) s.parentNode.removeChild(s); resolve(); };
    document.head.appendChild(s);
  });
  return __fateExtrasPromise;
}

/* ---------- Init ---------- */
function initApp() {
  ownerUnlocked = readOwnerFlag();
  /* v2.6 — 즐부허브 자동 로그인: ?auth_code= 를 URL 에서 먼저 지우고(서버 교환 전에) 연동 배지를 그린다 */
  if (typeof initFateHubLink === 'function') initFateHubLink();
  let qMode = null;
  let hadOwnerParam = false;
  try {
    const usp = new URLSearchParams(location.search);
    const qLang = usp.get('lang');
    qMode = usp.get('mode');
    if (usp.get('notrack') === '1') { try { sessionStorage.setItem('fatelens_notrack', '1'); } catch (_) {} }
    const savedLang = localStorage.getItem('fatelens_lang');
    if (qLang === 'en' || qLang === 'ko') {
      lang = qLang;
      localStorage.setItem('fatelens_lang', lang);
    } else if (savedLang === 'en' || savedLang === 'ko') lang = savedLang;
    const ownerParam = usp.get('owner');
    if (ownerParam) {
      hadOwnerParam = true;
      try { sessionStorage.setItem('fatelens_owner_seen', '1'); } catch (_) {}
      tryOwnerUnlock(ownerParam).then(ok => {
        if (!ok) return;
        try {
          usp.delete('owner');
          const qs = usp.toString();
          history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
        } catch (_) {}
        if (currentStep === 3 && lastData) renderReport(lastData);
        if (typeof refreshCompatIfShowing === 'function') refreshCompatIfShowing();
        if (typeof v28RefreshAll === 'function') v28RefreshAll();
        toast(Sget('owner.unlocked'));
      });
    }
  } catch (_) {}

  bindPhotoInput('in-face', 'face-preview', 'face');
  bindPhotoInput('in-palm', 'palm-preview', 'palm');

  populateDateSelects(1992, 5, 14);
  renderChips();
  applyStaticI18n();
  updateLivePreview();

  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang-btn')));
  });

  $('in-year').addEventListener('change', () => { syncDayOptions(); updateLivePreview(); });
  $('in-month').addEventListener('change', () => { syncDayOptions(); updateLivePreview(); });
  $('in-day').addEventListener('change', updateLivePreview);
  document.querySelectorAll('[data-gender]').forEach(btn => btn.addEventListener('click', () => {
    gender = btn.dataset.gender;
    document.querySelectorAll('[data-gender]').forEach(b => b.classList.toggle('selected', b === btn));
  }));
  document.querySelectorAll('[data-dim]').forEach(btn => btn.addEventListener('click', () => {
    const dim = Number(btn.dataset.dim);
    mbti[dim] = btn.dataset.val;
    document.querySelectorAll(`[data-dim="${dim}"]`).forEach(b => b.classList.toggle('selected', b === btn));
    $('mbti-out').textContent = mbti.join('');
  }));
  document.querySelectorAll('[data-topic]').forEach(btn => btn.addEventListener('click', () => {
    topic = btn.dataset.topic;
    document.querySelectorAll('[data-topic]').forEach(b => b.classList.toggle('selected', b === btn));
  }));
  $('btn-to-tarot').addEventListener('click', () => { $('err-1').style.display = 'none'; shuffleDeck(); setStep(2); });
  $('btn-shuffle').addEventListener('click', shuffleDeck);
  $('btn-back-1').addEventListener('click', () => setStep(1));
  $('btn-to-report').addEventListener('click', showReport);
  $('btn-restart').addEventListener('click', () => setStep(1));
  $('btn-copy').addEventListener('click', () => {
    const box = $('copy-box');
    box.textContent = lastReportText;
    box.classList.toggle('hidden');
    if (!box.classList.contains('hidden')) toast(Sget('toast.copyHint'));
  });

  // Restore saved preferences (기기 저장 → 공용 applyBasicProfile; 계정 보관분은 restoreSavedPhotos 가 덮어 복원)
  try {
    const saved = localStorage.getItem('last_profile');
    if (saved) applyBasicProfile(JSON.parse(saved));
  } catch (_) {}

  /* v2.9 — 기본 정보(생년월일·시간·이름·성별·MBTI 등) 기기 자동 저장: 바꿀 때마다 last_profile에 기록해
     재방문 시 바꾸지 않는 한 그대로 유지한다. */
  ['change', 'input'].forEach(function (ev) {
    const s1 = $('step-1');
    if (s1) s1.addEventListener(ev, saveBasicProfile);
  });
  const s1el = $('step-1');
  if (s1el) s1el.addEventListener('click', function () { setTimeout(saveBasicProfile, 0); });
  if (typeof initPhotoConsentUi === 'function') initPhotoConsentUi();

  initPWAInstall();
  initShareButton();
  initModeTabs();
  if (V28_MODES.indexOf(qMode) >= 0 && qMode !== 'saju') setMode(qMode, { keepScroll: true });
  initOwnerStatsUi();
  initFateVisitTracking(currentMode, hadOwnerParam);
  updateLivePreview();
  bindPayCheckUi();
  initPaidState();
  /* v3.1 — 첫 화면 그리기는 app-tabs.js 없이 끝낸다. 사용자가 화면을 만지기 시작하면(첫 터치·스크롤·키)
     그때 미리 받아 두어 탭 전환이 첫 탭에서도 기다리지 않게 한다. */
  try {
    ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(function (ev) {
      window.addEventListener(ev, function () { ensureExtras(); }, { once: true, passive: true });
    });
  } catch (_) {}
}

function bindPayCheckUi() {
  const ok = $('pay-check-ok');
  if (ok) ok.addEventListener('click', hidePayCheck);
  document.addEventListener('keydown', (e) => {
    const pc = $('pay-check');
    if (e.key === 'Escape' && pc && !pc.hidden && !pc.classList.contains('is-loading')) hidePayCheck();
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();
