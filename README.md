# investment-radar
Investment Event Radar

---

## Investment Radar 웹사이트 (정적 사이트, GitHub Pages)

매일 오전 7시 미국장, 오후 4시 한국장 투자 이벤트 레이더 보고서를 날짜별로 쌓아 두고 열람하는 정적 웹사이트입니다. HTML/CSS/JavaScript만 사용하며 서버나 빌드 과정이 없습니다.

공개 저장소입니다. API 키, 비밀번호, 개인 투자 정보(보유 종목, 계좌 등)는 올리지 않습니다.

### 파일 구조

```
index.html                  메인 페이지 (보고서 목록, 검색, 미국장/한국장 필터)
assets/style.css            공통 스타일 (다크 네이비 테마, 반응형)
assets/app.js               목록 렌더링과 검색
data/reports.json           보고서 목록 데이터 (메인 페이지가 읽음)
reports/us/YYYY-MM-DD.html  미국장 개별 보고서 (독립 HTML)
reports/kr/YYYY-MM-DD.html  한국장 개별 보고서 (독립 HTML)
```

### data/reports.json 형식

```json
{
  "version": 1,
  "reports": [
    {
      "id": "us-2026-12-04",
      "date": "2026-12-04",
      "market": "US",
      "title": "미국 투자 이벤트 레이더 · 2026년 12월 4일 (금)",
      "summary": "목록에 보일 1~2문장 요약",
      "dataCutoff": "2026-12-04 06:30 KST",
      "url": "reports/us/2026-12-04.html",
      "tags": ["엔비디아", "FOMC"],
      "tickers": ["NVDA"]
    }
  ]
}
```

| 필드 | 필수 | 설명 |
| --- | --- | --- |
| id | 예 | 고유값. `us-YYYY-MM-DD` 또는 `kr-YYYY-MM-DD` |
| date | 예 | 보고 날짜 `YYYY-MM-DD` (한국시간 기준) |
| market | 예 | `US`(미국장) 또는 `KR`(한국장) |
| title | 예 | 보고서 제목 |
| summary | 예 | 목록용 요약 |
| dataCutoff | 아니오 | 자료 기준 시각, 예 `2026-12-04 06:30 KST` |
| url | 예 | 저장소 루트 기준 보고서 HTML 경로 |
| tags, tickers | 아니오 | 키워드 검색 대상 |

같은 `date`의 `US`와 `KR` 보고서는 메인 페이지에서 한 날짜 아래에 묶여 보입니다. 목록은 날짜 최신순으로 정렬됩니다. 한쪽만 있으면 다른 쪽은 "아직 없음"으로 표시됩니다.

### 보고서 추가 방법 (자동화 프로그램용)

1. `reports/us/` 또는 `reports/kr/`에 `YYYY-MM-DD.html`을 만듭니다. `reports/us/2026-12-04.html`을 템플릿으로 쓰면 됩니다.
2. `data/reports.json`의 `reports` 배열에 항목을 하나 추가합니다. 기존 항목은 지우지 않습니다.
3. 두 파일을 같은 커밋으로 올립니다. 배포는 GitHub Pages가 자동으로 합니다.

### 개별 보고서 HTML 구성

제목·작성일, 자료 기준 시각, 핵심 이벤트 요약, 이벤트별 배경과 상세 내용, 관련 기업·종목, 주가·시장 영향, 투자 관점의 해석, 확인된 사실과 추정·전망 구분(`확인 사실` / `보도·추정` / `확인 불가` 배지), 참고한 기사·공시·공식 발표의 원문 링크. 확인하지 못한 링크는 만들지 않고 "원문 링크 미확인"으로 적습니다.

### 안내

이 사이트는 이벤트 분석 자료이며 종목 추천이나 매매 조언이 아닙니다.
