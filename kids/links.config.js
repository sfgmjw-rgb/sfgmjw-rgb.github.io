/*
 * Cute Animal Maker Studio — 풀버전 상품 링크 설정
 * ------------------------------------------------------------
 * 무료 제작기 화면 하단의 "풀버전 자료" 카드는 이 파일만 고치면 됩니다.
 *  - products 배열에서 항목을 지우거나 추가하면 카드가 자동으로 다시 그려집니다.
 *  - url 이 "PLACEHOLDER" 로 시작하면 그 카드는 숨겨집니다(허위 링크 방지).
 *  - 아래 Gumroad URL 은 실제 공개된 상품 주소입니다(2026-12-22 기준).
 *    · 7호 fmzuul  색칠·미로 38p
 *    · 8호 rytkxn  스터디·습관 트래커
 *    · 10호 ayjnb  유아 따라쓰기 워크시트
 *    · 11호 tifeci 동물 요소 50종
 *    · 12호 gikvej 겨울방학 생활계획표 16p
 *  - 크몽 링크는 아직 승인 대기 중이라 PLACEHOLDER 로 두었습니다.
 *    승인 후 kmong.url 에 실제 주소를 넣으면 크몽 버튼이 자동으로 나타납니다.
 */
window.KIDDO_LINKS = {
  siteUrl: 'https://sfgmjw-rgb.github.io/kids/',
  gumroadProfile: 'https://6381399421573.gumroad.com',
  kmong: {
    // 승인 후 예: 'https://kmong.com/@멋있는아몬드0584'
    url: 'PLACEHOLDER_KMONG_PROFILE',
    labelKo: '크몽에서도 만나요 →',
    labelEn: 'Find us on Kmong →'
  },
  products: [
    {
      id: 'p12',
      animal: 'panda',
      badgeKo: 'NEW',
      badgeEn: 'NEW',
      titleKo: '귀여운 동물 겨울방학 생활계획표 & 칭찬 스티커판 16쪽',
      titleEn: 'Cute Animal Winter Break Routine & Reward Chart Pack (16 pages)',
      descKo: '24시간 원형 생활계획표, 주간 루틴표, 10·20·30칸 칭찬 스티커판, 보상 쿠폰북까지. A4 16쪽 국·영문 PDF + 투명 스티커 16종.',
      descEn: '24-hour circular routine, weekly habit table, 10/20/30-slot reward charts and coupon book. 16-page A4 PDF (KR + EN) + 16 transparent stickers.',
      price: '$2.99',
      url: 'https://6381399421573.gumroad.com/l/gikvej'
    },
    {
      id: 'p7',
      animal: 'fox',
      badgeKo: '',
      badgeEn: '',
      titleKo: '어린이 동물 색칠·미로·점잇기 38쪽',
      titleEn: 'Kids Animal Coloring, Maze & Dot-to-Dot Pack (38 pages)',
      descKo: '귀여운 동물 색칠공부 14쪽, 미로 8쪽, 점잇기·틀린그림·짝찾기와 정답지까지. A4 38쪽 국·영문 PDF.',
      descEn: '14 coloring pages, 8 mazes, dot-to-dot, spot-the-difference, matching and answer keys. 38-page A4 PDF (KR + EN).',
      price: '$2.99',
      url: 'https://6381399421573.gumroad.com/l/fmzuul'
    },
    {
      id: 'p8',
      animal: 'hamster',
      badgeKo: '',
      badgeEn: '',
      titleKo: '카와이 동물 스터디·습관 트래커 (PDF·엑셀)',
      titleEn: 'Kawaii Animal Study & Habit Tracker (PDF + Excel)',
      descKo: '굿노트 하이퍼링크 PDF 14쪽, 수식 자동 통계 엑셀 워크북, 투명 동물 아이콘 24종 번들.',
      descEn: '14-page hyperlinked GoodNotes PDF, auto-calculating Excel workbook and 24 transparent animal icons.',
      price: '$2.99',
      url: 'https://6381399421573.gumroad.com/l/rytkxn'
    },
    {
      id: 'p10',
      animal: 'bunny',
      badgeKo: '',
      badgeEn: '',
      titleKo: '유아 동물 따라쓰기 워크시트 69쪽',
      titleEn: 'Cute Animal Tracing Workbook for Toddlers (69 pages)',
      descKo: '선 긋기·숫자·한글 자음·알파벳 A~Z 따라쓰기, 내 이름 쓰기와 칭찬 상장까지. 국·영문 PDF.',
      descEn: 'Line practice, numbers, Korean consonants, A–Z tracing, my-name page and a praise certificate. KR + EN PDF.',
      price: '$2.99',
      url: 'https://6381399421573.gumroad.com/l/ayjnb'
    },
    {
      id: 'p11',
      animal: 'cat',
      badgeKo: '',
      badgeEn: '',
      titleKo: '귀여운 동물 요소 50종 PNG 팩',
      titleEn: 'Kawaii Animal Element Pack Vol.01 (50 PNGs)',
      descKo: '투명 배경 1024×1024 PNG 50종. 미리캔버스·굿노트·PPT 어디에나 붙이는 카와이 동물 클립아트.',
      descEn: '50 transparent 1024×1024 PNGs — cute animal clipart for MiriCanvas, GoodNotes, slides and more.',
      price: '$2.99',
      url: 'https://6381399421573.gumroad.com/l/tifeci'
    }
  ]
};
