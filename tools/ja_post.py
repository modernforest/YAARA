import json, re, sys
sys.path.insert(0, '/home/claude/gh/yaara/tools')
import tr_ja as L
s = open('/home/claude/gh/yaara/tools/out_ja.html', encoding='utf8').read()
PW = json.load(open('/home/claude/pw/strings.json', encoding='utf8'))['ja']
R = [
 ("Thank God for all His kindness", "創造主のすべての恵みに感謝して"),
 ("Get ready – before the fire arrives", "火が来る前に、備えを"),
 ("Modern Forest – wildfire protection for communities bordering forests", "Modern Forest – 森林に隣接する地域を林野火災から守る"),
 ("Modern Forest · for forest-edge communities", "Modern Forest · 森林に接する地域のために"),
 ("Modern Forest's advisor", "Modern Forest のアドバイザー"),
 ("Built on years of field experience protecting forest-adjacent communities, we created one tool that covers everything: from an aerial photo to a full wildfire protection plan – based on professional defensible-space principles, with priorities, costs and alternative solutions.",
  "森林に隣接する地域を守ってきた長年の現場経験をもとに、すべてを1つにまとめたツールを作りました。空撮写真から完全な林野火災防護計画まで――防御空間の専門原則に基づき、優先順位、費用、代替案まで示します。"),
 ("Additional wildfire protection measures", "林野火災防護の追加対策"),
 ("To the water utility: network survey, hydrant testing, higher pressure.", "水道事業者あて:水道網の調査、消火栓の点検、水圧の向上。"),
 ("Guiding principles", "指針となる原則"),
 ("NFPA · current edition", "NFPA · 最新版"),
 ("Protection zones – Modern Forest standard", "防護ゾーン – Modern Forest 基準"),
 ("A clear 6 m dirt perimeter road inside the inner zone, with access paths from the community to it.", "内側ゾーンの中に幅6 mの整理された外周道路(未舗装可)を設け、地域から道路への進入路を確保する。"),
 ("A building next to forest: 3 m clear against the house walls plus another 7 m under inner-zone rules.", "森林に隣接する建物:外壁から3 mは何も置かず、さらに7 mを内側ゾーンの基準で管理する。"),
 ("Firefighting water", "消防水利"),
 ("Hydrants no more than 80 m apart along the protection perimeter, 6-inch main.", "防護外周に沿って消火栓を80 m以内の間隔で設置し、本管は6インチ。"),
 ("How the plan is built", "計画の組み立て方"),
 ("The principles apply only to home-line segments with forest, woodland or dense natural vegetation within 70 m.", "原則は、70 m以内に森林、林地、密な自然植生がある住宅線の区間にのみ適用されます。"),
 ("Timing: mow and clear grass only after the last rain, when it is curing – not in the wet season, because it will regrow. Every action is scheduled to finish before the fire season.",
  "時期:草刈りは草が枯れ始めてから行います――生育期に刈ってもすぐに伸びるためです。すべての作業は火災シーズン(主に2月〜5月)の前に終わるよう計画します。"),
 ("Where a rule is hard to carry out (budget, terrain, ownership, trees to keep), an alternative that meets its purpose is proposed. An alternative is not an exemption: where required, it needs the competent authority’s approval.",
  "基準の実施が難しい場合(予算、地形、所有関係、残したい木)は、その目的を満たす代替案を示します。代替案は免除ではありません。必要な場合は所管機関の承認が必要です。"),
 ("Results are a preliminary assessment and do not replace a site visit, the applicable law or the decision of a competent authority.", "結果は予備的な評価であり、現地確認、適用される法令、所管機関の判断に代わるものではありません。"),
 ("Get the full plan – you decide what it's worth to you.", PW['up']),
 ("I do this work as a service, because every community that gets ready in time is one less home lost to fire. So I leave it to you to decide what the plan is worth to you. Whatever you give helps me reach the next community.", PW['intro']),
 ("Full Readiness Plan", "完全な備えの計画"),
 ("Water supply and hydrant plan", "消防水利と消火栓の計画"),
 ("A summary report to share with your HOA, insurer or fire department (preliminary – not an approved plan)", "自治会、保険会社、消防と共有できる概要報告書(予備的なもので、承認された計画ではありません)"),
 ("Draft formal letters to the relevant authorities, ready for your review and signature", "関係機関あての正式な文書の下書き(確認・署名してそのまま使えます)"),
 ("Get my full plan", "完全な計画を受け取る"),
 ("Not happy? Full refund – no questions asked.", "ご満足いただけなければ全額返金。理由は問いません。"),
 ("Questions? Email us", "ご質問はメールで"),
 ("Enter the community name before the analysis:", "分析の前に地域名を入力してください:"),
 ("The analysis took too long and was stopped. Try again – with fewer photos or a better connection.", "分析に時間がかかりすぎたため中止しました。写真を減らすか、通信状態の良い場所でもう一度お試しください。"),
 ("Access to the analysis was not approved on this page – approve it when asked", "このページでの分析が許可されていません – 求められたら許可してください"),
 (" – try again", " – もう一度お試しください"),
 ("📜 The analysis was carried out according to the Modern Forest field standard (NFPA 1140, Firewise USA) – see the \"Principles\" tab.", "📜 分析は Modern Forest の現場基準(NFPA 1140、Firewise USA)に沿って行いました――「原則」タブを参照してください。"),
 ("Modern Forest's founder and owner served as Israel's National Forestry Officer and as Forestry and Water-Infrastructure Officer of the Central District at Israel Fire and Rescue Services. That experience taught us that not every guideline can be carried out as written, in every community: sometimes because of budget, sometimes because of terrain, land ownership or trees worth keeping.", L.T[417]),
 (" when there is no budget for a water network along the whole perimeter road at once, build it in stages, starting with the section most exposed to the forest.", "外周道路全体に一度に水道網を整備する予算がない場合は、森林に最もさらされている区間から段階的に整備します。"),
 ("Preliminary assessment based on published principles", "公表された原則に基づく予備評価"),
 ("Priorities set by budget", "予算に応じた優先順位"),
 ("Talk to us · Modern Forest", "お問い合わせ · Modern Forest"),
 ("The founder served as Israel\\'s National Forestry Officer and as Central District Forestry and Water-Infrastructure Officer at Israel Fire and Rescue Services. Where a guideline is hard to carry out, we design alternatives that meet its purpose and support them with the authorities. modernforest.global@gmail.com", L.T[671]),
 ("Preliminary assessment and budget priorities. For a site survey, design and support with the authorities – Modern Forest.", "予備評価と予算の優先順位。現地調査、設計、行政との調整は Modern Forest へ。"),
 ("Risk score: ${a.risk}/10 · estimated total cost: ", "危険度スコア:${a.risk}/10 · 概算総費用:"),
 ('<div class="when">When: <b>', '<div class="when">時期:<b>'),
 ("Raising the canopy up to about 2/3 of tree height", "樹高の約2/3まで枝打ち(樹冠の引き上げ)"),
 (" · my email: ", " · メール:"),
 ("Military / defense", "防衛・軍用地"), ("Utility / infrastructure", "公益・インフラ"),
 ("Pine (Ponderosa / Aleppo / other)", "マツ(アカマツ / クロマツ / その他)"), ("Cypress / juniper", "ヒノキ / ビャクシン類"),
 ("Chaparral / shrubland", "低木林・ササ原"),
 ("Tap the <b>start</b> of the scale bar in the photo (or one end of something whose length you know).", "写真の縮尺バーの<b>始点</b>をタップしてください(または長さがわかっている物の一端)。"),
 ("Fire protection expert for forest-adjacent properties and woodlands", "森林に隣接する資産と森林の林野火災防護の専門家"),
 ("20 years of experience in wildfire protection of forests and open land", "森林と原野の林野火災防護に20年の経験"),
 ("Former National Forestry Officer of Israel", "元イスラエル国家森林担当官"),
 ("Former Forest & Water Infrastructure Officer, Central District", "元 中部地区 森林・水利インフラ担当官"),
 ("Forestry and fire-protection expert, founder of Modern Forest", "森林と防火の専門家、Modern Forest 創業者"),
 ("He built シルビア to give every community an organized preliminary assessment – a map, priorities, cost ranges and draft letters – as a basis for a professional site survey.",
  "すべての地域が、専門的な現地調査の土台となる整理された予備評価――地図、優先順位、費用の目安、文書の下書き――を手にできるよう、シルビアを開発しました。"),
 ("© 2026 Modern Forest – All rights reserved. The software, code, design, texts and content are protected by copyright law and international treaties. Copying, reproducing, decompiling, reverse engineering or any commercial use of the software, in whole or in part, without written permission is strictly prohibited. Any infringement will be pursued by legal action, including claims for damages and injunctive relief.",
  "© 2026 Modern Forest – 無断転載を禁じます。本ソフトウェア、コード、デザイン、文章、内容は著作権法および国際条約により保護されています。書面による許可なく、その全部または一部を複製、転載、逆コンパイル、リバースエンジニアリング、または商業利用することを固く禁じます。侵害には、損害賠償請求および差止請求を含む法的措置をとります。"),
 ("Let\\'s start", "はじめる"),
]
miss = []
for a, b in R:
    n = s.count(a)
    if not n: miss.append(a[:60])
    s = s.replace(a, b)

