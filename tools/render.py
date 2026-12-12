import sys, math, subprocess, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1080, 1920, 30
LANG = sys.argv[1]  # he / en / ar
OUT = sys.argv[2]
ONLY = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None

OS = '/usr/share/fonts/truetype/google-fonts/ofl/opensans/OpenSans[wdth,wght].ttf'
POP_B = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
POP_M = '/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf'
DJ_B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
DJ = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'

def font(size, bold=True):
    if LANG == 'he':
        f = ImageFont.truetype(OS, size)
        try: f.set_variation_by_axes([800 if bold else 500, 100])
        except Exception: pass
        return f
    if LANG in ('ar','ka','ru'):
        return ImageFont.truetype(DJ_B if bold else DJ, size)
    return ImageFont.truetype(POP_B if bold else POP_M, size)

RTL = LANG in ('he', 'ar')
DIR = 'rtl' if RTL else 'ltr'

T = {
 'he': dict(
   s1a='צפויה להיות השנה החמה ביותר', s1b='מאז החלו המדידות', src='תחזית השירות המטאורולוגי הבריטי · דצמבר 2026',
   s2a='האם היישוב שלכם ערוך?', s2b='יערה מסמנת בדיוק מה נדרש – ואיפה',
   tags=['קק"ל', 'תאגיד המים', 'המועצה'], cost='עלות משוערת ₪',
   s3=['של מי כל שטח', 'כמה עולה כל פעולה', 'מה קודם – גם בלי תקציב'],
   s4a='הנתונים בידיים שלכם', s4b='מול כל רשות',
   s5a='ניתוח שעד היום דרש', s5b='יועץ להגנה מאש', s5c='עכשיו בטלפון שלכם', name='יערה',
   l1='יערה כותבת עבורכם את המכתבים', l2='לכל רשות – מוכנים לשליחה', recips=['לפקיד היערות', 'לתאגיד המים', 'למועצה'], send='שליחה',
   legend=['רצועה פנימית', 'דרך היקפית', 'רצועה חיצונית', 'ברז כיבוי']),
 'en': dict(
   s1a='Forecast to be the hottest year', s1b='ever recorded', src='UK Met Office forecast · December 2026',
   s2a='Is your community ready?', s2b='Exactly what is needed – and where',
   tags=['Forest authority', 'Water utility', 'Municipality'], cost='Estimated cost',
   s3=['Who owns every area', 'What each action costs', 'What comes first – even with no budget'],
   s4a='The facts in your hands', s4b='In front of every authority',
   s5a='An analysis that used to require', s5b='a fire-protection consultant', s5c='Now on your phone', name='Sylvia',
   l1='Sylvia writes the letters for you', l2='To every authority – ready to send', recips=['Forestry officer', 'Water utility', 'Municipality'], send='Send',
   legend=['Inner zone', 'Perimeter road', 'Outer zone', 'Hydrant']),
 'ar': dict(
   s1a='من المتوقع أن تكون أشد الأعوام حرارة', s1b='منذ بدء القياس', src='توقعات مكتب الأرصاد البريطاني · ديسمبر 2026',
   s2a='هل بلدتكم مستعدة؟', s2b='سدرة تحدد ما يلزم بدقة – وأين',
   tags=['سلطة الغابات', 'شركة المياه', 'الجماعة'], cost='التكلفة التقديرية',
   s3=['لمن تعود كل منطقة', 'كم تكلف كل خطوة', 'ما الأولوية – حتى بدون ميزانية'],
   s4a='الحقائق بين أيديكم', s4b='أمام كل جهة رسمية',
   s5a='تحليل كان يتطلب', s5b='مستشارًا في الحماية من الحرائق', s5c='الآن في هاتفكم', name='سدرة',
   l1='سدرة تكتب لكم الرسائل', l2='لكل جهة رسمية – جاهزة للإرسال', recips=['مسؤول الغابات', 'شركة المياه', 'الجماعة'], send='إرسال',
   legend=['المنطقة الداخلية', 'الطريق المحيطي', 'المنطقة الخارجية', 'صنبور إطفاء']),
 'es': dict(
   s1a='Se prevé que sea el año más cálido', s1b='jamás registrado', src='Previsión de la Met Office británica · diciembre 2026',
   s2a='¿Está preparada tu población?', s2b='Exactamente lo que hace falta – y dónde',
   tags=['Servicio forestal', 'Empresa de aguas', 'Ayuntamiento'], cost='Coste estimado',
   s3=['De quién es cada zona', 'Cuánto cuesta cada actuación', 'Qué va primero – incluso sin presupuesto'],
   s4a='Los datos en tus manos', s4b='Ante cada administración',
   s5a='Un análisis que antes exigía', s5b='un consultor en protección contra incendios', s5c='Ahora en tu móvil', name='Encina',
   l1='Encina escribe las cartas por ti', l2='A cada administración – listas para enviar', recips=['Agente forestal', 'Empresa de aguas', 'Ayuntamiento'], send='Enviar',
   legend=['Franja interior', 'Camino perimetral', 'Franja exterior', 'Hidrante']),
 'pt': dict(
   s1a='Previsto ser o ano mais quente', s1b='de sempre', src='Previsão do Met Office britânico · dezembro 2026',
   s2a='A tua localidade está preparada?', s2b='Exatamente o que é preciso – e onde',
   tags=['ICNF', 'Serviços de água', 'Câmara Municipal'], cost='Custo estimado',
   s3=['De quem é cada área', 'Quanto custa cada ação', 'O que vem primeiro – mesmo sem orçamento'],
   s4a='Os factos nas tuas mãos', s4b='Perante cada entidade',
   s5a='Uma análise que antes exigia', s5b='um consultor de proteção contra incêndios', s5c='Agora no teu telemóvel', name='Flora',
   l1='A Flora escreve as cartas por ti', l2='A cada entidade – prontas a enviar', recips=['ICNF', 'Serviços de água', 'Câmara Municipal'], send='Enviar',
   legend=['Faixa interior', 'Caminho perimetral', 'Faixa exterior', 'Marco de água']),
 'ka': dict(
   s1a='პროგნოზით ყველაზე ცხელი წელი', s1b='დაკვირვების ისტორიაში', src='ბრიტანეთის Met Office-ის პროგნოზი · დეკემბერი 2026',
   s2a='შენი დასახლება მზადაა?', s2b='ზუსტად რა არის საჭირო – და სად',
   tags=['სატყეო სააგენტო', 'წყალმომარაგება', 'მუნიციპალიტეტი'], cost='სავარაუდო ღირებულება',
   s3=['ვის ეკუთვნის თითოეული ტერიტორია', 'რა ღირს თითოეული ქმედება', 'რა არის პირველი – ბიუჯეტის გარეშეც'],
   s4a='ფაქტები შენს ხელში', s4b='ყველა უწყების წინაშე',
   s5a='ანალიზი, რომელსაც აქამდე სჭირდებოდა', s5b='ხანძრისგან დაცვის კონსულტანტი', s5c='ახლა შენს ტელეფონში', name='ია',
   l1='ია წერს წერილებს შენ ნაცვლად', l2='ყველა უწყებას – გასაგზავნად მზად', recips=['ტყისმცველი', 'წყალმომარაგება', 'მუნიციპალიტეტი'], send='გაგზავნა',
   legend=['შიდა ზოლი', 'პერიმეტრის გზა', 'გარე ზოლი', 'ჰიდრანტი']),
 'ru': dict(
   s1a='По прогнозу – самый жаркий год', s1b='за всю историю наблюдений', src='Прогноз британской Met Office · декабрь 2026',
   s2a='Ваш посёлок готов?', s2b='Что именно нужно – и где',
   tags=['ККЛ', 'Водная компания', 'Местный совет'], cost='Оценочная стоимость',
   s3=['Кому принадлежит каждый участок', 'Сколько стоит каждое действие', 'Что сначала – даже без бюджета'],
   s4a='Факты в ваших руках', s4b='Перед любым органом власти',
   s5a='Анализ, для которого раньше был нужен', s5b='консультант по защите от пожаров', s5c='Теперь в вашем телефоне', name='Олеся',
   l1='Олеся пишет письма за вас', l2='Любому органу – готовые к отправке', recips=['Лесничий', 'Водоканал', 'Местный совет'], send='Отправить',
   legend=['Внутренняя полоса', 'Кольцевая дорога', 'Внешняя полоса', 'Гидрант']),
}[LANG]

