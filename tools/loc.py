import json, re, sys, importlib
code = sys.argv[1]
L = importlib.import_module('tr_' + code)
M = json.load(open('MF.json', encoding='utf-8'))
s = M['H']['en']
keep = dict((i, t) for i, t in json.load(open('keep.json')))
log = []

def rep(a, b, need=1):
    global s
    n = s.count(a)
    if n < need: log.append(('MISSING', a[:70]))
    s = s.replace(a, b)

# --- structural / locale ---
rep('<html lang="en" dir="ltr"', f'<html lang="{L.LANG}" dir="ltr"')
rep("const LANG='en',LOC='en-US',P1='Must',P2='Important',P3='Supplementary',URG='Urgent',UNK='Unknown';",
    f"const LANG='{L.LANG}',LOC='{L.LOC}',P1='{L.P['P1']}',P2='{L.P['P2']}',P3='{L.P['P3']}',URG='{L.P['URG']}',UNK='{L.P['UNK']}';")
# country context
rep("Work out the country, climate, hemisphere and local currency from the community name and the photo; if unclear, say so.", L.COUNTRY)
a = s.find("United States: apply the state and local law first."); b = s.find("`", a)
if a < 0: log.append(('MISSING', 'US block'))
else: s = s[:a] + "Show the legal minimum and the Modern Forest recommendation side by side." + s[b:]
# references block
i = s.find('<a class="doc"'); j = s.find('</div>\n  <div class="steps"')
icon = re.search(r'<i>(<svg.*?</svg>)</i>', s[i:j]).group(1)
s = s[:i] + L.REFS.replace('{ICON}', icon) + s[j:]
# maps
a = s.find('const MSRC=['); b = s.find('];', a) + 1
s = s[:a] + 'const MSRC=' + L.MSRC + s[b:]
# intro video
rep("v.src='intro_en.mp4'", f"v.src='intro_{L.LANG}.mp4'")
for x, y in L.EXTRA: rep(x, y)
EN2 = {
 'who':'Who holds and manages each area around the community, and who the contact is. Pick a body and the role fills in automatically – e.g. forest service: district forester; parks authority: reserve manager.',
 'tap':'Tap the image: ', 'two':'– two points whose distance you know (the ends of the scale bar or a measured line).',
 'fine':'Fine-tune: drag each point with your finger – a magnifier appears. (Scale bar in feet? 100 ft = 30.5 m.)',
 'area':'of the area you photographed up close, then the opposite corner.',
 'fadj':'`Forest-adjacent: ${Math.round(s.perM)} m of ${Math.round(s.totM)} m of the home line`',
 'nofor':"'No forest found within 70 m of the home line'",
 'photo':'From the photo: ', 'entr':' entrances, `', 'esc':'escape route: ', 'replace':'Re-place', 're':"'Re: '",
 'tree':'Tree assessment from photos: ',
 'inz':'</b> · ${s.mi.dun.toFixed(2)} ha, canopy ${pct(s.mi.can)}, grass ${pct(s.mi.grass)}. ',
 'outz':'</b> · ${s.mo.dun.toFixed(2)} ha, canopy ${pct(s.mo.can)}. ',
 'now':"'Now tap the <b>",
}
for k,v in EN2.items():
    if k=='replace': s=s.replace("'Re-place'", "'"+L.EX2[k]+"'"); continue
    rep(v, L.EX2[k])

# prompt language
s = s.replace('in English', 'in ' + L.LANGNAME)

# enum lists inside prompts: "A|B|C"
allmap = {}
for i, t in L.T.items():
    if i in keep: allmap[keep[i]] = t
allmap.update(L.SHORT_EXTRA)
def enum_sub(m):
    toks = m.group(1).split('|')
    return '"' + '|'.join(allmap.get(t, t) for t in toks) + '"'
s = re.sub(r'"([A-Z][^"|{}\n]{0,40}(?:\|[^"|{}\n]{1,40}){1,9})"', enum_sub, s)

# --- text replacements ---
pairs = sorted(allmap.items(), key=lambda kv: -len(kv[0]))
for en, tr in pairs:
    if en == tr: continue
    short = (' ' not in en.strip()) or len(en) <= 14
    if short:
        pat = r'(?<=[>\'"`])' + re.escape(en) + r'(?=[<\'"`])'
        s, n = re.subn(pat, lambda _m, tr=tr: tr, s)
        # placeholder/aria/title attributes are covered by quote rule
    else:
        if en in s: s = s.replace(en, tr)
        else: log.append(('nf', en[:60]))

# --- name ---
s = s.replace("'MF-Sylvia-", "'MF-SYLVKEEP-")
s = s.replace('Sylvia', L.NAME)
s = s.replace("'MF-SYLVKEEP-", "'MF-Sylvia-")
open(f'out_{code}.html', 'w', encoding='utf-8').write(s)
for x in log: print(*x)
print('len', len(s))
