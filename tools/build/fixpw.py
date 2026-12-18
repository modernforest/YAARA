"""Payment texts per language: translated 'fl' notes, purchase-mail wording, price-list placeholder,
and euro display for euro-zone versions. Idempotent. usage: python3 fixpw.py [file ...]"""
import json, sys
EUR = {'es', 'pt', 'el', 'it', 'de', 'fr', 'hr'}
D = {
 'ja': ('完全な計画をお届けできるよう、最低価格の{P}にしました。ご参加ありがとうございます。', '基本プランをお届けできるよう、このプランの最低価格{B}にしました。ご参加ありがとうございます。', '分', '例:間伐 1ヘクタールあたり40万円、未舗装道路 1 mあたり5,000円'),
 'el': ('Σας ευχαριστώ που θέλετε να συμμετέχετε. Για να πάρετε κι εσείς το πλήρες σχέδιο, το κρατήσαμε στα {P} – τη χαμηλότερη τιμή μας.', 'Σας ευχαριστώ που θέλετε να συμμετέχετε. Για να πάρετε κι εσείς το Βασικό πακέτο, το κρατήσαμε στα {B} – τη χαμηλότερη τιμή του.', ' για: ', 'π.χ. αραίωση 3.000 € ανά εκτάριο· χωματόδρομος 30 € ανά μέτρο'),
 'it': ('Grazie per voler partecipare. Perché riceviate anche voi il piano completo, l’abbiamo tenuto a {P} – il nostro prezzo più basso.', 'Grazie per voler partecipare. Perché riceviate anche voi il pacchetto Base, l’abbiamo tenuto a {B} – il prezzo più basso di questo pacchetto.', ' per: ', 'es. diradamento 3.000 € a ettaro; strada sterrata 30 € al metro'),
 'de': ('Danke, dass Sie dabei sein wollen. Damit auch Sie den vollständigen Plan bekommen, haben wir ihn bei {P} gelassen – unserem niedrigsten Preis.', 'Danke, dass Sie dabei sein wollen. Damit auch Sie das Basispaket bekommen, haben wir es bei {B} gelassen – dem niedrigsten Preis dafür.', ' für: ', 'z. B. Auflichtung 3.000 € pro Hektar; Erdweg 30 € pro Meter'),
 'tr': ('Katılmak istediğiniz için teşekkürler. Eksiksiz plan size de ulaşsın diye en düşük fiyatımız olan {P}’da tuttuk.', 'Katılmak istediğiniz için teşekkürler. Temel paket size de ulaşsın diye bu paketin en düşük fiyatı olan {B}’da tuttuk.', ' – yerleşim: ', 'örn. seyreltme hektar başına 100.000 ₺; toprak yol metre başına 1.000 ₺'),
 'fr': ('Merci de vouloir participer. Pour que vous receviez aussi le plan complet, nous l’avons maintenu à {P} – notre prix le plus bas.', 'Merci de vouloir participer. Pour que vous receviez aussi l’offre Essentiel, nous l’avons maintenue à {B} – le prix le plus bas de cette offre.', ' pour : ', 'ex. éclaircie 3 000 € par hectare ; piste en terre 30 € le mètre'),
 'ko': ('함께해 주셔서 고맙습니다. 완전한 계획을 받으실 수 있도록 최저 가격인 {P}로 맞췄습니다.', '함께해 주셔서 고맙습니다. 기본 플랜을 받으실 수 있도록 이 플랜의 최저 가격인 {B}로 맞췄습니다.', ' – 마을: ', '예: 솎아베기 헥타르당 400만 원, 비포장도로 m당 5만 원'),
 'hr': ('Hvala što želite sudjelovati. Kako biste i vi dobili potpuni plan, zadržali smo ga na {P} – našoj najnižoj cijeni.', 'Hvala što želite sudjelovati. Kako biste i vi dobili osnovni paket, zadržali smo ga na {B} – najnižoj cijeni tog paketa.', ' za: ', 'npr. prorjeđivanje 3.000 € po hektaru; zemljani put 30 € po metru'),
 'ka': (None, None, ' – დასახლება: ', 'მაგ.: გამოხშირვა ჰექტარზე 8 000 ₾; გრუნტის გზა მეტრზე 80 ₾'),
 'es': (None, None, ' para: ', 'p. ej. clareo 3.000 € por hectárea; pista de tierra 30 € por metro'),
 'pt': (None, None, ' para: ', 'ex. desbaste 3.000 € por hectare; caminho de terra 30 € por metro'),
}
FP_EN = 'e.g. thinning $4,000 per acre; dirt road $40 per foot'
def fix(h, v):
    if v not in D: return h
    full, basic, forw, fp = D[v]
    eur = v in EUR
    P, B = ('4,99 €', '4,99 €') if eur else ('$4.99', '$4.99')
    i = h.find('const PWT=') + len('const PWT=')
    if i > 20:
        o, e = json.JSONDecoder().raw_decode(h, i)
        if full: o['fl'] = {'full': full.format(P=P), 'basic': basic.format(B=B)}
        if eur:
            o['other'] = o['other'].replace('($)', '(€)')
            o = json.loads(json.dumps(o, ensure_ascii=False).replace('$4.99', '4,99 €').replace('$4.99', '4,99 €').replace('19 $', '4,99 €').replace('10 $', '4,99 €'))
        h = h[:i] + json.dumps(o, ensure_ascii=False) + h[e:]
    if eur:
        h = h.replace("($'+amt.full+')", "('+amt.full+' €)").replace("($'+amt.basic+')", "('+amt.basic+' €)")
    h = h.replace(") for: '", ")" + forw + "'")
    h = h.replace(FP_EN, fp)
    return h
files = sys.argv[1:] or ['/home/claude/sylall/index.html', '/home/claude/sylka/index.html']
for f in files:
    s = open(f, encoding='utf8').read(); k = s.find('window.__MF=')
    if k < 0:  # a single out_<code>.html
        continue
    k += len('window.__MF=')
    o, e = json.JSONDecoder().raw_decode(s, k)
    for v in list(o['H']):
        o['H'][v] = fix(o['H'][v], v)
    js = json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029').replace('<!--', '\\u003c!--')
    open(f, 'w', encoding='utf8').write(s[:k] + js + s[e:])
print('fixpw ok')