ORANGE = (255, 122, 47); GOLD = (242, 179, 61); CREAM = (244, 239, 227); GREEN = (30, 84, 52); BLUE = (64, 160, 255)

def clamp(x, a=0., b=1.): return max(a, min(b, x))
def ease(x): x = clamp(x); return 1 - (1 - x) ** 3
def ein(x): x = clamp(x); return x * x * x

# ---------- text ----------
def text_img(s, size, color=CREAM, bold=True, stroke=0, shadow=True, f=None):
    f = f or font(size, bold)
    d = ImageDraw.Draw(Image.new('L', (1, 1)))
    kw = dict(direction=DIR, language={'he': 'he', 'ar': 'ar', 'en': 'en'}[LANG]) if RTL else {}
    try:
        bb = d.textbbox((0, 0), s, font=f, stroke_width=stroke, **kw)
    except Exception:
        kw = {}; bb = d.textbbox((0, 0), s, font=f, stroke_width=stroke)
    w, h = bb[2] - bb[0] + 40, bb[3] - bb[1] + 40
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    dd = ImageDraw.Draw(im)
    if shadow:
        sh = Image.new('RGBA', (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(sh).text((20 - bb[0], 24 - bb[1]), s, font=f, fill=(0, 0, 0, 200), **kw)
        sh = sh.filter(ImageFilter.GaussianBlur(8))
        im = Image.alpha_composite(im, sh); dd = ImageDraw.Draw(im)
    dd.text((20 - bb[0], 20 - bb[1]), s, font=f, fill=color + (255,), stroke_width=stroke, stroke_fill=(0, 0, 0, 255), **kw)
    return im

_tc = {}
def put(frame, s, size, cx, cy, a=1., color=CREAM, bold=True, dy=0, scale=1., f=None, key=None):
    if a <= 0: return
    k = (s, size, color, bold, key)
    if k not in _tc: _tc[k] = text_img(s, size, color, bold, f=f)
    im = _tc[k]
    if scale != 1.:
        im = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))), Image.LANCZOS)
    if a < 1:
        im = im.copy(); al = im.getchannel('A').point(lambda v: int(v * a)); im.putalpha(al)
    frame.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2 + dy)))

