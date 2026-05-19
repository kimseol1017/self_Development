# SELF — 자기계발 대시보드 (웹 앱)

순수 정적 사이트 + PWA. 백엔드 없음. Vercel에 바로 배포 가능.

---

## 📁 파일 구조

```
self-webapp/
├── index.html      ← 전체 앱 (HTML + CSS + JS 단일 파일)
├── manifest.json   ← PWA 메타데이터 (앱 이름, 아이콘, 테마 색상)
├── sw.js           ← Service Worker (오프라인 캐싱)
├── icon.svg        ← 앱 아이콘 (SVG)
├── icon-192.png    ← PWA 아이콘 192×192 (직접 생성 필요, 아래 참고)
├── icon-512.png    ← PWA 아이콘 512×512 (직접 생성 필요)
└── vercel.json     ← Vercel 배포 설정 (보안 헤더, 캐시 정책)
```

> **아이콘 PNG 생성 방법**
> [svg-to-png 변환 사이트](https://svgtopng.com/)에서 `icon.svg`를
> 192×192, 512×512 두 가지 사이즈로 변환 후 저장하세요.

---

## 🚀 Vercel 배포 (3단계)

### 방법 A — GitHub 연동 (권장, 자동 배포)

1. **GitHub에 레포 생성** → 이 폴더 파일 전체를 push
2. **vercel.com** 접속 → `Add New Project` → GitHub 레포 선택
3. **설정 그대로** → `Deploy` 클릭

배포 완료 후 `https://your-name.vercel.app` 주소 발급 완료 🎉

### 방법 B — Vercel CLI (터미널)

```bash
npm install -g vercel   # Vercel CLI 설치
cd self-webapp
vercel                  # 처음 실행 시 로그인 안내
```

### 방법 C — 드래그 앤 드롭

vercel.com → `Add New Project` → **폴더 전체를 드래그** → Deploy

---

## 📱 PWA 설치

배포된 URL을 브라우저에서 열면:
- **Chrome/Edge**: 주소창 오른쪽 설치 아이콘 또는 상단 "⊕ 앱으로 설치" 버튼
- **iOS Safari**: 공유 버튼 → "홈 화면에 추가"
- **Android Chrome**: 하단 배너 또는 메뉴 → "앱 설치"

---

## 💾 데이터 저장 방식

| 항목 | 저장 위치 | 비고 |
|------|----------|------|
| 임시 메시지 | `localStorage (self.draft)` | 자동저장 (2초 딜레이) |
| 저장된 기록 | `localStorage (self.messages)` | 날짜별 분류 |
| Todo 목록 | `localStorage (self.todos)` | 완료/삭제 즉시 반영 |

> ⚠️ localStorage는 **같은 브라우저, 같은 도메인**에서만 접근 가능합니다.
> 브라우저 데이터를 지우면 함께 삭제됩니다.

---

## 🔑 Anthropic API 키 (Claude 추천 요소)

`index.html` 상단:
```js
const ANTHROPIC_API_KEY = 'YOUR_API_KEY_HERE';
```
[console.anthropic.com](https://console.anthropic.com) 에서 발급 후 입력.
명언(오늘의 영감)은 키 없이 동작합니다.
