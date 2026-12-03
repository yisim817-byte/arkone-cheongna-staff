// 오피스텔 타입별 전단(A4 8쪽) 생성: public/ot/ot-data.json → HTML → PDF.
// 숫자(분양가·면적·실수)는 위젯과 같은 ot-data.json 에서만 가져온다. 손으로 고치지 말고 데이터를 고칠 것.
//
// 실행(저장소 루트에서):
//   node docs/ot-detail/flyer/make_flyer.cjs --fonts <Pretendard woff2 폴더> --out <출력.pdf> \
//     [--staff-org "7총괄 3본부" --staff-name "홍길동" --staff-title "본부장"] [--phone 1833-3872] [--png <미리보기 폴더>]
// 사진은 PDF 용량 때문에 JPEG(assets/photos)를 쓴다. 웹 위젯은 같은 사진의 webp(public/ot/photos)를 쓴다.
// 담당자 이름은 저장소에 넣지 않는다. 실행할 때 인자로만 넘긴다(없으면 담당 표기 없이 만든다).
// 폰트: https://github.com/orioncactus/pretendard 의 packages/pretendard/dist/web/static/woff2/Pretendard-{Regular,Medium,SemiBold,Bold,ExtraBold}.woff2
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "../../..");
const ASSETS = path.join(__dirname, "assets");

function arg(name, def) {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : def;
}

const OUT = path.resolve(arg("out", "ot-flyer.pdf"));
const FONTS = arg("fonts", "");
const PNG = arg("png", "");
const PHONE = arg("phone", "1833-3872");
const SITE = "아크원푸르지오.site";
const STAFF = {
  org: arg("staff-org", ""),
  name: arg("staff-name", ""),
  title: arg("staff-title", ""),
};

const data = JSON.parse(fs.readFileSync(path.join(ROOT, "public/ot/ot-data.json"), "utf8"));

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const url = (p) => "file://" + p.split(path.sep).map(encodeURIComponent).join("/");
const trunc2 = (v) => (Math.floor(v * 100 + 1e-9) / 100).toFixed(2);

function won(v) {
  const eok = Math.floor(v / 1e8);
  const man = Math.round((v % 1e8) / 1e4);
  const parts = [];
  if (eok) parts.push(`${eok}억`);
  if (man) parts.push(`${man.toLocaleString("en-US")}만`);
  return parts.join(" ");
}

const BANDS = [
  [2, 10],
  [11, 19],
  [21, 29],
  [30, 39],
  [40, 49],
];

function bandRange(group, lo, hi) {
  const tots = group.rows.filter((r) => r[0] >= lo && r[0] <= hi).map((r) => r[4]);
  return [Math.min(...tots), Math.max(...tots)];
}

function lineText(t) {
  const hos = [...new Set(t.groups.map((g) => g.ho))];
  if (hos.length === 1) {
    const dongs = [...new Set(t.groups.flatMap((g) => g.dong.replace(/동$/, "").split("·")))].sort();
    return `${dongs.join("·")}동 ${hos[0]} 라인`;
  }
  return t.groups.map((g) => `${g.dong} ${g.ho}`).join(" / ");
}