def fit(s, size, maxw):
    while size > 30:
        im = text_img(s, size)
        if im.width <= maxw: return size
        size -= 4
    return size

# ---------- fire ----------
rng = np.random.default_rng(7)
FW, FH = 270, 480
grids = [(rng.random((FH // s + 40, FW // s + 4)).astype(np.float32), s, sp) for s, sp in ((48, 70), (20, 140), (8, 260))]
def fire_field(t, strength=1.0):
    acc = np.zeros((FH, FW), np.float32); tot = 0
    for i, (g, s, sp) in enumerate(grids):
        off = (t * sp / s) % (g.shape[0] - FH // s - 4)
        o = int(off); fr = off - o
        sub = g[o:o + FH // s + 3] * (1 - fr) + g[o + 1:o + FH // s + 4] * fr
        up = cv2.resize(sub, (FW + 2 * s, FH + 3 * s), interpolation=cv2.INTER_CUBIC)[s:s + FH, s:s + FW]
        wgt = 1.0 / (i + 1); acc += up * wgt; tot += wgt
    n = acc / tot
    y = np.linspace(0, 1, FH, dtype=np.float32)[:, None]
    base = np.clip((y - 0.30) / 0.70, 0, 1) ** 0.9 * 1.55 * strength
    v = np.clip(n * base * 1.45 - 0.42, 0, 1)
    return v
lut = np.zeros((256, 3), np.uint8)
for i in range(256):
    x = i / 255
    r = clamp(x * 2.2); g = clamp((x - 0.28) * 1.9); b = clamp((x - 0.75) * 3.2)
    lut[i] = (int(255 * r), int(235 * g ** 1.1), int(200 * b))
def fire_rgb(t, strength=1.0):
    v = fire_field(t, strength)
    idx = (v * 255).astype(np.uint8)
    rgb = lut[idx]
    big = cv2.resize(rgb, (W, H), interpolation=cv2.INTER_LINEAR)
    glow = cv2.GaussianBlur(cv2.resize(rgb, (FW // 3, FH // 3)), (0, 0), 6)
    glow = cv2.resize(glow, (W, H))
    return cv2.addWeighted(big, 1.0, glow, 0.9, 0)

embers = [(rng.random() * W, rng.random(), 0.6 + rng.random() * 1.4, rng.random() * 6.28, 2 + rng.random() * 4) for _ in range(90)]
def draw_embers(arr, t, amt=1.0, top=0.0):
    for x0, ph, sp, wob, r in embers:
        p = (ph + t * sp * 0.22) % 1.0
        y = H * (1.05 - p * (1.05 - top))
        x = x0 + math.sin(t * 2 + wob) * 30 + p * 60
        a = (1 - p) * amt
        if a <= 0.02: continue
        c = (int(255 * a), int(170 * a), int(60 * a))
        cv2.circle(arr, (int(x), int(y)), int(r), c, -1, cv2.LINE_AA)

# silhouettes for scene 1
sil = np.zeros((H, W), np.uint8)
ground = 1640
pts = [(0, H)]
x = 0
rr = np.random.default_rng(3)
while x < W + 60:
    h = rr.integers(120, 300)
    w = rr.integers(60, 110)
    pts += [(x, ground - 20), (x + w // 2, ground - h), (x + w, ground - 20)]
    x += int(w * 0.7)
pts += [(W, H)]
cv2.fillPoly(sil, [np.array(pts, np.int32)], 255)
for hx in (140, 330, 560, 790, 960):  # houses
    hw = 150; hh = 110
    cv2.rectangle(sil, (hx - hw // 2, ground - hh), (hx + hw // 2, H), 255, -1)
    cv2.fillPoly(sil, [np.array([(hx - hw // 2 - 14, ground - hh), (hx, ground - hh - 80), (hx + hw // 2 + 14, ground - hh)], np.int32)], 255)
cv2.rectangle(sil, (0, ground), (W, H), 255, -1)
sil_f = cv2.GaussianBlur(sil, (0, 0), 1.2).astype(np.float32)[..., None] / 255
# lit window glints
wins = [(hx + dx, ground - 60) for hx in (140, 330, 560, 790, 960) for dx in (-35, 35)]

# ---------- map ----------
MX, MY, MS = 40, 470, 1000  # map box
def build_map():
    r = np.random.default_rng(11)
    base = np.zeros((MS, MS, 3), np.uint8)
    n = cv2.resize(r.random((25, 25)).astype(np.float32), (MS, MS), interpolation=cv2.INTER_CUBIC)
    n2 = cv2.resize(r.random((90, 90)).astype(np.float32), (MS, MS), interpolation=cv2.INTER_CUBIC)
    v = np.clip(n * 0.6 + n2 * 0.4, 0, 1)
    base[..., 0] = (18 + v * 22).astype(np.uint8); base[..., 1] = (46 + v * 50).astype(np.uint8); base[..., 2] = (26 + v * 20).astype(np.uint8)
    # tree crowns
    for _ in range(2600):
        x, y = r.integers(0, MS, 2); rad = r.integers(7, 16)
        g = r.integers(55, 95)
        cv2.circle(base, (int(x), int(y)), int(rad), (int(g * 0.45), int(g), int(g * 0.5)), -1, cv2.LINE_AA)
        cv2.circle(base, (int(x - rad / 3), int(y - rad / 3)), int(rad / 2.5), (int(g * 0.6), int(g * 1.3), int(g * 0.7)), -1, cv2.LINE_AA)
    # settlement blob
    c = (MS // 2, MS // 2 + 20)
    ang = np.linspace(0, 2 * np.pi, 14, endpoint=False)
    rad = 250 + r.integers(-40, 60, len(ang))
    poly = np.array([(c[0] + rr_ * math.cos(a) * 1.05, c[1] + rr_ * math.sin(a) * 0.95) for a, rr_ in zip(ang, rad)], np.float32)
    # smooth polygon
    sm = []
    for i in range(len(poly)):
        p0, p1 = poly[i], poly[(i + 1) % len(poly)]
        for k in range(6): sm.append(p0 + (p1 - p0) * k / 6)
    sm = np.array(sm)
    for _ in range(3):
        sm = (np.roll(sm, 1, 0) + sm * 2 + np.roll(sm, -1, 0)) / 4
    mask = np.zeros((MS, MS), np.uint8); cv2.fillPoly(mask, [sm.astype(np.int32)], 255)
    town = base.copy(); town[mask > 0] = (58, 62, 60)
    # streets & houses
    tw = np.zeros_like(town)
    for y in range(0, MS, 70):
        cv2.line(tw, (0, y + 10), (MS, y + 10 + 30), (95, 98, 96), 9, cv2.LINE_AA)
    for x in range(0, MS, 95):
        cv2.line(tw, (x, 0), (x - 40, MS), (95, 98, 96), 9, cv2.LINE_AA)
    for y in range(30, MS, 35):
        for x in range(20, MS, 34):
            if r.random() < 0.85:
                col = [(170, 170, 175), (190, 120, 95), (205, 200, 190), (150, 95, 80)][r.integers(0, 4)]
                cv2.rectangle(tw, (x, y), (x + 20, y + 16), col, -1)
                cv2.rectangle(tw, (x, y), (x + 20, y + 16), (40, 40, 40), 1)
    town[mask > 0] = cv2.addWeighted(town, 0.25, tw, 0.75, 0)[mask > 0]
    k = lambda rad_: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * rad_ + 1, 2 * rad_ + 1))
    d1 = cv2.dilate(mask, k(70)); d2 = cv2.dilate(mask, k(84)); d3 = cv2.dilate(mask, k(190))
    road = cv2.subtract(d2, d1)
    cnt, _ = cv2.findContours(d1, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    path = cnt[0][:, 0, :]
    hyd = path[::max(1, len(path) // 11)]
    return town, mask, d1, d2, d3, road, hyd, np.array(c)
MAP, TOWN, D1, D2, D3, ROAD, HYD, MC = build_map()
yy, xx = np.mgrid[0:MS, 0:MS]
ANG = (np.arctan2(yy - MC[1], xx - MC[0]) + np.pi / 2) % (2 * np.pi)

def map_layer(t2, show_zones=1.0, dim=0.0, hyd_t=1.0):
    img = MAP.astype(np.float32)
    sweep = ANG < (2 * np.pi * clamp(t2))
    inner = (D1 > 0) & (TOWN == 0) & sweep
    outer = (D3 > 0) & (D2 == 0) & sweep
    roadm = (ROAD > 0) & sweep
    a = show_zones
    img[outer] = img[outer] * (1 - 0.42 * a) + np.array(GOLD[::-1] if False else GOLD, np.float32) * 0.42 * a
    img[inner] = img[inner] * (1 - 0.55 * a) + np.array(ORANGE, np.float32) * 0.55 * a
    img[roadm] = img[roadm] * (1 - 0.9 * a) + np.array((215, 210, 200), np.float32) * 0.9 * a
    out = np.clip(img, 0, 255).astype(np.uint8)
    # sweep line
    if 0 < t2 < 1:
        th = 2 * np.pi * t2 - np.pi / 2
        p2 = (int(MC[0] + math.cos(th) * 700), int(MC[1] + math.sin(th) * 700))
        ov = out.copy(); cv2.line(ov, tuple(map(int, MC)), p2, (255, 200, 120), 6, cv2.LINE_AA)
        out = cv2.addWeighted(out, 0.55, ov, 0.45, 0)
    for i, p in enumerate(HYD):
        k = clamp(hyd_t * len(HYD) - i)
        if k > 0:
            rad = int(4 + 12 * ease(k)); cv2.circle(out, tuple(map(int, p)), rad + 5, (255, 255, 255), -1, cv2.LINE_AA)
            cv2.circle(out, tuple(map(int, p)), rad, BLUE, -1, cv2.LINE_AA)
    if dim: out = (out * (1 - dim)).astype(np.uint8)
    return out

def rounded_mask(sz, rad):
    m = np.zeros((sz, sz), np.uint8); cv2.rectangle(m, (rad, 0), (sz - rad, sz), 255, -1); cv2.rectangle(m, (0, rad), (sz, sz - rad), 255, -1)
    for cx, cy in ((rad, rad), (sz - rad, rad), (rad, sz - rad), (sz - rad, sz - rad)): cv2.circle(m, (cx, cy), rad, 255, -1, cv2.LINE_AA)
    return m
MAPMASK = rounded_mask(MS, 36)

def hud(arr, t, a=1.0):
    c = (int(255 * a), int(122 * a), int(47 * a))
    L = 70
    for (x, y, dx, dy) in ((MX, MY, 1, 1), (MX + MS, MY, -1, 1), (MX, MY + MS, 1, -1), (MX + MS, MY + MS, -1, -1)):
        cv2.line(arr, (x, y), (x + dx * L, y), c, 6, cv2.LINE_AA); cv2.line(arr, (x, y), (x, y + dy * L), c, 6, cv2.LINE_AA)

# ---------- assets ----------
AV = Image.open('avatar.jpg').convert('RGB').resize((560, 560), Image.LANCZOS)
avm = Image.new('L', (560, 560), 0); ImageDraw.Draw(avm).ellipse((0, 0, 559, 559), fill=255)
LOGO = Image.open('logo.jpg').convert('RGB')
if LANG != 'he': LOGO = LOGO.crop((0, 0, LOGO.width, int(LOGO.height * 0.735)))
lw = 560; LOGO = LOGO.resize((lw, int(LOGO.height * lw / LOGO.width)), Image.LANCZOS)

def chip(s, size, bg, fg=(255, 255, 255), pad=(26, 14)):
    ti = text_img(s, size, fg, True, shadow=False)
    w, h = ti.width + pad[0] * 2 - 40, ti.height + pad[1] * 2 - 40
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(im).rounded_rectangle((0, 0, w - 1, h - 1), radius=h // 2, fill=bg + (235,), outline=(255, 255, 255, 120), width=2)
    im.alpha_composite(ti, (pad[0] - 20, pad[1] - 20))
    return im
CHIPS = None

def make_card(rec):
    cw, chh = 330, 430
    c = Image.new('RGBA', (cw + 40, chh + 40), (0, 0, 0, 0))
    sh = Image.new('RGBA', c.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((24, 28, cw + 24, chh + 28), 18, fill=(0, 0, 0, 160))
    c = Image.alpha_composite(c, sh.filter(ImageFilter.GaussianBlur(10)))
    d = ImageDraw.Draw(c)
    d.rounded_rectangle((20, 20, cw + 20, chh + 20), 18, fill=(250, 247, 240, 255))
    lg = LOGO_SMALL
    c.alpha_composite(lg, (int(20 + cw / 2 - lg.width / 2), 40))
    d.rectangle((50, 40 + lg.height + 14, cw - 10, 40 + lg.height + 18), fill=ORANGE + (255,))
    ti = text_img(rec, fit(rec, 34, cw - 40), (30, 60, 40), True, shadow=False)
    c.alpha_composite(ti, (int(20 + cw / 2 - ti.width / 2), int(40 + lg.height + 22)))
    y0 = 40 + lg.height + 22 + ti.height - 10
    rr = np.random.default_rng(len(rec))
    for j in range(7):
        w_ = int(cw * (0.55 + 0.35 * rr.random()))
        x0 = 20 + cw - 30 - w_ if RTL else 50
        d.rounded_rectangle((x0, y0 + j * 30, x0 + w_, y0 + j * 30 + 12), 6, fill=(200, 196, 188, 255))
    return c
LOGO_SMALL = LOGO.copy(); LOGO_SMALL = LOGO_SMALL.resize((150, int(LOGO_SMALL.height * 150 / LOGO_SMALL.width)), Image.LANCZOS).convert('RGBA')
LETTER_CARDS = [make_card(r) for r in T['recips']]
STAMP = Image.new('RGBA', (220, 220), (0, 0, 0, 0)); _d = ImageDraw.Draw(STAMP)
_d.ellipse((6, 6, 214, 214), fill=(37, 170, 90, 255), outline=(255, 255, 255, 255), width=10)
_d.line((60, 115, 98, 155), fill=(255, 255, 255, 255), width=22); _d.line((98, 155, 165, 72), fill=(255, 255, 255, 255), width=22)

# ---------- timeline ----------
S = [3.2, 3.0, 2.8, 2.4, 2.9, 3.0]
B = np.cumsum([0] + S)
TOTAL = B[-1]

def dip(t, a, b, fin=0.25, fout=0.22):
    return clamp((t - a) / fin) * clamp((b - t) / fout)

def frame_at(t):
    global CHIPS
    if t < B[1]:  # ---- scene 1: fire
        lt = t - B[0]
        f = fire_rgb(t, 0.75 + 0.35 * ease(lt / 2.5)).astype(np.float32)
        sky = np.linspace(0, 1, H, dtype=np.float32)[:, None, None]
        f = f * np.clip(sky * 1.6 - 0.15, 0.08, 1)
        f = f * (1 - sil_f) + sil_f * np.array((6, 4, 3), np.float32)
        arr = np.clip(f, 0, 255).astype(np.uint8)
        for (wx, wy) in wins:
            fl = 0.6 + 0.4 * math.sin(t * 17 + wx)
            cv2.rectangle(arr, (wx - 12, wy - 14), (wx + 12, wy + 14), (int(255 * fl), int(150 * fl), 40), -1)
        draw_embers(arr, t, 1.0, 0.15)
        sc = 1.0 + 0.05 * lt / S[0]
        if sc != 1:
            arr = cv2.resize(arr, None, fx=sc, fy=sc); oy = (arr.shape[0] - H) // 2; ox = (arr.shape[1] - W) // 2; arr = arr[oy:oy + H, ox:ox + W]
        im = Image.fromarray(arr).convert('RGBA')
        k = ease((lt - 0.15) / 0.5)
        put(im, '2027', 300, W / 2, 360, k, (255, 236, 200), f=ImageFont.truetype(POP_B, 300), scale=1.25 - 0.25 * k, key='y')
        k2 = ease((lt - 0.7) / 0.5)
        s1 = fit(T['s1a'], 68, 980)
        put(im, T['s1a'], s1, W / 2, 600, k2, dy=30 * (1 - k2)); put(im, T['s1b'], s1, W / 2, 690, k2, dy=30 * (1 - k2))
        put(im, T['src'], 34, W / 2, 790, ease((lt - 1.2) / 0.5) * 0.85, (230, 210, 190), bold=False)
        a = dip(t, B[0], B[1], 0.35, 0.18)
    elif t < B[3]:  # ---- scenes 2-3: map
        s2 = t < B[2]
        lt = t - (B[1] if s2 else B[2])
        bg = np.zeros((H, W, 3), np.uint8); bg[:] = (8, 22, 15)
        ff = fire_rgb(t, 0.45); bg = cv2.addWeighted(bg, 1, (ff * 0.35).astype(np.uint8), 1, 0)
        if s2:
            m = map_layer(ease((lt - 0.5) / 2.0), 1.0, 0, clamp((lt - 2.0) / 0.9))
        else:
            m = map_layer(1.0, 1.0, 0.28 * ease(lt / 0.5), 1.0)
        zoom = 1.0 + 0.04 * ((t - B[1]) / (B[3] - B[1]))
        mz = cv2.resize(m, None, fx=zoom, fy=zoom); o = (mz.shape[0] - MS) // 2; mz = mz[o:o + MS, o:o + MS]
        reg = bg[MY:MY + MS, MX:MX + MS]
        mk = (MAPMASK[..., None] / 255.0)
        bg[MY:MY + MS, MX:MX + MS] = (mz * mk + reg * (1 - mk)).astype(np.uint8)
        hud(bg, t)
        im = Image.fromarray(bg).convert('RGBA')
        if s2:
            k = ease(lt / 0.45)
            put(im, T['s2a'], fit(T['s2a'], 76, 980), W / 2, 230, k, (255, 255, 255), dy=-20 * (1 - k))
            k2 = ease((lt - 0.4) / 0.5)
            put(im, T['s2b'], fit(T['s2b'], 50, 1000), W / 2, 345, k2, GOLD)
            # legend
            lg = ease((lt - 1.0) / 0.6)
            cols = [ORANGE, (215, 210, 200), GOLD, BLUE]
            for i, (lab, col) in enumerate(zip(T['legend'], cols)):
                ki = ease((lt - 1.0 - i * 0.18) / 0.4)
                y = 1545 + 80 * (i // 2); x = W / 2 + (240 if (i % 2 == 0) != (not RTL) else -240) if False else (W / 2 + (230 if i % 2 == 0 else -230) * (1 if RTL else -1))
                c = chip(lab, 34, col if i != 1 else (90, 90, 90), (20, 12, 6) if i in (0, 2) else (255, 255, 255))
                if ki > 0:
                    c2 = c.copy(); c2.putalpha(c2.getchannel('A').point(lambda v: int(v * ki)))
                    im.alpha_composite(c2, (int(x - c.width / 2), int(y - c.height / 2 + 20 * (1 - ki))))
        else:
            # tags on map
            tag_pos = [(MX + 170, MY + 170), (MX + MS - 210, MY + MS - 230), (MX + MS // 2, MY + MS // 2 + 20)]
            tag_col = [(30, 120, 70), (30, 110, 190), (150, 70, 40)]
            for i, (lab, p, col) in enumerate(zip(T['tags'], tag_pos, tag_col)):
                ki = ease((lt - 0.15 - i * 0.28) / 0.35)
                if ki <= 0: continue
                c = chip(lab, 40, col)
                sc = 0.6 + 0.4 * ki
                c2 = c.resize((int(c.width * sc), int(c.height * sc)), Image.LANCZOS); c2.putalpha(c2.getchannel('A').point(lambda v: int(v * ki)))
                d = ImageDraw.Draw(im); d.ellipse((p[0] - 12, p[1] + 34, p[0] + 12, p[1] + 58), fill=(255, 255, 255, int(255 * ki)))
                im.alpha_composite(c2, (int(p[0] - c2.width / 2), int(p[1] - c2.height / 2)))
            # cost chips
            for i, p in enumerate([(MX + 300, MY + 820), (MX + 760, MY + 330)]):
                ki = ease((lt - 1.0 - i * 0.25) / 0.35)
                if ki <= 0: continue
                c = chip(T['cost'], 32, (40, 30, 20), GOLD); c.putalpha(c.getchannel('A').point(lambda v: int(v * ki)))
                im.alpha_composite(c, (int(p[0] - c.width / 2), int(p[1] - c.height / 2)))
            for i, line in enumerate(T['s3']):
                ki = ease((lt - 0.2 - i * 0.45) / 0.4)
                sz = fit(T['s3'][2], 58, 1000) if i == 2 else min(66, fit(T['s3'][0], 66, 1000), fit(T['s3'][1], 66, 1000))
                col = (255, 255, 255) if i < 2 else GOLD
                put(im, line, sz, W / 2, 150 + i * 100, ki, col, dy=-24 * (1 - ki))
            cv2_dummy = None
        a = dip(t, B[1], B[3], 0.25, 0.2) if True else 1
        # small crossfade at 2->3 boundary
        if abs(t - B[2]) < 0.12: a *= 0.75 + abs(t - B[2]) / 0.12 * 0.25
    elif t < B[4]:  # ---- scene 4: avatar
        lt = t - B[3]
        bg = (fire_rgb(t, 0.5) * 0.55).astype(np.uint8)
        bg = cv2.addWeighted(bg, 1, np.full_like(bg, (6, 18, 12)), 1, 0)
        draw_embers(bg, t, 0.7, 0.3)
        im = Image.fromarray(bg).convert('RGBA')
        k = ease(lt / 0.5)
        sc = 0.85 + 0.15 * k + 0.03 * lt / S[3]
        ring = Image.new('RGBA', (760, 760), (0, 0, 0, 0)); d = ImageDraw.Draw(ring)
        rot = lt * 120
        d.ellipse((20, 20, 740, 740), outline=ORANGE + (int(120 * k),), width=4)
        d.arc((40, 40, 720, 720), rot, rot + 110, fill=GOLD + (int(255 * k),), width=12)
        d.arc((40, 40, 720, 720), rot + 180, rot + 250, fill=ORANGE + (int(255 * k),), width=12)
        gl = ring.filter(ImageFilter.GaussianBlur(10)); ring = Image.alpha_composite(gl, ring)
        rs = ring.resize((int(760 * sc), int(760 * sc)))
        im.alpha_composite(rs, (int(W / 2 - rs.width / 2), int(760 - rs.height / 2)))
        av = AV.resize((int(560 * sc), int(560 * sc))); am = avm.resize(av.size).point(lambda v: int(v * k))
        im.paste(av, (int(W / 2 - av.width / 2), int(760 - av.height / 2)), am)
        k2 = ease((lt - 0.35) / 0.45)
        put(im, T['s4a'], fit(T['s4a'], 84, 1000), W / 2, 1260, k2, (255, 255, 255), dy=26 * (1 - k2))
        k3 = ease((lt - 0.7) / 0.45)
        put(im, T['s4b'], fit(T['s4b'], 70, 1000), W / 2, 1380, k3, GOLD, dy=26 * (1 - k3))
        a = dip(t, B[3], B[4], 0.2, 0.18)
    elif t < B[5]:  # ---- scene 5: letters
        lt = t - B[4]
        bg = (fire_rgb(t, 0.4) * 0.4).astype(np.uint8)
        bg = cv2.addWeighted(bg, 1, np.full_like(bg, (8, 22, 15)), 1, 0)
        im = Image.fromarray(bg).convert('RGBA')
        k = ease(lt / 0.4)
        put(im, T['l1'], fit(T['l1'], 76, 1000), W / 2, 230, k, (255, 255, 255), dy=-20 * (1 - k))
        put(im, T['l2'], fit(T['l2'], 56, 1000), W / 2, 340, ease((lt - 0.3) / 0.4), GOLD)
        for i, rec in enumerate(T['recips']):
            ki = ease((lt - 0.35 - i * 0.32) / 0.45)
            if ki <= 0: continue
            card = LETTER_CARDS[i]
            ang = (-9, 0, 9)[i] * ki
            cs = card.rotate(ang, resample=Image.BICUBIC, expand=True)
            sc = 0.75 + 0.25 * ki
            cs = cs.resize((int(cs.width * sc), int(cs.height * sc)), Image.LANCZOS)
            cs.putalpha(cs.getchannel('A').point(lambda v: int(v * ki)))
            cx = W / 2 + (-300, 0, 300)[i] * ki * (-1 if RTL else 1)
            cy = 980 + (40, 0, 40)[i] + 260 * (1 - ki)
            im.alpha_composite(cs, (int(cx - cs.width / 2), int(cy - cs.height / 2)))
            # check stamp
            kc = ease((lt - 1.1 - i * 0.2) / 0.25)
            if kc > 0:
                st = STAMP.resize((int(110 * (1.6 - 0.6 * kc)), int(110 * (1.6 - 0.6 * kc))), Image.LANCZOS)
                st.putalpha(st.getchannel('A').point(lambda v: int(v * kc)))
                im.alpha_composite(st, (int(cx - st.width / 2 + 80), int(cy + 130 - st.height / 2)))
        kb = ease((lt - 1.8) / 0.35)
        if kb > 0:
            pulse = 1 + 0.04 * math.sin(lt * 12)
            b = chip(T['send'], 56, (37, 211, 102), (255, 255, 255), pad=(60, 26))
            b = b.resize((int(b.width * pulse), int(b.height * pulse)), Image.LANCZOS); b.putalpha(b.getchannel('A').point(lambda v: int(v * kb)))
            im.alpha_composite(b, (int(W / 2 - b.width / 2), int(1500 - b.height / 2)))
        a = dip(t, B[4], B[5], 0.2, 0.18)
    else:  # ---- scene 6: logo / payoff
        lt = t - B[5]
        bg = np.zeros((H, W, 3), np.uint8); bg[:] = (8, 26, 17)
        yv = np.linspace(-1, 1, H, dtype=np.float32)[:, None]; xv = np.linspace(-1, 1, W, dtype=np.float32)[None, :]
        rad = np.exp(-((xv * 0.9) ** 2 + ((yv + 0.25) * 1.3) ** 2) * 2.2)
        glow = (rad[..., None] * np.array((60, 110, 70), np.float32) * (0.6 + 0.4 * ease(lt / 1))).astype(np.uint8)
        bg = cv2.add(bg, glow)
        draw_embers(bg, t, 0.5, 0.4)
        im = Image.fromarray(bg).convert('RGBA')
        k = ease(lt / 0.5)
        flash = clamp(1 - lt / 0.35) * 0.55
        pl = Image.new('RGBA', (LOGO.width + 60, LOGO.height + 60), (0, 0, 0, 0))
        ImageDraw.Draw(pl).rounded_rectangle((0, 0, pl.width - 1, pl.height - 1), radius=48, fill=(255, 255, 255, 255))
        pl.paste(LOGO, (30, 30))
        sc = 0.8 + 0.2 * k
        pls = pl.resize((int(pl.width * sc), int(pl.height * sc)), Image.LANCZOS); pls.putalpha(pls.getchannel('A').point(lambda v: int(v * k)))
        im.alpha_composite(pls, (int(W / 2 - pls.width / 2), int(520 - pls.height / 2)))
        k2 = ease((lt - 0.45) / 0.45); k3 = ease((lt - 0.8) / 0.45); k4 = ease((lt - 1.3) / 0.5)
        sz = fit(T['s5b'], 70, 1000)
        put(im, T['s5a'], fit(T['s5a'], 60, 1000), W / 2, 960, k2, (225, 225, 215), bold=False, dy=20 * (1 - k2))
        put(im, T['s5b'], sz, W / 2, 1060, k2, (255, 255, 255), dy=20 * (1 - k2))
        put(im, T['s5c'], fit(T['s5c'], 96, 1000), W / 2, 1220, k3, ORANGE, scale=1.1 - 0.1 * k3)
        nm = T['name'] + ' · Modern Forest'
        put(im, nm, fit(nm, 56, 1000), W / 2, 1420, k4, GOLD)
        if flash > 0:
            fl = Image.new('RGBA', (W, H), (255, 220, 170, int(255 * flash))); im.alpha_composite(fl)
        a = clamp((B[6] - t) / 0.5) if t > B[6] - 0.5 else 1.0
        a *= clamp(lt / 0.08)
    arr = np.asarray(im.convert('RGB'))
    if a < 1: arr = (arr * a).astype(np.uint8)
    return arr

if ONLY:
    for tt in ONLY:
        Image.fromarray(frame_at(tt)).save(f'{OUT}_{tt:.2f}.jpg', quality=88)
    sys.exit()

n = int(round(TOTAL * FPS))
p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', OUT + '.tmp.mp4'], stdin=subprocess.PIPE)
for i in range(n):
    p.stdin.write(frame_at(i / FPS).tobytes())
p.stdin.close(); rc = p.wait()
import os
if rc == 0: os.replace(OUT + '.tmp.mp4', OUT)
print('done', n, rc)
