# 오피스텔 상세페이지 작업 인계 (클라우드 → Mac)

작성일: 2026-12-03 · 브랜치: `claude/modest-thompson-krux9v`

## 1. 목표
7개 도메인에 오피스텔(OT) 상세페이지 신설: **가격 · 도면 · 사진 · 옵션** 구성.
순서: 디자인 기획안 → PM 승인 → 구현 → 빌드/브라우저 확인 → 브랜치 push (main 병합·운영배포는 별도 승인).

## 2. 승인된 도메인 ↔ 저장소 (6·7번 저장소는 배포 설정 확인 필요)
| # | 도메인 | 저장소 |
|---|---|---|
| 1 | www.아크원푸르지오청라.site | arkone-cheongna-staff |
| 2 | www.푸르지오청라.site | prugio-cheongna |
| 3 | 푸르지오.site | prugio-site |
| 4 | www.아크원푸르지오.site | arkone-prugio (5번과 동일 빌드) |
| 5 | www.arkone-prugio.site | arkone-prugio |
| 6 | www.청라푸르지오.site | cheongna-prugio-b-restore 또는 cheongna-prugio-b-live-sot (확인 필요) |
| 7 | www.청라아크원푸르지오.site | cheongna-arkone-prugio-main |

## 3. 이 폴더의 자료
- `ot_notice.txt` — 오피스텔 분양광고(2026.11.20) 전문 텍스트. 주요 위치(행번호):
  공급표 211–1299 · 일정 59–70 · Ⅳ 선택품목 1739 · 현관중문 1751 · 벽/바닥 1795 · 조명 1937 · 발코니 1989 ·
  현관수납 2043 · 팬트리 2115 · 드레스룸 2157 · 침실2/3 2265 · 세탁실 2327 · 주방특화 2361 · 냉장고장 2551 ·
  욕실특화 2661 · 빌트인가전 2939 · 유의사항 2977
- `ot_prices.json` — 공급금액 470행(987실 전수, 대지+건물+VAT=합계 검증 완료)
- `parse_price.py` — 재생성: `python3 -I parse_price.py ot_notice.txt ot_prices.json`

## 4. 핵심 수치 (공고 기준)
| 타입 | 세대 | 전용㎡ | 공급㎡ | 계약㎡ | 공급금액 범위 |
|---|---|---|---|---|---|
| 105OA | 141 | 105.8507 | 146.5655 | 221.6891 | 771,400,000 ~ 988,900,000 |
| 105OB | 141 | 105.9997 | 145.7467 | 220.9760 | 791,400,000 ~ 1,040,600,000 |
| 105OC | 94 | 105.9992 | 146.9290 | 222.1579 | 774,000,000 ~ 992,300,000 |
| 105OD | 47 | 105.9949 | 146.9749 | 222.2008 | 814,000,000 ~ 1,043,500,000 |
| 121OA | 141 | 121.9951 | 167.4732 | 254.0546 | 964,800,000 ~ 1,236,900,000 |
| 121OB | 141 | 121.9796 | 168.5005 | 255.0710 | 922,800,000 ~ 1,206,900,000 |
| 136OA | 141 | 136.8426 | 185.5760 | 282.6949 | 1,095,900,000 ~ 1,405,000,000 |
| 136OB | 141 | 136.9776 | 188.2940 | 285.5087 | 1,086,000,000 ~ 1,392,200,000 |

- 일정: 청약 2026.12.07 · 당첨자 발표 12.11 · 계약 12.12–12.13
- 납부: 계약금 5%(1차 1천만원 정액, 2차 30일 내) · 중도금 60%(6회) · 잔금 35%(입주지정일) · VAT 포함
- 옵션: 계약금 10% / 잔금 90%
- 입주 2031.08 예정 · 20층 피난안전층(OT 없음)

## 5. Mac에서 쓸 원본 (Google Drive 데스크톱 동기화 경로에서 직접 읽기)
- 모델하우스 압축본 4개, `오피스텔촬영분` 폴더(유닛 사진·영상), 옵션가격표 사진, 드론 영상(아크원프로젝트.zip 내부 추정)
- 이미지는 webp 변환 후 각 저장소 `public/` 하위에 배치

## 6. 지켜야 할 제약
- 사이트별 상담 대표번호·`tel:` 링크 변경 금지, noindex/검색 설정 유지
- main 병합·운영 배포는 PM 명시 승인 후
- 실제 상담 접수 테스트·알림 발송 금지, 고객정보·직원 연락처 기재 금지
- 금지 표현: 확정수익·무조건 상승·대박·급매·보장·원금 보장 등
- arkone-cheongna-staff: `AGENTS.md` 규칙(`public/__grok/`, `server/` 유지 등), `npm run build`·`npm run typecheck` 통과
- 출처 표기: "오피스텔 분양광고(2026.11.20) 기준, 세부 내용은 공고문 우선"