R2 = [
 (">シルビア's analysis and every plan she produces follow the principles on this page.<", ">シルビアの分析と作成するすべての計画は、このページの原則に従います。<"),
 ("<h2>Basis</h2>", "<h2>根拠</h2>"),
 ("There is no single international law for homes at the forest edge. シルビア applies the Modern Forest field standard, aligned with international defensible-space practice:", "林縁の住宅に関する統一された国際法はありません。シルビアは、防御空間に関する国際的な実務に沿った Modern Forest の現場基準を適用します:"),
 ("NFPA 1140 – 林野火災防護基準 (NFPA, current edition).", "NFPA 1140 – 林野火災防護基準(NFPA、最新版)。"),
 ("Firewise USA – 住宅着火ゾーン: immediate 0–1.5 m (non-combustible), intermediate 1.5–9 m, extended 9–30 m.", "Firewise USA – 住宅着火ゾーン:直近 0–1.5 m(不燃)、中間 1.5–9 m、外側 9–30 m。"),
 ("Modern Forest planning criteria are independent professional recommendations. Binding local law always prevails; legally applicable local requirements must be identified and verified separately.", "Modern Forest の計画基準は独立した専門的推奨です。拘束力のある地域の法令が常に優先し、適用される法的要件は別途確認する必要があります(日本では消防法、森林法、市町村の火災予防条例など)。"),
 ("内側ゾーン 26 m from the home line: up to 5 trees per 1,000 m² (about 50 per hectare), 10 m between crowns, raise the canopy up to about 2/3 of tree height, no pines within 10 m of a building face, shrubs on no more than half the area and up to 1.2 m tall with clear 6 m gaps, remove slash.", "住宅線から26 mの内側ゾーン:1,000 m²あたり5本まで(1ヘクタールあたり約50本)、樹冠の間隔10 m、樹高の約2/3まで枝打ち、建物の外壁から10 m以内にマツを置かない、低木は面積の半分以下・高さ1.2 mまでとし6 mの空きを確保、枝条を除去。"),
 ("外側ゾーン 50 m: at least 5 m between crowns, canopy raised up to about 2/3 of tree height, stem thinning in woodland, no continuous canopy.", "外側ゾーン 50 m:樹冠の間隔5 m以上、樹高の約2/3まで枝打ち、林内の間伐、樹冠を連続させない。"),
 ("Access roads: 3 m clear on each side plus another 7 m with 10 m between trees and 6 m between shrubs; thin trees that could fall onto the road.", "進入路:両側3 mは何も置かず、さらに7 mは樹木の間隔10 m・低木の間隔6 m。道路に倒れるおそれのある木は間伐。"),
 ("消防水利 is very urgent and most important: without functional continuity of the water supply there is no firefighting capability.", "消防水利は非常に緊急で最も重要です。給水が途切れずに機能しなければ、消火活動はできません。"),
 ("Priorities: fuel breaks first, by risk level – phase 1 in the highest-risk area (most biomass, closest to the homes), even on a zero budget: the home line, grass and slash removal; phase 2 – the medium-risk area; phase 3 – the low-risk area. 消防水利 is very urgent and comes right after the fuel breaks; a water network is expensive, so it is the last milestone.", "優先順位:まず防火帯を危険度順に――第1段階は最も危険度が高い区域(バイオマスが最も多く、住宅に最も近い)で、予算ゼロでも:住宅線、草と枝条の除去。第2段階は中程度の区域、第3段階は低い区域。消防水利は非常に緊急で、防火帯のすぐ後に続きます。水道網は費用が高いため、最後のマイルストーンです。"),
 ("<span>Principles</span>", "<span>原則</span>"),
 ("次に<b>end</b> of the scale bar.", "次に縮尺バーの<b>終点</b>をタップしてください。"),
 ("To get the measurements right, シルビア needs to know how many meters the photo covers.", "正しく測るために、シルビアは写真が何メートルの範囲かを知る必要があります。"),
 (">Biomass: <b>", ">バイオマス:<b>"),
 ("Flow ${flow} m³/h – firefighting needs at least 60 m³/h", "水量 ${flow} m³/h – 消火には60 m³/h以上が必要です"),
]
for a, b in R2:
    n = s.count(a)
    if not n: miss.append(a[:60])
    s = s.replace(a, b)

