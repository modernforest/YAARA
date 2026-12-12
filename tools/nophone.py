import re
E='Modanys@hotmail.com'
PH=r'(?:\+?972-?54-?302-?0402|054-?302-?0402|\+?972-?3-?559-?7797|03-?559-?7797)'
def strip(doc, emailus):
    n0=len(doc)
    # contact grid buttons with phone/WhatsApp
    doc=re.sub(r'<a class="cbtn[^"]*"(?:(?!</a>).)*?'+PH+r'(?:(?!</a>).)*?</a>\s*', '', doc, flags=re.S)
    # tel: buttons
    doc=re.sub(r'<a [^>]*href="tel:[^"]*"[^>]*>[^<]*</a>', '', doc)
    # WhatsApp link right before an email button -> drop
    doc=re.sub(r'<a [^>]*href="https://wa\.me/972543020402"[^>]*>[^<]*</a>(?=<a class="btn" href="mailto:)', '', doc)
    # remaining bare WhatsApp buttons -> email button
    doc=re.sub(r'<a class="btn"([^>]*)href="https://wa\.me/972543020402"[^>]*>[^<]*</a>', '<a class="btn fire" href="mailto:'+E+'">'+emailus+'</a>', doc)
    # wa links with prefilled text -> mailto body
    doc=doc.replace('https://wa.me/972543020402?text=', 'mailto:'+E+'?body=')
    doc=doc.replace('https://wa.me/972543020402', 'mailto:'+E)
    # phone numbers in report texts
    doc=re.sub(r'(?:WhatsApp|واتساب|וואטסאפ|טלפון)?:?\s*'+PH+r'\s*·\s*', '', doc)
    doc=re.sub(r'\s*·\s*'+PH, '', doc)
    doc=re.sub(r'[ ]*'+PH, '', doc)
    # hide WhatsApp-only UI (floating bubble, send-to-Shai button)
    doc=doc.replace('</body>','<style>.fwa,#kWa{display:none!important}</style></body>',1)
    return doc
