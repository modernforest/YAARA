#!/usr/bin/env python3
"""Build studio/<lang>.json for every Sylvia language from the approved Hebrew studio cut
(studio/he.json) and the texts of spec_st4_<lang>.json.
- The Israel-only count shot (7 -> 30) is dropped.
- The Israeli field video becomes the Sylvia field image (field_eu.jpg).
- Prices follow the decisions of 18.12.2026: $ for Sylvia, € for the euro versions.
  "Modern Forest also does the works" appears only in Israel versions (ru).
usage: make_studio_langs.py [lang ...]"""
import json, sys, copy, subprocess

LANGS = ['en', 'ar', 'de', 'el', 'es', 'fr', 'hr', 'it', 'ja', 'ka', 'ko', 'pt', 'ru', 'tr']
EURO = {'es', 'pt', 'el', 'it', 'de', 'fr', 'hr'}
SIM_EN = {'de', 'el', 'fr', 'hr', 'it', 'ko', 'tr'}
WORKS = {'ru': 'Modern Forest выполняет и сами работы'}
KICK = dict(en='Pricing', ar='الأسعار', de='Preise', el='Τιμές', es='Precios', fr='Tarifs', hr='Cijene',
            it='Prezzi', ja='料金', ka='ფასები', ko='요금', pt='Preços', ru='Цены', tr='Fiyatlar')

# tier labels and the "one-time · per community" line, as used inside the app (tools/prem on main)
X = {
 'en': ('Summary', 'Full report', 'Expert report', 'On-site visit', 'Quote on request', 'one-time · per community'),
 'ar': ('ملخّص', 'التقرير الكامل', 'تقرير الخبير', 'زيارة ميدانية', 'عرض سعر حسب الطلب', 'دفعة واحدة · لكل بلدة'),
 'es': ('Resumen', 'Informe completo', 'Informe del experto', 'Visita in situ', 'Presupuesto a medida', 'pago único · por comunidad'),
 'pt': ('Resumo', 'Relatório completo', 'Relatório do especialista', 'Visita ao local', 'Orçamento por pedido', 'pagamento único · por comunidade'),
 'fr': ('Résumé', 'Rapport complet', 'Rapport d’expert', 'Visite sur place', 'Sur devis', 'paiement unique · par commune'),
 'it': ('Sintesi', 'Report completo', 'Report dell’esperto', 'Sopralluogo', 'Preventivo su richiesta', 'pagamento unico · per comunità'),
 'de': ('Kurzfassung', 'Vollständiger Bericht', 'Expertenbericht', 'Besuch vor Ort', 'Angebot auf Anfrage', 'einmalig · pro Gemeinde'),
 'hr': ('Sažetak', 'Potpuno izvješće', 'Stručno izvješće', 'Obilazak na terenu', 'Ponuda na upit', 'jednokratno · po naselju'),
 'tr': ('Özet', 'Tam rapor', 'Uzman raporu', 'Yerinde ziyaret', 'Teklif üzerine', 'tek seferlik · yerleşim başına'),
 'el': ('Σύνοψη', 'Πλήρης αναφορά', 'Έκθεση ειδικού', 'Επίσκεψη στον χώρο', 'Κατόπιν προσφοράς', 'εφάπαξ · ανά οικισμό'),
 'ka': ('მოკლე ანგარიში', 'სრული ანგარიში', 'ექსპერტის ანგარიში', 'ვიზიტი ადგილზე', 'ფასი მოთხოვნით', 'ერთჯერადი გადახდა · თითო დასახლებაზე'),
 'ja': ('要約版', '完全版レポート', '専門家レポート', '現地訪問', 'お見積もり', '1回払い・1地域ごと'),
 'ko': ('요약', '전체 보고서', '전문가 보고서', '현장 방문', '견적 문의', '1회 결제 · 마을당'),
 'ru': ('Краткий отчёт', 'Полный отчёт', 'Экспертный отчёт', 'Выезд на участок', 'Цена по запросу', 'разовая оплата · за населённый пункт'),
}

def split2(s):
    """split a two-sentence line into (first, second) for the two-step black cards"""
    for sep in ('。', '. ', '، ', ', '):
        i = s.find(sep)
        if 0 < i < len(s) - 2:
            j = i + len(sep)
            return s[:j].rstrip(), s[j:].strip()
    return s, ''

