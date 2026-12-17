import json, re, sys
sys.path.insert(0, '/home/claude/gh/yaara/tools')
import tr_ko as L
N = L.NAME
s = open('/home/claude/gh/yaara/tools/out_ko.html', encoding='utf8').read()
PW = json.load(open('/home/claude/pw/strings.json', encoding='utf8'))['ko']
FW = '소방용수'
R = [
 ("Thank God for all His kindness", "모든 은혜에 대해 창조주께 감사드리며"),
 ("Get ready – before the fire arrives", "대비하세요 – 불이 오기 전에"),
 ("Modern Forest – wildfire protection for communities bordering forests", "Modern Forest – 숲과 맞닿은 마을을 위한 산불 방지"),
 ("Modern Forest · for forest-edge communities", "Modern Forest · 숲 가장자리 마을을 위해"),
 ("Modern Forest's advisor", "Modern Forest의 상담사"),
 ("Built on years of field experience protecting forest-adjacent communities, we created one tool that covers everything: from an aerial photo to a full wildfire protection plan – based on professional defensible-space principles, with priorities, costs and alternative solutions.",
  "숲과 맞닿은 마을을 지켜 온 오랜 현장 경험을 바탕으로, 모든 것을 담은 하나의 도구를 만들었습니다. 항공사진 한 장에서 완전한 산불 방호 계획까지 – 방어공간의 전문 원칙에 따라 우선순위, 비용, 대안까지 제시합니다."),
 ("Additional wildfire protection measures", "추가 산불 방호 조치"),
 ("To the water utility: network survey, hydrant testing, higher pressure.", "상수도 사업소에: 관망 조사, 소화전 점검, 수압 향상."),
 ("Guiding principles", "지침 원칙"),
 ("NFPA · current edition", "NFPA · 최신판"),
 ("Protection zones – Modern Forest standard", "방호 구역 – Modern Forest 기준"),
 ("A clear 6 m dirt perimeter road inside the inner zone, with access paths from the community to it.", "내부 구역 안에 폭 6 m의 정리된 비포장 외곽 도로를 두고, 마을에서 그 도로로 가는 진입로를 확보합니다."),
 ("A building next to forest: 3 m clear against the house walls plus another 7 m under inner-zone rules.", "숲 옆 건물: 외벽에서 3 m는 완전히 비우고, 그다음 7 m는 내부 구역 기준으로 관리합니다."),
 ("Firefighting water", FW),
 ("Hydrants no more than 80 m apart along the protection perimeter, 6-inch main.", "방호 외곽을 따라 최대 80 m 간격으로 소화전, 주 배관 6인치."),
 ("How the plan is built", "계획을 세우는 방법"),
 ("The principles apply only to home-line segments with forest, woodland or dense natural vegetation within 70 m.", "원칙은 70 m 안에 숲, 임야 또는 빽빽한 자연 식생이 있는 주택선 구간에만 적용됩니다."),
 ("Timing: mow and clear grass only after the last rain, when it is curing – not in the wet season, because it will regrow. Every action is scheduled to finish before the fire season.",
  "시기: 풀베기와 정리는 마지막 비 이후 풀이 마를 때 합니다 – 우기에 하면 다시 자랍니다. 모든 작업은 산불조심기간(봄 2월~5월, 가을 11월~12월) 전에 끝나도록 계획합니다."),
 ("Where a rule is hard to carry out (budget, terrain, ownership, trees to keep), an alternative that meets its purpose is proposed. An alternative is not an exemption: where required, it needs the competent authority’s approval.",
  "기준을 지키기 어려운 곳(예산, 지형, 소유 관계, 지키고 싶은 나무)에서는 그 목적을 충족하는 대안을 제시합니다. 대안은 면제가 아닙니다. 필요한 경우 관할 기관의 승인이 있어야 합니다."),
 ("Results are a preliminary assessment and do not replace a site visit, the applicable law or the decision of a competent authority.", "결과는 예비 평가이며, 현장 조사, 관련 법령 또는 관할 기관의 결정을 대신하지 않습니다."),
 ("Get the full plan – you decide what it's worth to you.", PW['up']),
 ("I do this work as a service, because every community that gets ready in time is one less home lost to fire. So I leave it to you to decide what the plan is worth to you. Whatever you give helps me reach the next community.", PW['intro']),
 ("Full Readiness Plan", "완전한 대비 계획"),
 ("Water supply and hydrant plan", "소방용수와 소화전 계획"),
 ("A summary report to share with your HOA, insurer or fire department (preliminary – not an approved plan)", "마을회, 보험사, 소방서와 공유할 요약 보고서(예비 평가 – 승인된 계획이 아님)"),
 ("Draft formal letters to the relevant authorities, ready for your review and signature", "관할 기관에 보낼 공문 초안 – 검토 후 서명만 하면 됩니다"),
 ("Get my full plan", "완전한 계획 받기"),
 ("Not happy? Full refund – no questions asked.", "만족하지 않으시면 전액 환불 – 이유를 묻지 않습니다."),
 ("Questions? Email us", "문의는 이메일로"),
 ("Enter the community name before the analysis:", "분석 전에 마을 이름을 입력하세요:"),
 ("The analysis took too long and was stopped. Try again – with fewer photos or a better connection.", "분석이 너무 오래 걸려 중단되었습니다. 사진을 줄이거나 연결이 좋은 곳에서 다시 시도하세요."),
 ("Access to the analysis was not approved on this page – approve it when asked", "이 페이지에서 분석 접근이 허용되지 않았습니다 – 요청이 나오면 허용하세요"),
 (" – try again", " – 다시 시도하세요"),
 ("📜 The analysis was carried out according to the Modern Forest field standard (NFPA 1140, Firewise USA) – see the \"Principles\" tab.", "📜 분석은 Modern Forest 현장 기준(NFPA 1140, Firewise USA)에 따라 이루어졌습니다 – «원칙» 탭을 보세요."),
 ("Modern Forest's founder and owner served as Israel's National Forestry Officer and as Forestry and Water-Infrastructure Officer of the Central District at Israel Fire and Rescue Services. That experience taught us that not every guideline can be carried out as written, in every community: sometimes because of budget, sometimes because of terrain, land ownership or trees worth keeping.", L.T[417]),
 (" when there is no budget for a water network along the whole perimeter road at once, build it in stages, starting with the section most exposed to the forest.", " 외곽 도로 전체에 한 번에 상수도를 깔 예산이 없다면, 숲에 가장 노출된 구간부터 단계적으로 설치합니다."),
 ("Preliminary assessment based on published principles", "공개된 원칙에 따른 예비 평가"),
 ("Priorities set by budget", "예산에 따른 우선순위"),
 ("Talk to us · Modern Forest", "문의하기 · Modern Forest"),
 ("The founder served as Israel\\'s National Forestry Officer and as Central District Forestry and Water-Infrastructure Officer at Israel Fire and Rescue Services. Where a guideline is hard to carry out, we design alternatives that meet its purpose and support them with the authorities. modernforest.global@gmail.com", L.T[671]),
 ("Preliminary assessment and budget priorities. For a site survey, design and support with the authorities – Modern Forest.", "예비 평가와 예산 우선순위. 현장 조사, 설계, 기관 협의 지원은 Modern Forest로."),
 ("Risk score: ${a.risk}/10 · estimated total cost: ", "위험 점수: ${a.risk}/10 · 추정 총비용: "),
 ('<div class="when">When: <b>', '<div class="when">시기: <b>'),
 ("Raising the canopy up to about 2/3 of tree height", "수고의 약 2/3까지 가지치기(수관 올리기)"),
 (" · my email: ", " · email: "),
 ("Military / defense", "군사 시설"), ("Utility / infrastructure", "기반시설"),
 ("Pine (Ponderosa / Aleppo / other)", "소나무(소나무 / 리기다소나무 / 기타)"), ("Cypress / juniper", "편백 / 향나무"),
 ("Chaparral / shrubland", "관목림 / 덤불"),
 ("Tap the <b>start</b> of the scale bar in the photo (or one end of something whose length you know).", "사진의 축척 막대 <b>시작점</b>을 터치하세요(또는 길이를 아는 물체의 한쪽 끝)."),
 ("Fire protection expert for forest-adjacent properties and woodlands", "숲과 맞닿은 부동산과 산림의 산불 방호 전문가"),
 ("20 years of experience in wildfire protection of forests and open land", "산림과 들판의 산불 방호 20년 경력"),
 ("Former National Forestry Officer of Israel", "전 이스라엘 국가 산림 담당관"),
 ("Former Forest & Water Infrastructure Officer, Central District", "전 중부 지구 산림·용수 기반시설 담당관"),
 ("Forestry and fire-protection expert, founder of Modern Forest", "산림·방화 전문가, Modern Forest 창립자"),
 (f"He built {N} to give every community an organized preliminary assessment – a map, priorities, cost ranges and draft letters – as a basis for a professional site survey.",
  f"모든 마을이 전문 현장 조사의 토대가 될 정돈된 예비 평가 – 지도, 우선순위, 비용 범위, 공문 초안 – 를 가질 수 있도록 {N}를 만들었습니다."),
 ("© 2026 Modern Forest – All rights reserved. The software, code, design, texts and content are protected by copyright law and international treaties. Copying, reproducing, decompiling, reverse engineering or any commercial use of the software, in whole or in part, without written permission is strictly prohibited. Any infringement will be pursued by legal action, including claims for damages and injunctive relief.",
  "© 2026 Modern Forest – 모든 권리 보유. 소프트웨어, 코드, 디자인, 글과 콘텐츠는 저작권법과 국제 조약으로 보호됩니다. 서면 허가 없이 소프트웨어의 전부 또는 일부를 복제, 배포, 디컴파일, 리버스 엔지니어링하거나 상업적으로 이용하는 것은 엄격히 금지됩니다. 모든 침해에 대해 손해배상 청구와 금지 명령을 포함한 법적 조치를 취합니다."),
 ("Let\\'s start", "시작하기"),
]
miss = []
def run(lst):
    global s
    for a, b in lst:
        if not s.count(a): miss.append(a[:60])
        s = s.replace(a, b)
