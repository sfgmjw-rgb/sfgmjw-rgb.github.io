# BillCraft Tools — GitHub Pages 무료 퍼널 사이트

무료 셀러 마진 계산기 + 무료/유료 도구 카드로 구성된 **정적 1페이지 사이트**입니다.
외부 요청·CDN·추적·쿠키·결제가 없으며, 판매는 모두 외부 마켓(Gumroad·크몽·Chrome Web Store)으로 링크합니다.

| 파일 | 역할 |
|---|---|
| `index.html` | 랜딩 + 실제 작동하는 셀러 마진 계산기 + 도구 카드 4개 |
| `styles.css` | 파스텔 반응형 스타일 (데스크톱·모바일) |
| `app.js` | 마진·손익분기·목표마진가 계산, 프리셋 5종, 링크 활성화 |
| `links.config.js` | 판매·스토어 URL 설정 — **`PLACEHOLDER_*` 값을 실제 URL로 교체** |
| `.nojekyll` | Jekyll 처리 없이 그대로 정적 배포 |

---

## 1. 로컬에서 확인

```bash
cd projects/ai-revenue/product-09-new-channels-blueprint/funnel-site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

- 프리셋(스마트스토어 6% / 쿠팡 11% / Gumroad 10%+$0.50 / Payhip 5%+PayPal 4.4%+$0.30)은 **편집 가능한 추정 기본값**입니다. 실제 수수료율은 각 셀러센터에서 확인하세요.
- 링크가 `PLACEHOLDER`인 동안에는 카드 링크가 "준비 중"으로 잠깁니다. 스토어 공개 후 `links.config.js`만 고치면 됩니다.

---

## 2. GitHub Pages 배포 (공개 게시 = 사용자 동의 필요)

이 작업에서는 **push하지 않았습니다.** 공개 저장소에 올리면 누구나 볼 수 있으므로, 사용자 동의 후 메인 에이전트가 실행하세요.

### 준비
- GitHub 계정: `@sfgmjw-rgb` (2026-12-19 생성, 현재 저장소 0개, Pickle GitHub App 설치됨)
- `gh` CLI는 이미 로그인 상태

### 방법 A — 계정 사이트(`sfgmjw-rgb.github.io`)로 배포 (권장, 1회 세팅)
```bash
cd projects/ai-revenue/product-09-new-channels-blueprint/funnel-site
git init -b main
git add .
git commit -m "Add BillCraft free margin calculator landing page"
gh repo create sfgmjw-rgb.github.io --public --source=. --remote=origin --push
gh api -X POST repos/sfgmjw-rgb/sfgmjw-rgb.github.io/pages -f "source[branch]=main" -f "source[path]=/"
# 1~2분 후 https://sfgmjw-rgb.github.io 확인
```
> `gh repo create`와 `gh api ... /pages`는 **공개 저장소 생성·공개 게시**입니다. 사용자가 "올려도 돼"라고 확인하기 전에는 실행하지 마세요.

### 방법 B — 프로젝트 저장소(`billcraft-tools`)로 배포
```bash
cd projects/ai-revenue/product-09-new-channels-blueprint/funnel-site
git init -b main && git add . && git commit -m "Add BillCraft free tools page"
gh repo create billcraft-tools --public --source=. --remote=origin --push
gh api -X POST repos/sfgmjw-rgb/billcraft-tools/pages -f "source[branch]=main" -f "source[path]=/"
# 주소: https://sfgmjw-rgb.github.io/billcraft-tools/
```

### 배포 후
1. `links.config.js`의 4개 `PLACEHOLDER_*`를 실제 URL로 교체 → commit → push
2. Chrome Web Store 상세 설명·크몽·Gumroad 소개문에 이 페이지 링크 추가

---

## 3. 꼭 알아둘 GitHub Pages 정책

GitHub 공식 문서(GitHub Pages limits)에 따르면 GitHub Pages는 **"온라인 비즈니스·전자상거래·상업적 거래를 주된 목적으로 하는 사이트"로 쓰도록 허용되지 않습니다.** 또한 민감한 거래(비밀번호·카드번호 전송)에 쓰면 안 됩니다.

그래서 이 사이트는:
- **결제·장바구니·가격표·카드 입력이 없는 순수 무료 계산기**로 설계했고,
- 유료 상품은 모두 **외부 마켓 링크로만** 연결합니다.

그래도 "판매 퍼널"이라는 성격이 정책 위반으로 해석될 여지를 줄이려면, 트래픽이 붙는 즉시 **Cloudflare Pages / Netlify 무료 플랜** 등 상업적 이용이 허용되는 정적 호스팅으로 옮기는 것을 권장합니다(약관은 사용 직전에 각 서비스에서 확인). 이 사이트는 빌드 없는 순수 정적 파일이라 그대로 옮겨 올 수 있습니다.

---

## 4. 무료 검증 결과

- `app.js`·`links.config.js` QuickJS 문법 검사 OK
- 계산식 독립 Python 구현 대조 12케이스 통과 (부가세 포함/미포함, 프리셋 4종, 적자 케이스, 목표 마진가, 손익분기, 수수료 100% 계산 불가)
- `index.html`에서 `app.js`가 참조하는 id 10개 모두 존재, 외부 `http(s)` 리소스 0건
- 링크 4개는 모두 `PLACEHOLDER` 상태로 "준비 중" 잠금 확인