R3 = [
 ("/Water|hydrant/i.test(t)?'Water lines and fire hydrants designed by Modern Forest':/Thin|Prun|Pine/i.test(t)?", "/Water|hydrant|水|消火栓|給水/i.test(t)?'水道管と消火栓の設計:Modern Forest':/Thin|Prun|Pine|間伐|枝打|マツ|松/i.test(t)?"),
 ("/road|buffer/i.test(t)?'外周道路", "/road|buffer|道路|防護帯/i.test(t)?'外周道路"),
 ("/Home line|Grass|clear/i.test(t)?", "/Home line|Grass|clear|住宅線|草|除去/i.test(t)?"),
 ("Hi, I want to buy the full シルビア wildfire plan ($", "シルビアの完全な林野火災防護計画を購入したいです($"),
 ("Hi, I want to buy the シルビア Essentials plan ($", "シルビアの基本プランを購入したいです($"),
 ("if(!d.town)miss.push('town')", "if(!d.town)miss.push('町')"),
 ("'Hi, I prepared a letter with シルビア ('+t.to+') and would like support:'", "'シルビアで文書を作成しました('+t.to+')。サポートをお願いします:'"),
]
for a, b in R3:
    n = s.count(a)
    if not n: miss.append(a[:60])
    s = s.replace(a, b)
# paywall text object
m = re.search(r'const PWT=(\{.*?\}),PWA=', s)
o = json.loads(m.group(1)); o.update({k: PW[k] for k in ['intro', 'other', 'empty', 'up', 'lo', 'hi', 'big']})
s = s[:m.start(1)] + json.dumps(o, ensure_ascii=False) + s[m.end(1):]
open('/home/claude/gh/yaara/tools/out_ja.html', 'w', encoding='utf8').write(s)
print('missing', miss)