run(R)
T = L.T
R2 = [
 (f">{N}'s analysis and every plan she produces follow the principles on this page.<", f">{N}의 분석과 모든 계획은 이 페이지의 원칙을 따릅니다.<"),
 ("<h2>Basis</h2>", "<h2>근거</h2>"),
 (f"There is no single international law for homes at the forest edge. {N} applies the Modern Forest field standard, aligned with international defensible-space practice:", f"숲 가장자리 주택에 관한 단일한 국제법은 없습니다. {N}는 방어공간에 관한 국제 실무에 맞춘 Modern Forest 현장 기준을 적용합니다:"),
 (f"{T[40]} (NFPA, current edition).", f"{T[40]} (NFPA, 최신판)."),
 (f"{T[42]}: immediate 0–1.5 m (non-combustible), intermediate 1.5–9 m, extended 9–30 m.", f"{T[42]}: 직접 0–1.5 m(불연), 중간 1.5–9 m, 외곽 9–30 m."),
 ("Modern Forest planning criteria are independent professional recommendations. Binding local law always prevails; legally applicable local requirements must be identified and verified separately.", "Modern Forest의 계획 기준은 독립적인 전문 권고입니다. 구속력 있는 법령이 항상 우선하며, 적용되는 지역 요건은 따로 확인해야 합니다(한국: 산림보호법, 산림자원법, 지자체 조례)."),
 (f"{T[62]} from the home line: up to 5 trees per 1,000 m² (about 50 per hectare), 10 m between crowns, raise the canopy up to about 2/3 of tree height, no pines within 10 m of a building face, shrubs on no more than half the area and up to 1.2 m tall with clear 6 m gaps, remove slash.", f"주택선에서 {T[62]}: 1,000 m²당 5그루까지(헥타르당 약 50그루), 수관 간격 10 m, 수고의 약 2/3까지 가지치기, 건물 외벽 10 m 안에 소나무 없음, 관목은 면적의 절반 이하·높이 1.2 m까지·6 m 빈 간격, 잔가지 제거."),
 (f"{T[64]}: at least 5 m between crowns, canopy raised up to about 2/3 of tree height, stem thinning in woodland, no continuous canopy.", f"{T[64]}: 수관 간격 5 m 이상, 수고의 약 2/3까지 가지치기, 숲 안 솎아베기, 수관이 이어지지 않게."),
 ("Access roads: 3 m clear on each side plus another 7 m with 10 m between trees and 6 m between shrubs; thin trees that could fall onto the road.", "진입로: 양쪽 3 m는 비우고, 그다음 7 m는 나무 간격 10 m·관목 간격 6 m; 도로로 넘어질 수 있는 나무는 솎아냅니다."),
 (f"{FW} is very urgent and most important: without functional continuity of the water supply there is no firefighting capability.", f"{FW}는 매우 긴급하고 중요합니다: 물 공급이 끊기지 않고 작동하지 않으면 진화 능력이 없습니다."),
 (f"Priorities: fuel breaks first, by risk level – phase 1 in the highest-risk area (most biomass, closest to the homes), even on a zero budget: the home line, grass and slash removal; phase 2 – the medium-risk area; phase 3 – the low-risk area. {FW} is very urgent and comes right after the fuel breaks; a water network is expensive, so it is the last milestone.", f"우선순위: 먼저 방화대를 위험도 순으로 – 1단계는 위험이 가장 높은 구역(바이오매스가 가장 많고 주택에 가장 가까운 곳)에서, 예산이 없어도: 주택선, 풀과 잔가지 제거; 2단계 – 중간 위험 구역; 3단계 – 낮은 위험 구역. {FW}는 매우 긴급하며 방화대 바로 다음입니다. 상수도망은 비용이 커서 마지막 마일스톤입니다."),
 ("<span>Principles</span>", "<span>원칙</span>"),
 ("이제 축척 막대의 <b>end</b> of the scale bar.", "이제 축척 막대의 <b>끝점</b>을 터치하세요."),
 (f"To get the measurements right, {N} needs to know how many meters the photo covers.", f"정확히 재려면 {N}가 사진이 몇 미터를 담고 있는지 알아야 합니다."),
 (">Biomass: <b>", ">바이오매스: <b>"),
 ("Flow ${flow} m³/h – firefighting needs at least 60 m³/h", "유량 ${flow} m³/h – 진화에는 최소 60 m³/h가 필요합니다"),
]
run(R2)
R3 = [
 ("/Water|hydrant/i.test(t)?'Water lines and fire hydrants designed by Modern Forest':/Thin|Prun|Pine/i.test(t)?", "/Water|hydrant|용수|소화전|급수/i.test(t)?'배관과 소화전 설계: Modern Forest':/Thin|Prun|Pine|솎아|가지|소나무/i.test(t)?"),
 ("/road|buffer/i.test(t)?'", "/road|buffer|도로|방화대/i.test(t)?'"),
 ("/Home line|Grass|clear/i.test(t)?", "/Home line|Grass|clear|주택선|풀|정리/i.test(t)?"),
 (f"Hi, I want to buy the full {N} wildfire plan ($", f"안녕하세요, {N}의 완전한 산불 방호 계획을 구매하고 싶습니다 ($"),
 (f"Hi, I want to buy the {N} Essentials plan ($", f"안녕하세요, {N} 기본 플랜을 구매하고 싶습니다 ($"),
 ("if(!d.town)miss.push('town')", "if(!d.town)miss.push('마을')"),
 (f"'Hi, I prepared a letter with {N} ('+t.to+') and would like support:'", f"'안녕하세요, {N}로 공문을 준비했습니다('+t.to+'). 지원을 받고 싶습니다:'"),
]
run(R3)
m = re.search(r'const PWT=(\{.*?\}),PWA=', s)
o = json.loads(m.group(1)); o.update({k: PW[k] for k in ['intro', 'other', 'empty', 'up', 'lo', 'hi', 'big']})
s = s[:m.start(1)] + json.dumps(o, ensure_ascii=False) + s[m.end(1):]
open('/home/claude/gh/yaara/tools/out_ko.html', 'w', encoding='utf8').write(s)
print('missing', miss)