def build(l):
    he = json.load(open('studio/he.json', encoding='utf8'))
    st = json.load(open(f'spec_st4_{l}.json', encoding='utf8'))
    seg = st['segs']
    cap = lambda i: seg[i]['cap'] or ['', '']
    cjk = l == 'ja'                             # Korean is spaced: wrap by words
    sp = {k: v for k, v in st.items() if k in ('rtl', 'font', 'font_index')}
    out = dict(lang=l, bpm=he['bpm'], **sp)
    if cjk: out['cjk'] = True
    sh = copy.deepcopy(he['shots'])
    del sh[1]                                   # Israel-only count shot
    T = lambda s: s['text']
    if l == 'ja':
        for x in seg:
            if x.get('cap'): x['cap'] = [c.replace('――', '—').replace('——', '—') for c in x['cap']]
    # 0 hook
    T(sh[0])[0]['lines'] = [st['extra_caps'][0]['t']]
    T(sh[0])[1]['kick'], T(sh[0])[1]['lines'] = cap(0)[0], [cap(0)[1]]
    # story: studio index -> st4 segment index
    for si, gi in ((1, 1), (2, 2), (3, 3), (4, 4), (5, 6), (6, 8), (7, 9), (10, 12), (11, 13), (12, 14),
                   (13, 15), (16, 18), (17, 19), (18, 20), (20, 22)):
        t = T(sh[si])[0]
        t['lines'] = [cap(gi)[1]]
        if 'kick' in t or cap(gi)[0]:
            if cap(gi)[0]: t['kick'] = cap(gi)[0]
            else: t.pop('kick', None)
    # 8 "years later" card
    a, b = split2(cap(10)[1])
    T(sh[8])[0]['kick'] = cap(10)[0].rstrip(':').rstrip()
    T(sh[8])[0]['lines'] = [a]
    T(sh[8])[1]['lines'] = [b]
    T(sh[8])[1]['accent'] = b.split() if not cjk else []
    # 9 field: Sylvia image instead of the Israeli field video
    s9 = sh[9]
    if seg[11]['k'] == 'img':                   # Israel versions (ar, ru) keep the Israeli field video
        for k in ('src', 't0', 'cx'): s9.pop(k, None)
        s9['k'] = 'img'; s9['img'] = seg[11]['img']
    T(s9)[0]['lines'] = [cap(11)[1]]
    # phones
    for si, gi, n in ((14, 16, '01'), (15, 17, '02'), (19, 21, '03')):
        sh[si]['img'] = seg[gi]['img']
        T(sh[si])[0]['lines'] = [cap(gi)[1]]
    # the app's fire-simulation screen is still English in these versions: show the 3D simulation
    # footage instead of an English screenshot
    if l in SIM_EN:
        txt = T(sh[15])[0]; txt.pop('y', None); txt.pop('size', None)
        sh[15] = {'k': 'f', 'dir': 'assets/intro/vz1', 'i0': 0, 'i1': 96, 'beats': sh[15]['beats'],
                  'tr': sh[15].get('tr', 'whip'), 'mv': 'push', 'amt': 0.07, 'act': 'product',
                  'amb': 'fire_far', 'text': [txt]}
    # 21 question card, 22 remember card
    a, b = split2(cap(23)[1])
    T(sh[21])[0]['lines'] = [a]; T(sh[21])[1]['lines'] = [b]
    T(sh[21])[1]['accent'] = b.split()[-1:] if not cjk else []
    T(sh[22])[0]['kick'] = cap(24)[0]; T(sh[22])[0]['lines'] = [cap(24)[1]]
    # 23 prices
    p = sh[23]
    s_, f_, e_, v_, q_, per = X[l]
    cur = (lambda n: f'{n} €') if l in EURO else (lambda n: f'${n}')
    p['kick'] = KICK[l]; p['title'] = per
    p['rows'] = [[s_, cur(10)], [f_, cur(15)], [e_, cur(99)], [v_, q_]]
    if l in WORKS: p['extra'] = WORKS[l]
    else: p.pop('extra', None)
    # 24 logo
    lg = [x for x in seg if x['k'] == 'logo'][0]
    sh[24]['logo'] = lg['logo']
    T(sh[24])[0]['lines'] = [lg['cap'][1]]
    out['shots'] = sh
    json.dump(out, open(f'studio/{l}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    return out

if __name__ == '__main__':
    for l in (sys.argv[1:] or LANGS):
        build(l); print('studio/%s.json' % l)
