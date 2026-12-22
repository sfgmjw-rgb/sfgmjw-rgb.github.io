# BillCraft Tools — 무료 셀러 마진 계산기 퍼널 사이트

무료 셀러 마진 계산기 + 무료/유료 도구 카드로 구성된 **정적 1페이지 사이트**입니다.
공개 주소: **https://sfgmjw-rgb.github.io** (저장소 `sfgmjw-rgb/sfgmjw-rgb.github.io` · GitHub Pages · HTTPS)

외부 요청·CDN·추적·쿠키·결제가 없으며, 판매는 모두 외부 마켓(Gumroad·Chrome 웹 스토어)으로 링크합니다.

| 파일 | 역할 |
|---|---|
| `index.html` | 랜딩 + 실제 작동하는 셀러 마진 계산기 + 도구 카드 5개(무료 동물 제작기 `/kids/` 포함) |
| `kids/` | 13호 무료 동물 이름표·시간표·칭찬판 제작기 (`https://sfgmjw-rgb.github.io/kids/`) — 하단에 셀러 마진 계산기로 돌아가는 `../` 링크 포함 |
| `robots.txt` | 크롤러 안내 · `/kids/sitemap.xml` 연결 |
| `styles.css` | 파스텔 반응형 스타일 (데스크톱·모바일) |
| `app.js` | 마진·손익분기·목표마진가 계산, 프리셋 5종, 링크 활성화 |
| `links.config.js` | 판매·스토어 URL 설정 (카드 링크 4개) |
| `.nojekyll` | Jekyll 처리 없이 그대로 정적 배포 |
| `verification.json` | 최근 정적 검사 결과 기록 |

---

## 1. 로컬에서 확인

```bash
cd projects/ai-revenue/product-09-new-channels-blueprint/funnel-site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

- 프리셋(스마트스토어 6% / 쿠팡 11% / Gumroad 10%+$0.50 / Payhip 5%+PayPal 4.4%+$0.30)은 **편집 가능한 추정 기본값**입니다. 실제 수수료율은 각 셀러센터에서 확인하세요.

---

## 2. 링크 설정 (`links.config.js`)

2026-12-20 기준 연결된 링크:

| 키 | 카드 | URL |
|---|---|---|
| `chromeExtension` | SellerMargin & TableSnap (크롬 확장) | https://chromewebstore.google.com/detail/ncbolobaanigdkgoikendhdilgeoipjg |
| `billcraftPro` | BillCraft — 견적서·마진 계산기 (KR/EN) | https://6381399421573.gumroad.com/l/taoenz |
| `studyTracker` | 카와이 동물 스터디 플래너 (PDF·엑셀) | https://6381399421573.gumroad.com/l/rytkxn |
| `stickers` | 동물 스티커 · 플래너 PDF 번들 | https://6381399421573.gumroad.com/l/brmbzm |
| (내부 링크) | 동물 이름표·시간표·칭찬판 만들기 (무료) | `/kids/` — `links.config.js` 키 없이 일반 상대 링크 |

- 값이 `PLACEHOLDER`로 시작하면 `app.js`가 해당 카드 링크를 "준비 중"으로 잠급니다. 새 상품이 공개되면 `links.config.js`의 값만 실제 URL로 바꿔 commit·push하면 링크가 자동으로 활성화됩니다.
- 카드 버튼 문구(`index.html`의 `card-link`)는 링크 대상(Chrome 웹 스토어 / Gumroad)과 같게 맞춰 둡니다.

---

## 3. 변경사항 배포

```bash
cd projects/ai-revenue/product-09-new-channels-blueprint/funnel-site
git add -A
git commit -m "Update funnel site links"
git push origin main
```

- 저장소 `sfgmjw-rgb/sfgmjw-rgb.github.io`(Public, 기본 브랜치 `main`, GitHub 계정 `@sfgmjw-rgb`)에 push하면 1~2분 안에 GitHub Pages에 자동 반영됩니다.
- 반영 확인: `curl -s https://sfgmjw-rgb.github.io/links.config.js` 와 `https://sfgmjw-rgb.github.io/` 응답 200.

---

## 4. 꼭 알아둘 GitHub Pages 정책

GitHub 공식 문서(GitHub Pages limits)에 따르면 GitHub Pages는 **"온라인 비즈니스·전자상거래·상업적 거래를 주된 목적으로 하는 사이트"로 쓰도록 허용되지 않습니다.** 또한 민감한 거래(비밀번호·카드번호 전송)에 쓰면 안 됩니다.

그래서 이 사이트는:
- **결제·장바구니·가격표·카드 입력이 없는 순수 무료 계산기**로 설계했고,
- 유료 상품은 모두 **외부 마켓 링크로만** 연결합니다.

그래도 "판매 퍼널"이라는 성격이 정책 위반으로 해석될 여지를 줄이려면, 트래픽이 붙는 즉시 **Cloudflare Pages / Netlify 무료 플랜** 등 상업적 이용이 허용되는 정적 호스팅으로 옮기는 것을 권장합니다(약관은 사용 직전에 각 서비스에서 확인). 이 사이트는 빌드 없는 순수 정적 파일이라 그대로 옮겨 올 수 있습니다.

---

## 5. 검증 결과

최신 결과는 `verification.json`에 있습니다(2026-12-20 갱신).
- `app.js`가 참조하는 id 14개 모두 `index.html`에 존재, 외부 `http(s)` 리소스 0건, `fetch`/XHR 0건
- 카드 링크 4개 모두 `PLACEHOLDER` 없이 실제 URL 연결, 각 대상 URL HTTP 200 확인
- 카드 버튼 문구와 링크 대상(Chrome 웹 스토어 / Gumroad) 일치 확인