function priceTable(t) {
  const two = t.groups.length > 1;
  const sep = two ? "~" : " ~ ";
  const head = t.groups
    .map((g) => `<th>${esc(g.dong)}<small>층당 ${g.perFloor}실</small></th>`)
    .join("");
  const body = BANDS.map(([lo, hi]) => {
    const cells = t.groups
      .map((g) => {
        const [a, b] = bandRange(g, lo, hi);
        return `<td>${won(a)}${sep}${won(b)}</td>`;
      })
      .join("");
    return `<tr><th scope="row">${lo}~${hi}층</th>${cells}</tr>`;
  }).join("");
  return `<table class="pt${two ? " pt--two" : ""}"><thead><tr><th>층</th>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

function mediaRow(t) {
  if (t.photos && t.photos.length) {
    const figs = t.photos
      .map((p) => {
        const grow = p.w >= p.h ? 1.6 : 1;
        return `<figure style="flex-grow:${grow}"><img src="${url(path.join(ASSETS, "photos", p.f.replace(/\.webp$/, ".jpg")))}" alt=""><figcaption>${esc(p.cap)}</figcaption></figure>`;
      })
      .join("");
    return `<section class="media">
      <h2 class="ttl">견본주택 ${esc(t.id)} 유닛 <small>견본주택 연출 사진 · 유상옵션·연출품 포함</small></h2>
      <div class="photos">${figs}</div>
    </section>`;
  }
  return `<section class="media">
    <h2 class="ttl">청라 아크원 푸르지오 <small>투시도는 CG로 실제와 다를 수 있습니다</small></h2>
    <div class="photos">
      <figure class="cg"><img src="${url(path.join(ASSETS, "cg-tower.jpg"))}" alt=""><figcaption>단지 투시도 (CG)</figcaption></figure>
      <div class="side"><p><b>${esc(t.id)}</b> 타입은 견본주택에 유닛이 설치되지 않았습니다.</p><p class="side__s">평면과 분양사업장 안내로 확인하실 수 있습니다.</p></div>
    </div>
  </section>`;
}

function page(t) {
  const a = t.area; // 전용, 공용, 공급, 기타공용, 계약, 대지지분
  const hasPhotos = t.photos && t.photos.length > 0;
  const staffShort = [STAFF.org, STAFF.name].filter(Boolean).join(" ");
  const visit = staffShort ? `<p class="s">방문 시 담당 「${esc(staffShort)}」을 말씀해 주세요</p>` : "";
  const staffFt = STAFF.name
    ? `<p class="ft__staff"><span class="ft__lbl">담당</span> ${esc(STAFF.org)} <b>${esc(STAFF.name)} ${esc(STAFF.title)}</b></p>`
    : "";
  const mediaNote = hasPhotos
    ? "사진은 견본주택 연출 사진으로 유상옵션과 연출용 가구·소품이 포함되어 있어 실제 시공과 다를 수 있습니다."
    : "투시도는 CG로 실제와 다를 수 있습니다.";
  return `<section class="page">
  <header class="hd">
    <svg class="hd__arc" viewBox="0 0 400 220" aria-hidden="true"><circle cx="330" cy="-20" r="150"/><circle cx="330" cy="-20" r="205"/></svg>
    <p class="eyebrow">CHEONGNA ARK-ONE PRUGIO · OFFICETEL</p>
    <div class="hd__row">
      <h1 class="hd__type">${esc(t.id)}</h1>
      <div class="hd__meta"><p class="hd__name">청라 아크원 푸르지오 오피스텔</p><p class="hd__area">전용 ${trunc2(a[0])}㎡ · 총 ${t.units}실</p></div>
    </div>
    <p class="pill"><span class="pill__l">분양가</span><b>${won(t.min)} ~ ${won(t.max)} 원</b><span class="pill__s">VAT 포함 · 기본형</span></p>
  </header>
  <main class="bd">
    <div class="row r1">
      <section class="card plan">
        <h2 class="ttl">기본형 평면</h2>
        <div class="plan__img"><img src="${url(path.join(ASSETS, `plan-${t.id.toLowerCase()}.jpg`))}" alt=""></div>
        <p class="cap">분양사업장 타입 안내화면(기본형) 촬영</p>
      </section>
      <section class="card ov">
        <h2 class="ttl">타입 개요</h2>
        <dl class="ov__dl">
          <dt>공급</dt><dd><b>${t.units}실</b></dd>
          <dt>동·라인</dt><dd><b>${esc(lineText(t))}</b></dd>
          <dt>층</dt><dd><b>2~19층 · 21~49층</b><small>20층 피난안전층</small></dd>
        </dl>
        <table class="ov__area">
          <thead><tr><th></th><th>㎡</th></tr></thead>
          <tbody>
            <tr><th>전용면적</th><td>${a[0].toFixed(4)}</td></tr>
            <tr><th>공급면적</th><td>${a[2].toFixed(4)}</td></tr>
            <tr class="hl"><th>계약면적</th><td>${a[4].toFixed(4)}</td></tr>
          </tbody>
        </table>
        <p class="note">계약면적은 공급면적 + 기타공용면적(주차장 포함)</p>
      </section>
    </div>
    ${mediaRow(t)}
    <div class="row r3">
      <section class="card price">
        <h2 class="ttl">층별 분양가 <small>단위 원 · VAT 포함</small></h2>
        ${priceTable(t)}
        <dl class="pay">
          <dt>계약금 5%</dt><dd>계약 시 ${won(data.dep1)}원 · 30일 이내 나머지</dd>
          <dt>중도금 60%</dt><dd>6회 분납 · 무이자 조건 융자알선 예정</dd>
          <dt>잔금 35%</dt><dd>입주지정일 (입주 2031년 8월 예정)</dd>
        </dl>
      </section>
      <section class="card sch">
        <h2 class="ttl">청약·계약 일정</h2>
        <ol class="sch__list">
          <li><span class="k">견본주택 오픈</span><div><p class="d">12.4(금) <i>예정</i></p>${visit}</div></li>
          <li><span class="k">청약 신청</span><div><p class="d">12.7(월) <i>09:00~17:30</i></p><p class="s">청약Home 인터넷 청약 (PC·스마트폰)</p><p class="s s--em">법인은 은행 지점 방문 청약만 가능</p></div></li>
          <li><span class="k">당첨자 발표</span><div><p class="d">12.11(금) <i>16:00 이후</i></p><p class="s">청약Home 개별 조회</p></div></li>
          <li><span class="k">계약 체결</span><div><p class="d">12.12(토)~13(일) <i>10:00~16:00</i></p><p class="s">분양사업장 방문 계약</p></div></li>
        </ol>
        <ul class="sch__notes">
          <li>국내 거주 만 19세 이상(법인 가능) · 거주지역·청약통장 무관</li>
          <li>타입별 1인 1건 (최대 8건) · 같은 타입 중복 신청 시 전부 무효</li>
          <li>청약신청금 100만원 · 당첨 여부와 관계없이 전액 환불</li>
        </ul>
      </section>
    </div>
  </main>
  <footer class="ft">
    <div class="ft__row${staffFt ? "" : " ft__row--nostaff"}">
      ${staffFt}
      <p class="ft__tel"><span class="ft__lbl">방문예약·분양문의</span> <b>${esc(PHONE)}</b></p>
      <p class="ft__site">${esc(SITE)}</p>
    </div>
    <p class="fine">※ ${esc(data.source)}. 공급금액은 기본형 기준이며 유상옵션(평면 속 번호 표시 품목)·빌트인 가전 등 추가선택품목과 취득세 등 제세공과금은 포함되지 않습니다. 일정·조건은 사업주체 사정에 따라 변경될 수 있으며 최종 내용은 분양광고 원문과 공급계약서가 우선합니다. 법인은 인터넷 청약이 불가하며 청약통장 취급은행 지점 방문 청약만 가능합니다(제주·씨티은행 제외, 은행 영업시간까지). 중도금 대출 조건은 정부정책·금융권 사정에 따라 변경될 수 있고 대출 가능 여부는 금융기관 심사로 정해집니다. ${mediaNote} 평면은 안내화면 촬영본으로 실제와 다소 차이가 있을 수 있습니다. <b>시행 ㈜청라스마트시티 · 시공 대우건설</b></p>
  </footer>
</section>`;
}

function fontFaces() {
  if (!FONTS) return "";
  const W = { Regular: 400, Medium: 500, SemiBold: 600, Bold: 700, ExtraBold: 800 };
  return Object.entries(W)
    .map(([n, w]) => {
      const f = path.resolve(FONTS, `Pretendard-${n}.woff2`);
      if (!fs.existsSync(f)) throw new Error(`font missing: ${f}`);
      return `@font-face{font-family:"Pretendard";font-weight:${w};src:url("${url(f)}") format("woff2");}`;
    })
    .join("\n");
}

const CSS = `
${fontFaces()}
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #fff; }
body { font-family: "Pretendard", "WenQuanYi Zen Hei", sans-serif; color: #1d2b25; word-break: keep-all; overflow-wrap: break-word; -webkit-print-color-adjust: exact; print-color-adjust: exact; font-feature-settings: "tnum"; }
.page { width: 210mm; height: 297mm; overflow: hidden; background: #f7f3ea; display: flex; flex-direction: column; page-break-after: always; break-after: page; position: relative; }
.page:last-child { page-break-after: auto; break-after: auto; }
.hd { position: relative; background: #0f3b2e; color: #fff; padding: 34px 42px 24px; height: 181px; flex: none; overflow: hidden; }
.hd__arc { position: absolute; right: 0; top: 0; width: 400px; height: 220px; fill: none; stroke: rgba(201,166,104,.28); stroke-width: 1; }
.eyebrow { font-size: 9.5px; font-weight: 700; letter-spacing: .32em; color: #c9a668; }
.hd__row { display: flex; align-items: center; gap: 22px; margin-top: 8px; }
.hd__type { font-size: 46px; font-weight: 800; letter-spacing: -.01em; line-height: 1; }
.hd__name { font-size: 15.5px; font-weight: 700; }
.hd__area { font-size: 13.5px; font-weight: 600; color: #e7d3a6; margin-top: 3px; }
.pill { display: inline-flex; align-items: baseline; gap: 12px; margin-top: 16px; padding: 9px 16px; border-radius: 8px; background: #244c40; border: 1px solid rgba(201,166,104,.55); }
.pill__l { font-size: 12.5px; font-weight: 600; color: #c9a668; }
.pill b { font-size: 19px; font-weight: 800; letter-spacing: -.01em; }
.pill__s { font-size: 10px; color: rgba(255,255,255,.75); }
.bd { flex: 1; min-height: 0; padding: 18px 42px 14px; display: flex; flex-direction: column; gap: 14px; }
.row { display: flex; gap: 18px; }
.card { background: #fff; border: 1px solid #e6dfcf; border-radius: 10px; padding: 12px 14px; }
.ttl { position: relative; padding-left: 10px; font-size: 13px; font-weight: 700; color: #1d2b25; line-height: 1.2; }
.ttl::before { content: ""; position: absolute; left: 0; top: 1px; bottom: 1px; width: 3px; border-radius: 2px; background: #c9a668; }
.ttl small { margin-left: 6px; font-size: 9.5px; font-weight: 500; color: #6b746f; }
.r1 { height: 290px; flex: none; }
.plan { flex: 0 0 453px; display: flex; flex-direction: column; }
.plan__img { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; margin-top: 8px; }
.plan__img img { max-width: 100%; max-height: 100%; object-fit: contain; }
.cap { text-align: right; font-size: 8.5px; color: #8a8f8b; margin-top: 4px; }
.ov { flex: 1; display: flex; flex-direction: column; }
.ov__dl { display: grid; grid-template-columns: 50px 1fr; row-gap: 7px; margin-top: 12px; font-size: 10.5px; }
.ov__dl dt { color: #6b746f; }
.ov__dl dd b { font-weight: 700; }
.ov__dl dd small { display: block; font-size: 9px; color: #6b746f; margin-top: 2px; }
.ov__area { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 10.5px; }
.ov__area thead th { font-size: 9px; font-weight: 600; color: #6b746f; text-align: right; padding: 0 0 5px; border-bottom: 1px solid #1d2b25; }
.ov__area tbody th { text-align: left; font-weight: 600; padding: 8px 0; border-bottom: 1px solid #ece7dc; }
.ov__area tbody td { text-align: right; padding: 8px 0; border-bottom: 1px solid #ece7dc; font-weight: 500; }
.ov__area tr.hl th, .ov__area tr.hl td { font-weight: 800; color: #0f3b2e; border-bottom: 0; }
.note { margin-top: auto; font-size: 8.5px; color: #7a817d; line-height: 1.45; }
.media { flex: none; }
.photos { display: flex; gap: 10px; height: 190px; margin-top: 7px; }
.photos figure { position: relative; flex: 1 1 0; min-width: 0; border-radius: 8px; overflow: hidden; background: #ddd; }
.photos figure img { width: 100%; height: 100%; object-fit: cover; display: block; }
.photos figcaption { position: absolute; left: 8px; bottom: 8px; background: rgba(15,59,46,.88); color: #fff; font-size: 9.5px; font-weight: 700; padding: 3px 8px; border-radius: 4px; }
.photos .cg { flex: 0 0 482px; }
.side { flex: 1; border-radius: 8px; background: #e3ece6; padding: 0 18px; display: flex; flex-direction: column; justify-content: center; gap: 8px; }
.side p { font-size: 11.5px; font-weight: 600; line-height: 1.55; color: #1d2b25; }
.side b { font-size: 13px; font-weight: 800; color: #0f3b2e; }
.side .side__s { font-size: 10px; font-weight: 500; color: #4d5a54; }
.r3 { flex: 1; min-height: 0; }
.price { flex: 0 0 411px; display: flex; flex-direction: column; }
.pt { width: 100%; border-collapse: collapse; margin-top: 9px; font-size: 10.5px; table-layout: fixed; }
.pt thead th { background: #0f3b2e; color: #fff; font-weight: 700; font-size: 10px; padding: 6px 4px; text-align: center; line-height: 1.25; }
.pt thead th:first-child { width: 64px; }
.pt thead th small { display: block; font-size: 8px; font-weight: 500; color: #c9a668; }
.pt tbody th { background: #eaf1ec; color: #0f3b2e; font-weight: 700; padding: 7px 4px; text-align: center; border-bottom: 1px solid #fff; }
.pt tbody td { text-align: center; font-weight: 600; padding: 7px 4px; border-bottom: 1px solid #ece7dc; white-space: nowrap; }
.pt--two tbody td { font-size: 9.5px; letter-spacing: -.01em; }
.pay { display: grid; grid-template-columns: 62px 1fr; row-gap: 4px; margin-top: auto; padding-top: 8px; font-size: 9.5px; }
.pay dt { font-weight: 800; color: #0f3b2e; }
.pay dd { color: #33403a; }
.sch { flex: 1; display: flex; flex-direction: column; }
.sch__list { list-style: none; margin-top: 9px; }
.sch__list li { display: grid; grid-template-columns: 70px 1fr; padding: 6px 0; border-bottom: 1px dashed #d8d1bf; }
.sch__list li:last-child { border-bottom: 0; }
.sch__list .k { font-size: 9.5px; font-weight: 700; color: #33403a; padding-top: 3px; }
.sch__list .d { font-size: 13px; font-weight: 800; color: #0f3b2e; }
.sch__list .d i { font-style: normal; font-size: 9.5px; font-weight: 600; color: #33403a; margin-left: 3px; }
.sch__list .s { font-size: 8.5px; color: #5c6661; line-height: 1.4; margin-top: 1px; }
.sch__list .s--em { color: #8a5a12; font-weight: 600; }
.sch__notes { list-style: none; margin-top: auto; padding-top: 6px; border-top: 1px solid #ece7dc; }
.sch__notes li { font-size: 8.5px; color: #4d5a54; line-height: 1.55; padding-left: 8px; position: relative; }
.sch__notes li::before { content: "·"; position: absolute; left: 0; }
.ft { flex: none; background: #0f3b2e; color: #fff; padding: 12px 42px 12px; }
.ft__row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,.12); }
.ft__lbl { font-size: 10px; color: #c9a668; margin-right: 4px; }
.ft__staff { font-size: 12px; }
.ft__staff b { font-size: 16px; font-weight: 800; }
.ft__tel b { font-size: 21px; font-weight: 800; color: #e7d3a6; letter-spacing: .02em; }
.ft__site { font-size: 13px; font-weight: 700; }
.fine { margin-top: 7px; font-size: 7.2px; line-height: 1.55; color: rgba(255,255,255,.72); }
.fine b { display: block; margin-top: 2px; color: rgba(255,255,255,.92); font-weight: 600; }
`;

const html = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>청라 아크원 푸르지오 오피스텔 타입별 안내</title><style>${CSS}</style></head><body>
${data.types.map(page).join("\n")}
</body></html>`;

(async () => {
  const htmlPath = OUT.replace(/\.pdf$/i, "") + ".html";
  fs.writeFileSync(htmlPath, html);
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  const pg = await ctx.newPage();
  const missing = [];
  pg.on("requestfailed", (r) => missing.push(r.url()));
  await pg.goto(url(htmlPath), { waitUntil: "load" });
  await pg.evaluate(() => document.fonts.ready);
  if (missing.length) throw new Error("failed to load: " + missing.join(", "));
  // 쪽마다 내용이 넘치지 않았는지 확인(넘치면 잘려서 인쇄된다)
  const over = await pg.evaluate(() =>
    [...document.querySelectorAll(".page")].flatMap((p, i) =>
      [...p.querySelectorAll(".bd, .card, .ft, .pt, .sch__list")]
        .filter((el) => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)
        .map((el) => `p${i + 1}:${el.className}:${el.scrollWidth}x${el.scrollHeight}/${el.clientWidth}x${el.clientHeight}`),
    ),
  );
  if (over.length) console.warn("OVERFLOW", over);
  if (FONTS) {
    const ok = await pg.evaluate(() => document.fonts.check('800 16px "Pretendard"'));
    if (!ok) throw new Error("Pretendard not loaded");
  }
  await pg.pdf({ path: OUT, format: "A4", printBackground: true, preferCSSPageSize: true });
  if (PNG) {
    fs.mkdirSync(PNG, { recursive: true });
    const pages = await pg.$$(".page");
    for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: path.join(PNG, `p${i + 1}.png`) });
  }
  await browser.close();
  console.log("pdf", OUT, data.types.length, "pages");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