## 7. 적용 현황 (2026-12-03, 브랜치 `claude/modest-thompson-krux9v`, 모두 main 미병합·운영 미배포)
공통 위젯: `public/ot/`(otd.js·otd.css·ot-data.json·ot-options.json·plans/*.webp 16장). 이 저장소가 원본이며 다른 저장소에는 같은 파일을 복사한다.
- 데이터 재생성: `python3 -I docs/ot-detail/build_ot_data.py docs/ot-detail/ot_prices.json public/ot/ot-data.json public/ot/plans`
- 옵션 검증: `python3 -I docs/ot-detail/verify_options.py` (OK 803 / FAIL 0)
- 마운트: React 는 `src/components/ot-detail.tsx` 의 `<OtDetail headerSelector=… hero={…}/>`, 정적 HTML 은
  `<div data-otd data-otd-base="/ot/" data-otd-header=".header" [data-otd-hero="off"]>` + `/ot/otd.css?v=3` + `/ot/otd.js?v=3`
- 위젯은 전화번호를 다루지 않는다. 상담 버튼은 각 사이트의 기존 번호·tel 링크로 페이지가 직접 그린다.

| # | 저장소 | 기준 | 페이지 | 메뉴·링크 | robots |
|---|---|---|---|---|---|
| 1 | arkone-cheongna-staff | prod e311ab2 병합 | `/officetel` 신규 | 청약안내 하위 '오피스텔 공급금액·평면·옵션' | pageHead 기본(noindex) |
| 2 | prugio-cheongna | prod 6f83d4f | `/officetel` 신규 | 같은 하위 메뉴 | 기본(noindex) |
| 3 | prugio-site | prod 946d7bb | `/officetel` 신규 | 같은 하위 메뉴 | 기본(noindex) |
| 4·5 | arkone-prugio | feat/meta-pixel-20261201 | 기존 `/pages/officetel` 안내 아래 위젯(hero 숨김) | 오피스텔 상위(공식 팝업 유지) 하위 '공급금액·평면·옵션' | 기존 그대로 |
| 6 | cheongna-prugio-b-restore | seo/v112-a2 | 기존 `/officetel` 에 '05 / SCHEDULE · PRICE · PLAN' 띠 | 기존 그대로 | 기존 그대로(색인) |
| 7 | cheongna-arkone-prugio-main | seo/v112-a1 | `/officetel` 신규(officetel.html) | units 의 오피스텔 타입 안내 다음 바로가기 1줄 | noindex,follow, sitemap 미변경 |

주의
- 6번은 `public/` 이 운영 결과물(vercel buildCommand 생략, git 배포 꺼짐). `node src/build.mjs`·`npm test` 를 돌리면 public 이 옛 src 로 덮이거나
  상담 접수 API 를 호출하므로 실행하지 않는다. 정적 서버로 public 만 띄워 확인.
- 4·5번은 `html, body { overflow-x: hidden }` 때문에 sticky 탭이 꺼져, 위젯이 있는 페이지에서만 `overflow-x: clip` 으로 보정(styles.css).
  `npm run build` 가 `scripts/fetch-plan-images.mjs` 로 public/plans 를 바꾸므로 커밋 전 되돌린다.
- 6번 기존 표는 타입을 `1050A`(숫자 0)로, 위젯·분양광고는 `105OA`(영문 O)로 표기한다. 통일 여부는 PM 결정.
- 남은 일: 옵션 3건 원본 사진 대조(1771행 '+', 정수기 모델·색상 짝, 시스템청정환기 모델명) · 병합·배포 승인.

## 8. 갤러리·전단 v3 (2026-12-03, 같은 브랜치)
- 원본 사진은 없다. 견본주택 유닛 사진은 코워크가 만든 전단 v2 PDF 에 들어간 사진(2000px)을 추출해 쓴다.
  유닛이 설치된 4개 타입(105OB·105OD·121OA·136OB)만 3장씩, 나머지 타입은 갤러리를 그리지 않는다.
  사진 목록·캡션은 `build_ot_data.py` 의 PHOTOS, 파일은 `public/ot/photos/ot-{type}-{n}.webp`(웹) /
  `docs/ot-detail/flyer/assets/photos/*.jpg`(전단, PDF 용량 때문에 JPEG). 영상 캡처가 필요하면 같은 이름으로 바꿔 넣고 데이터를 재생성.
- 위젯: 타입 카드 전용면적을 소수 둘째 자리 절사로 통일(105.9997 → 105.99, 전단과 동일). 상세 면적표는 소수 넷째 자리 그대로.
  평면 아래 '견본주택 {타입} 유닛' 사진 3장(누르면 확대), 연출 사진 유의문구 포함. 캐시 무효화를 위해 `?v=3`.
- 전단 v3(A4 8쪽): `node docs/ot-detail/flyer/make_flyer.cjs --fonts <Pretendard woff2 폴더> --out <파일.pdf> [--staff-org … --staff-name … --staff-title …]`
  숫자는 ot-data.json 에서만 가져온다. 담당자 이름은 저장소에 넣지 않고 실행 인자로만 넘긴다(없으면 담당 표기 없이 생성).
  v2 대비: 평 표기 삭제(㎡만), 법인 청약은 은행 지점 방문만 가능(공고 1385행) 추가, '시행 ㈜청라스마트시티 · 시공 대우건설' 추가,
  출처 문구 '오피스텔 분양광고(2026.11.20) 기준, 세부 내용은 공고문 우선'. 견본주택 오픈 12.4(금)은 공고문에 없지만 PM 확정(2026-12-03). v3 인쇄 사용 승인.

## 9. 운영 배포 (2026-12-03, PM 승인)
운영은 main 이 아니라 작업 브랜치를 Vercel production 으로 직접 배포하는 방식이다(각 저장소 main 은 운영보다 뒤처져 있음, git 자동 배포 꺼짐).
이번에도 `claude/modest-thompson-krux9v` HEAD(= 직전 운영 커밋 + 오피스텔 작업만)를 production 으로 새로 빌드했다. main 은 건드리지 않았다.
6번 도메인(www.청라푸르지오.site)은 Vercel 프로젝트 `cheongna-arkone-prugio`(저장소 cheongna-prugio-b-restore)가 서비스한다.

| # | Vercel 프로젝트 | 새 운영 배포 | 직전 운영(롤백 대상) |
|---|---|---|---|
| 1 | arkone-cheongna-staff | dpl_9YopqacgCUHgeB9291w3gTRmtQda (0258088) | dpl_4TxtdnMV2j74EVqpWux31ub6sgv8 (e311ab2) |
| 2 | prugio-cheongna | dpl_DRsLzPstf3TQ89bA47GRwcCFrE8G (daec114) | dpl_4vHWu89T44GogfQbzUjnYg1uyzWH (6f83d4f) |
| 3 | prugio-site | dpl_BNRYwwv8BG7ZcNBTncddqttg5mbV (4abda77) | dpl_6kVgbajs4iT3Kdtc9pFTiFBQjskc (946d7bb) |
| 4·5 | arkone-prugio | dpl_9hG76D3rJUaXztcX1SyLDEL23abs (9a3b106) | dpl_6cSyedfDABDz8euSdBnaMqVUthG2 (80433a1) |
| 6 | cheongna-arkone-prugio | dpl_BdJYyLQtiAiHejaUZFqGnSJYBKgn (3205942) | dpl_4kEzsLEXR1amBtKMJ2EfzZPuqDA8 (306949f) |
| 7 | cheongna-arkone-prugio-main | dpl_EtgtvazAeswzQZY7MomACtxBrrP1 (d089000) | dpl_7AGD5sjkEaQusCQsEVzARCfuHQZH (773a5e9) |

실도메인 확인: 7개 도메인 모두 홈·오피스텔 페이지 200, 위젯·사진 12장 로드, 카드 전용 105.99㎡, 확대 보기, 390폭 가로 넘침 0, 콘솔 에러 0
(검증 브라우저는 광고 픽셀·분석 요청을 막고 돌렸다). 4·5번 메타 픽셀, 6번 FAQ 공고번호 문구 등 직전 운영 내용 유지 확인.

## 10. 상단 오피스텔 배너·기존 오피스텔 안내 삭제 (2026-12-03, PM 지시)
- 상단 배너(`plan-open-bar.js`, 전 페이지 고정 띠) 맨 위에 오피스텔 줄(금색)을 넣었다. 날짜 따라 자동 전환:
  ~12.6 `D-n 오피스텔 청약 12.7(월)` → 12.7 `D-DAY 오늘 오피스텔 청약` → 12.8~11 `당첨자 발표 12.11(금)` → 12.12~13 `정당계약` → 이후 `987실 분양 안내`.
  버튼은 오피스텔 상세(`data-ot`, 기본 `/officetel`, 4·5번은 `/pages/officetel`). 상세 페이지 안에서는 버튼이 '아파트와 비교'로 바뀐다.
  기존 '아파트 vs 오피스텔 비교' 줄은 오피스텔 줄 안 버튼(PC)으로 합쳤다(모바일은 각 사이트 메뉴의 비교 페이지로).
  스크립트는 두 종류: 1·2·3번(staff, 같은 파일) / 4·5·6·7번(hq, 같은 파일). 고칠 때 같은 종류끼리 그대로 복사한다.
- 삭제한 기존 오피스텔 안내(URL 은 유지, 내용만 위젯 하나로):
  - 1~5번: 메뉴의 '오피스텔 오픈예정'·'오피스텔' → 상세 페이지 링크. 'COMING SOON' 팝업·홈 카드(5번 arkone-prugio.site 홈) 삭제.
    옛 주소 `#popup_soon_officetel` 은 상세 페이지로 이동시킨다.
  - 4·5번 `/pages/officetel`: 일정·자격·공급금액 표, FAQ(구조화 데이터 포함) 삭제 → 위젯만.
  - 6번 `/officetel`: COMING SOON 히어로·개요·타입·멀티 발코니·입지·FAQ(구조화 데이터 포함) 삭제 → 위젯만. `/unit` 의 옛 오피스텔 타입표(9월 사업자료, 1050A 표기) 삭제 → 상세 링크.
  - 7번 `units.html`: 옛 '오피스텔 타입 안내'(1050A 표기) 삭제 → 상세 링크. 6·7번 `soon-pop.js` 오피스텔 팝업 삭제.
- 옛 타입 코드(1050A 등)는 PM 지시로 분양광고 표기(105OA 등, 영문 O)로 통일 완료: 3번 `src/data/seo.ts`, 6번 `src/seo.mjs`·`src/content.mjs`·`/unit` FAQ,
  7번 `information.html`·`units.html`·`data/project.json`. 남은 1050A 는 서비스되지 않는 파일뿐이다
  (6번 `__grok/wo33-parked/*.parked`, `docs/official-content/README.md`, `tools/ot_main_20261122.py`).
  6번 `tools/ot_main_20261122.py` 는 옛 오피스텔 본문을 다시 쓰는 생성기라 다시 돌리지 않는다(삭제한 본문·1050A 가 되살아난다).
- 전단 v3.1: 견본주택 오픈 '12.4(금) 예정' → '12.4(금)'(PM 확정). 나머지 v3 와 같다.

## 11. 운영 배포 2차·옵션 원본 대조 (2026-12-03, PM 승인)
- 배너·삭제·표기 통일 운영 배포(모두 READY, 도메인 연결 확인):

| 프로젝트 | 배포 ID | 커밋 | 되돌릴 곳(직전 운영) |
|---|---|---|---|
| arkone-cheongna-staff | dpl_8KDHcgL29ohn6cuoHxUGfqsGiZ8s | 0b1cb5f | dpl_9YopqacgCUHgeB9291w3gTRmtQda |
| prugio-cheongna | dpl_8dkAfwQbo6SnieSaoLhwRUwaVLSL | 5be6ff1 | dpl_DRsLzPstf3TQ89bA47GRwcCFrE8G |
| prugio-site | dpl_AaGhKW4a6egKk1oiqvjedX5hUi7M | c505bbc | dpl_BNRYwwv8BG7ZcNBTncddqttg5mbV |
| arkone-prugio | dpl_HYkRpPGaYrWKScTi3neDx89uueHS | 783c69d | dpl_9hG76D3rJUaXztcX1SyLDEL23abs |
| cheongna-arkone-prugio (6번 저장소 b-restore) | dpl_DeKoM1GuqoM6vnye9a3XWDc5iv9i | ceb5605 | dpl_BdJYyLQtiAiHejaUZFqGnSJYBKgn |
| cheongna-arkone-prugio-main | dpl_4uSnnnYURiE4snMgqBJ3qqggWLcu | 082954d | dpl_EtgtvazAeswzQZY7MomACtxBrrP1 |

- 실서버 확인(7개 도메인, PC 1440·모바일 390): 배너 첫 줄 오피스텔(D-4), 버튼 → 상세 페이지, 위젯 8타입 카드, 옛 오피스텔 문구 없음,
  가로 넘침 0, 콘솔 오류 0. 옛 해시 `#popup_soon_officetel` 은 1·4·5·6·7번에서 상세로 이동. 2·3번 홈(랜딩)은 원래 팝업이 없던 화면이라 홈에 머문다.
  1050A 등 옛 코드: 3·6·7번 주요 페이지 실서버 0건.
- 옵션 원본 대조: Drive `2026950089 청라 아크원 푸르지오 입주자모집광고문.pdf`(오피스텔 분양광고, 61쪽) 표를 이미지로 대조.
  - 현관중문 2안(121OB·136OA·136OB): 공고 표기는 '원슬라이딩 자동중문+ / 시트판넬'. 데이터의 '원슬라이딩 시트판넬 자동중문+' 를
    '원슬라이딩 자동중문 + 시트판넬' 로 고쳤다(27쪽). 금액은 원래 맞았다.
  - 빌트인 정수기: 공고 39쪽 표가 CP-AAS100BDS=화이트, CP-AAS100BW=실버로 같은 줄에 적혀 있다. 데이터와 같다(수정 없음).
  - 시스템청정환기: 공고 39쪽 표의 모델명 칸이 비어 있다. 데이터도 제조사(삼성전자)만 적는다(수정 없음).
  - 그 밖의 옵션 설명 문장도 공고 표와 전수 대조했다(조명·발코니·주방·냉장고장은 줄바꿈 때문에 이미지로 확인). 차이는 현관중문 1건뿐.
- 현관중문 수정 운영 배포(같은 날, 데이터 `ot-options.json` 만 바뀜. 되돌릴 곳은 위 표의 배포 ID):
  staff dpl_Dc14UFZMP1PDVdESxvnwpHJPhmjS · prugio-cheongna dpl_TvnopE4xh12pwSTvXGDBK8qKdsmS · prugio-site dpl_DXLuvb6pYnUo8sbnEj8q7h29kZom ·
  arkone-prugio dpl_2Ta9JmQGUuk7TH94QkUvvt3Wv5b8 · cheongna-arkone-prugio dpl_EdELTU884tuVYKbqLKLE1HUEncxm · main dpl_CjHb1VJDbc3ibi9cZfHe5DZtabwD.
  7개 도메인 상세 페이지에서 121OB 탭 '원슬라이딩 자동중문 + 시트판넬', 105OA 탭 '3연동 자동중문' 표시·오류 0 확인.
  이 HANDOVER 기록 커밋은 문서만 바뀌어 재배포하지 않았다.

## 12. 상단 배너 재디자인·배너 클릭 후 팝업 차단·커피쿠폰 12.6 (2026-12-03, PM 지시)
- 배경: 금색 한 줄이 '띠'로 보여 배너로 인식되지 않는다는 PM 지적. 오피스텔 줄을 사진·배지·큰 버튼이 있는 카드형 배너로 바꿨다.
  - `plan-open-bar.js`(staff형 1~3번, hq형 4~7번 두 벌) 오피스텔 줄만 교체. 사진 `/ot/ot-banner.webp`(400×240, `photos/ot-136ob-2.webp` 거실 창가 크롭).
    `data-ot-img` 로 바꿀 수 있다. 카드 전체가 링크(`.pob-ot__hit`), 버튼은 '타입별 공급금액·평면 보기 →'(모바일 '공급금액 →').
  - 상세 페이지에서는 버튼이 '아파트와 비교 →', 카드 링크는 `#top`.
  - 폭별 확인(360·412·768·900·1024·1280·1440): 가로 넘침 0, 제목 잘림 0, × 버튼 겹침 없음.
- 배너 클릭 후 팝업 차단: 오피스텔 줄 링크를 누르면 `sessionStorage.akp_wo30_skip=1` 을 남기고 떠 있는 팝업을 닫는다.
  `ark-popup-wo30.js` 는 이 값이 있으면 같은 탭에서 다시 열지 않는다(탭을 닫으면 풀린다). 배너를 누르지 않은 방문자는 평소대로 팝업이 뜬다.
  - 확인: 홈 팝업 노출 → 배너 클릭 → 상세 팝업 없음 → 홈 복귀해도 팝업 없음 / 상세 직접 진입은 팝업 노출 / 모바일 사진 영역 클릭도 차단.
    1·4번 빌드 미리보기, 6·7번 로컬 정적 서버에서 통과.
- 커피쿠폰 기간 12.5(토) → 12.6(일): 상단 띠 `(~12.6 일)`, 팝업 카드 `~ 12월 6일(일)까지`, 랜딩 쿠폰 카드 `data-lv1-on="~2026-12-06"`·`~12.6(일)`.
  12.7(월) 0시(KST)부터 세 곳 모두 자동으로 사라진다.
- 손대지 않은 것: 팝업 카드 '견본주택 12월 4일(금) 오픈 예정', prereg.js wo27 '12.4(금) 견본주택 오픈 예정'(자동 노출 꺼짐). 전단 v3.1 처럼 '예정' 삭제 여부는 PM 결정 대기.
- 운영 배포 3차(2026-12-03, PM 지시 '스벅이벤트 12월6일까지로 변경하라'): 위 12번 커밋을 6개 프로젝트 production 으로 배포, READY 확인.
  라이브 7도메인에서 팝업 `~ 12월 6일(일)까지`·상단 띠 `(~12.6 일)`·홈 쿠폰 카드 `~12.6(일)` 확인, 12.5 표기 0.
  - 배포 ID: staff dpl_H2MSS1zudqUVGmTbk27N7cZtUgMi · prugio-cheongna dpl_2nrrGsL5f3nn9EG7TWJzJND4gaz5 · prugio-site dpl_Ga2jVteA6WWsHZVuD8pe6t83xaeS ·
    arkone-prugio dpl_DvjBfG2wkPjxtFemM8rPxsZ2awaF · cheongna-arkone-prugio(b-restore) dpl_3Cq6bfF2bvWWe1qewXJnEs1huUwK · main dpl_67dt3BePm4k26tu1U2uw2BKvpwWP
  - 되돌릴 곳(직전 운영): staff dpl_Dc14UFZMP1PDVdESxvnwpHJPhmjS · prugio-cheongna dpl_TvnopE4xh12pwSTvXGDBK8qKdsmS · prugio-site dpl_DXLuvb6pYnUo8sbnEj8q7h29kZom ·
    arkone-prugio dpl_2Ta9JmQGUuk7TH94QkUvvt3Wv5b8 · b-restore dpl_EdELTU884tuVYKbqLKLE1HUEncxm · main dpl_CjHb1VJDbc3ibi9cZfHe5DZtabwD

## 13. 상가(근린생활시설) 상세 페이지 (2026-12-03, PM 지시 '상가도 마찬가지로 이번에 받은 자료로 업데이트', 공개 승인 '상가 상세페이지 공개 · 아크 피크 다 공개')
- 자료: 근린생활시설 면적·가격표(2026.12.02) 피크원·아크원 2종, 1·2층 점포사이즈 도면, 대지경계선 도로거리, 상가 교육자료(2차).
  교육자료·도면 원본은 '직원 교육용·사업주체/대행사 동의 없이 배포·편집 금지' 표기가 있어 저장소·사이트에 넣지 않았다(이미지 미사용, 사실만 옮김).
- 데이터: `docs/cm-detail/parse_prices.py`(가격표 텍스트 → 96행) → `build_cm_data.py`(정확 금액) → `make_range.py`(공개용, 억원대만) → `public/cm/cm-data.json`.
  - 저장소가 공개(GitHub public)라서 정확 금액 원본(`cm_prices.json`, 정확 금액 cm-data)은 저장소에 두지 않는다. 필요하면 PM 드라이브의 가격표 원본에서 위 순서로 다시 만든다.
  검산: 96행 모두 대지비+건축비=분양가(부가세 별도), +부가세=합계, 부가세=건축비×10%, ㎡×0.3025=평, 전용/계약=전용률. 배치도는 층별로 모든 호실을 정확히 한 번 포함.
- 위젯: `public/cm/cmd.js`·`cmd.css`(`.cmd` 아래로 한정, otd 와 같은 색). 블록 탭(아크원 M5 43 · 피크원 B1 53) → 층(1·2) → 개략 배치도 타일(분양가 억원대 색) → 점포 패널(분양가·부가세·합계·대지비·건축비·3.3㎡당·면적) → 층별 표.
  - 블록 탭 고정은 PC(1024px 이상)만. 모바일은 상단 띠·헤더가 이미 높아 고정하지 않는다.
  - 공개본은 `priceMode:"range"`: 타일·층 버튼·점포 패널·표 모두 억원대(부가세 별도 분양가 기준)만 보이고 '호실별 금액은 상담으로 안내'. 데이터 파일의 `net` 은 억 단위로 내린 값, 부가세·합계·대지비·건축비는 null, `vatRate` 삭제.
  - 정확 금액 공개로 바꾸려면 시행사·대행사 동의 후 `build_cm_data.py` 결과를 그대로 `public/cm/cm-data.json` 에 넣는다(재빌드 불필요, 데이터만 교체).
  - 점포 버튼: 1번·4번·6번·7번 `/register?product=commercial`(6번은 같은 페이지 `#inquiry`, 상가 자동 선택), 2·3번은 /register 가 /visit 으로 넘어가서 기존 대표번호 tel 링크('전화 상담').
- 페이지: 1~3번 `/commercial`, 4번 `/pages/commercial`, 6번 `public/commercial/index.html`(옛 개요·'경명대로' 표기 삭제, FAQ 도로 표기 비즈니스로 28m·첨단동로 20m로 수정), 7번 `commercial.html`(officetel.html 틀).
- 연결: 헤더·전체메뉴 '근린생활시설' 버튼 → 상세 페이지. 'COMING SOON' 상가 팝업 삭제, 옛 해시 `#popup_soon_commercial`·`data-popup-soon="commercial"` 는 상세 페이지로 보낸다.
  홈 랜딩 상업시설 섹션: 문구 '아크원 43개 · 피크원 53개, 총 96개 점포', '점포 배치·분양가 보기' 버튼 추가(기존 전화·등록 버튼 유지). 카드 '구분' 줄 → '점포 아크원 43 · 피크원 53개'.
  - 6·7번 정적 HTML 은 직접 수정(6번 `node src/build.mjs` 는 실행하지 않음 — 다시 생성하면 이 변경이 덮인다).
- 확인: 1~4번 build·typecheck 통과, 6개 빌드(1~4 미리보기, 6·7 정적 서버) PC 1440·모바일 390 에서 타일 선택·층 전환·표→배치도 이동·블록 탭·키보드 화살표, 가로 넘침 0, 콘솔 오류 0(로컬 주소의 기존 supabase CORS 제외).
- PM 결정(2026-12-03): ① 분양가는 억원대만 공개 ② 아크원·피크원 모두 공개 ③ 상세페이지 공개(운영 배포).

## 14. 상단 오피스텔 배너 '클릭' 문구 (2026-12-03, PM 지시 '오피스텔 배너 클릭 오피스텔 보기 같은 문구 삽입')

- 브랜치: 이 작업부터 1~3번 저장소는 `claude/ecstatic-tesla-n0rc8w`. 운영 중인 3차 배포 커밋(1번 3ef490a · 2번 96ba059 · 3번 da51d2d) 위에 쌓았다.
  상가 상세 페이지(§13)와 3차 배포 기록은 `claude/modest-thompson-krux9v` 에만 있다(1번 5228c23 · 2번 2aacfc4 · 3번 945fc3c).
  - 주의: modest-thompson HEAD 를 그대로 운영 배포하면 '클릭' 문구가 빠진 배너로 되돌아간다. 상가를 배포할 때는 상가 커밋을 이 브랜치로 cherry-pick 한 뒤 배포한다(HANDOVER 끝부분 충돌은 두 기록을 모두 남기면 된다).
- 변경(1~3번 `public/plan-open-bar.js`, 세 파일 동일): 오피스텔 카드 버튼 앞에 빨간 '클릭' 표시.
  - 1024 이상: `[클릭] 오피스텔 공급금액·평면 보기 →`, 1100 이상은 옆에 `아파트와 비교 ›`.
  - 1023 이하: `[클릭] 오피스텔 보기 →`. 768 이하(모바일)는 '클릭'을 글자 위에 작게 얹고 화살표 원을 뺐다. 화살표를 두면 390 폭에서 제목 '오피스텔 청약 12.7(월)'이 잘렸다.
  - 오피스텔 상세 페이지 안에서는 `[클릭] 아파트와 비교`(→ /compare).
  - 카드 전체 클릭 영역 aria-label: '클릭하여 오피스텔 보기: 타입별 공급금액·평면'.
- 확인: 1~3번 build·typecheck 통과. 운영 사이트에 새 스크립트를 주입해 360·390·768·1024·1440 폭 확인(가로 넘침 0, 제목 잘림 0, × 겹침 없음).
  1~3번 빌드 미리보기에서 PC 1440·모바일 390 배너 버튼 클릭 → /officetel, 상세 카드 8개, 콘솔 오류 0.
- 운영 배포 4차(2026-12-03, `claude/ecstatic-tesla-n0rc8w`, 1~3번만, 상가 미포함): 1번 dpl_GC8oCpNrv7iZ8zJzfNi8yhAhAbru(a5f7c9b) · 2번 dpl_AfUFBSmsgZMDM891FjoUEsv82vcm(bbe025c) · 3번 dpl_tB7beKYgdGgmnEd6M5aPk1hfPUk8(931a9a0), 모두 READY.
  - 되돌리기 대상(3차): 1번 dpl_H2MSS1zudqUVGmTbk27N7cZtUgMi · 2번 dpl_2nrrGsL5f3nn9EG7TWJzJND4gaz5 · 3번 dpl_Ga2jVteA6WWsHZVuD8pe6t83xaeS.
  - 운영 도메인 확인: 1·2·3번 PC 1440·모바일 390 배너 버튼 클릭 → /officetel, 상세 카드 8개, 가로 넘침 0, 콘솔 오류 0. `/commercial` 은 404(상가 미공개 유지).

## 15. 운영 배포 5차: 상가 상세페이지 공개 (2026-12-03, PM 승인 '상가 상세페이지 공개 · 아크 피크 다 공개 · 대략적인 가격 노출')
- 6개 프로젝트 모두 `claude/ecstatic-tesla-n0rc8w` 에서 배포(1~3번은 배너 '클릭' 수정 위에 상가를 합침). 모두 READY.
  1번 dpl_ChY3ieWCYEy1p6xYd8AUyeDSPi4y(44394a6) · 2번 dpl_7247CS1ybzbZWncxKKWZTUWs9U5Y(7455efc) · 3번 dpl_23A1pwzb7JwiUoDg8mKC7W3NYkfT(fe92bd6)
  4·5번 dpl_DmqE2QHMUiubZ51eF8zSEVH2F2AA(75ee3ce) · 6번 dpl_64jgg47mcMdDh7Uj4r2bDLLaN3ex(b67a652) · 7번 dpl_Ty7apJGkajrDrR1fLGG6RD5FuRWj(b2cec99)
  - 되돌리기 대상: 1번 dpl_GC8oCpNrv7iZ8zJzfNi8yhAhAbru · 2번 dpl_AfUFBSmsgZMDM891FjoUEsv82vcm · 3번 dpl_tB7beKYgdGgmnEd6M5aPk1hfPUk8(4차)
    4·5번 dpl_DvjBfG2wkPjxtFemM8rPxsZ2awaF · 6번 dpl_3Cq6bfF2bvWWe1qewXJnEs1huUwK · 7번 dpl_67dt3BePm4k26tu1U2uw2BKvpwWP(3차).
- 공개 범위: 아크원 43 · 피크원 53, 분양가는 억원대만(§13). 공개 데이터 파일에도 호실별 금액 없음(`make_range.py`).
- 운영 도메인 확인(7개, PC 1440·모바일 390): 상세 페이지 200, 데이터 priceMode range·호실별 금액 없음, 타일 아크원 1층 18·피크원 1층 29,
  화면 글자에 원 단위 금액·'대지비·건축비·부가세 포함 합계' 없음, 가로 넘침 0, 콘솔 오류 0. 1~3번 상단 배너 '클릭' 유지.
- 주의(노출 이력): 2026-12-03 오전 `claude/modest-thompson-krux9v` 에 정확 금액 데이터(cm-data.json 정확 금액, 1번 `docs/cm-detail/cm_prices.json`)를 push 했다.
  1·2·3·4·7번 저장소는 GitHub 공개 저장소라 그 브랜치에서 누구나 볼 수 있다(6번 b-restore 는 비공개). 조치는 PM 결정에 따른다.
  - PM 결정(2026-12-03): 옛 브랜치 `claude/modest-thompson-krux9v` 삭제. 6개 저장소 모두 그 브랜치에만 있는 것은 정확 금액 상가 커밋 1개뿐임을 확인했다(나머지는 새 브랜치에 포함, 열린 PR 0).
    작업 환경에서는 지정 브랜치 외 push·API 삭제가 막혀(403) PM 이 GitHub 웹에서 직접 삭제한다. 삭제 확인 전까지 raw 주소로 정확 금액이 열린다.

## 16. 상가 점포별 정확한 분양가 공개 (2026-12-03, PM 지시 '금액 공개하고 7개 홈페이지 자료를 바탕으로 디자인과 내용 업데이트')
- 7개 도메인 공통 `cm-data.json` 을 정확 금액판(`priceMode:"exact"`, `build_cm_data.py` 결과, 면적·가격표 2026.12.02)으로 교체했다.
  점포 패널: 분양가(부가세 별도)·부가세·부가세 포함 합계·대지비·건축비·전용 3.3㎡당, 층별 표: 분양가·합계(원).
  - PM 은 대행사 배포자료(드라이브 `대행사배포자료.zip`, 138MB)를 근거로 공개를 지시했다. 이 자료는 드라이브 연결 도구 10MB 한도로 아직 받지 못해 가격표 날짜·금액 대조는 받은 뒤 한다.
  - 다시 억원대만 보이려면 `docs/cm-detail/make_range.py` 로 변환한 파일을 넣는다(§13).
- §15 의 옛 브랜치 정확 금액 노출 건은 이번 공개로 긴급성이 사라졌다(삭제는 PM 선택).
- 운영 배포 6차(2026-12-03, `claude/ecstatic-tesla-n0rc8w`):
  | 프로젝트 | 커밋 | 배포 ID |
  |---|---|---|
  | arkone-cheongna-staff | 6fc3562 | dpl_B8EUbhxsjWknMeXezcXqCo6Z5zN2 |
  | prugio-cheongna | dddec35 | dpl_CKDEv87Zdu5SnTM5eqAx5AgWNzzf |
  | prugio-site | f3d668d | dpl_GD21e3qLeQaGFTEE339porHTUrn4 |
  | arkone-prugio(4·5번 도메인) | efc1821 | dpl_FhbYWxWQxjFL8ww526C9AkxgXmiA |
  | cheongna-arkone-prugio(b-restore) | 3dfda47 | dpl_9Mtmq58bLVCBpgXk7VQQStXcybJt |
  | cheongna-arkone-prugio-main | 9a6d063 | dpl_7HHZevJoM5hSH2fTiJ6k8tPSaC7h |
  - 되돌림 대상은 §15 의 5차 배포 ID(억원대판)다.
  - 운영 확인: 7개 도메인 상가 상세(PC 1440·모바일 390) 모두 `priceMode:"exact"`, 점포 패널 원 단위 금액·부가세 포함 합계 표시, 가로 넘침 0, 콘솔 오류 0.
  - 범례(3억원대~6억원대)와 층 선택 칩의 층별 가격대 요약은 정확 금액 모드에서도 의도적으로 남긴 표기다.

## 17. 대행사 배포자료 반영: 상가 v3·오피스텔 오픈 이벤트·공급안내 대조 (2026-12-03, PM 지시·승인)
- 근거 자료(저장소에 넣지 않음, PM 드라이브·Mac `직원용/대행사배포자료`): OT 오픈 집객 이벤트 계획안(공지용, 12.01), 근린생활시설 공급방식(12.02), 애비뉴 리플렛(12.03), OT 공급안내 6p(11.30). `1130_OT 분양안내 최종확인용`(80MB)은 이미지 PDF라 드라이브 도구로 글자를 읽지 못했다.
- 상가 위젯 v3(`cmd.js?v=3`): 리플렛 CG 히어로(`cm/img/hero.webp`), 핵심 포인트 4가지, 블록·층별 배치도 CG(`cm/img/{m5,b1}-{1,2}f.webp`), 공급 방식(다구좌 우선 → 단일 점포 선착순, 우선순위 4단계, 실수요자 기준). 금액·면적·배치 데이터는 바꾸지 않았다. 데이터 변환: 스크래치 `cm_v3_data.py`.
  - 넣지 않은 내부 사항: 영업 패널티, 다구좌 제외 점포 목록, 조건부 일정, 접수 마감 시각, 리플렛의 수익 연상 문구·인근 상가 비교 문구.
- 오피스텔 위젯(`otd.js?v=4`): `ot-data.json` 의 `event` 6개 항목(오픈 경품 추첨·FIND the ONE!·초대 고객 사은품·푸드트럭·청약 인증 코스트코 회원권·오픈 이후 사은품). 항목별 `end`(한국시간)가 지나면 숨기고, `until`(12.13 0시) 이후 섹션 전체를 숨긴다. 모바일은 가로 스와이프. 영업직원 초대문자 발송일 같은 내부 운영 문구는 넣지 않았다.
  - 상단 `facts`: 청약신청금 100만원, 계약금 5%·중도금 60%·잔금 35%, 중도금 무이자 융자알선 예정(정당계약), 입주예정 2031년 8월.
  - 공급안내 6p 대조: 8타입 실수·라인·면적 6종·대지지분, 층 구간(2~17/18~33/34~49)별 실수와 최고/최저 호실의 대지비·건축비·부가세·합계·계약금 2차·중도금·잔금 336개 값이 `ot-data.json` 과 모두 일치(스크래치 `cmp_6p.py`).
- 운영 배포 7차(2026-12-03, `claude/ecstatic-tesla-n0rc8w`):
  | 프로젝트 | 커밋 | 배포 ID |
  |---|---|---|
  | arkone-cheongna-staff | 25b65b9 | dpl_2mLxbG12EY2LGAg8aAmyHEPQNpGb |
  | prugio-cheongna | b8aaba1 | dpl_7imrbuUuXRPAuMUsPWFHY1GDNnFD |
  | prugio-site | 6104915 | dpl_7ZwRYAfjfnoZVkfijDNMuyn3MrHp |
  | arkone-prugio(4·5번 도메인) | 7c963e7 | dpl_FHNxseaFYfqagFZEygPXL7dMULSR |
  | cheongna-arkone-prugio(b-restore) | 9ebdd30 | dpl_58mK2Eqh9xw57rKpS9toJb94VmoZ |
  | cheongna-arkone-prugio-main | 3c48684 | dpl_EpaDTC9HgytyfaFX3NW6ZV6PXBBt |
  - 되돌림 대상은 §16 의 6차 배포 ID다.
  - 운영 확인(배포 직후): 7개 도메인 상가 상세·오피스텔 상세(PC 1440·모바일 390) 모두 히어로 CG·핵심 포인트 4개·층별 배치도 로드, 오픈 이벤트 6개 표시, 상단 핵심 조건 4개 표시, 가로 넘침 0, 콘솔 오류 0. 시각을 바꿔 본 확인: 12.6 18시에는 4개, 12.13 1시에는 이벤트 섹션 숨김.
  - 2번 도메인은 curl 요청에 403을 돌려주지만(봇 차단) 브라우저 접속은 정상이다.
