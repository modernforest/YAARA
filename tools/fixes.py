M = {
 'he': ('הניתוח לוקח יותר מדי זמן ונעצר. נסה שוב – עם פחות תמונות או בחיבור טוב יותר.', 'כתוב את שם היישוב לפני הניתוח:', 'המשך'),
 'en': ('The analysis took too long and was stopped. Try again – with fewer photos or a better connection.', 'Enter the community name before the analysis:', 'Continue'),
 'ar': ('استغرق التحليل وقتًا طويلًا وتم إيقافه. حاول مرة أخرى – بصور أقل أو باتصال أفضل.', 'اكتب اسم البلدة قبل التحليل:', 'متابعة'),
 'es': ('El análisis tardó demasiado y se detuvo. Inténtalo de nuevo, con menos fotos o mejor conexión.', 'Escribe el nombre de la población antes del análisis:', 'Continuar'),
 'pt': ('A análise demorou demasiado e foi interrompida. Tenta de novo, com menos fotos ou melhor ligação.', 'Escreve o nome da localidade antes da análise:', 'Continuar'),
 'ka': ('ანალიზმა ძალიან დიდხანს გასტანა და შეჩერდა. სცადე ხელახლა – ნაკლები ფოტოთი ან უკეთესი კავშირით.', 'ანალიზამდე ჩაწერე დასახლების სახელი:', 'გაგრძელება'),
}
A0 = "async function analyze(){go('busy');"
D0 = "compute();go('done');showResults()}\n  catch(e){clearInterval(bt);go('ready');"
def patch(doc, code):
    to, tq, ok = M[code]
    assert doc.count(A0) == 1 and doc.count(D0) == 1, code
    a1 = ("async function analyze(){const _tw=(S.town||'').trim();if(_tw.length<2||!/\\p{L}/u.test(_tw)){const P=$('panel');if(!$('townFix')){P.insertAdjacentHTML('afterbegin',"
          "'<div class=\"card\" id=\"townFix\" style=\"border:2px solid var(--fire)\"><p class=\"warn\" style=\"margin:0 0 6px\">" + tq + "</p><div class=\"pb\"><label><input id=\"townFixIn\"></label><button class=\"btn pri\" id=\"townFixGo\">" + ok + "</button></div></div>');"
          "$('townFixGo').onclick=()=>{const v=$('townFixIn').value.trim();if(v.length<2||!/\\p{L}/u.test(v)){$('townFixIn').focus();return}S.town=v;$('townFix').remove();analyze()}}"
          "$('townFixIn').focus();$('townFix').scrollIntoView({block:'center',behavior:'smooth'});return}"
          "const _rid=S._rid=(S._rid||0)+1;const _to=setTimeout(()=>{if(S._rid===_rid&&S.stage==='busy'){S._rid++;clearInterval(bt);go('ready');$('panel').insertAdjacentHTML('afterbegin','<p class=\"warn\">" + to + "</p>')}},240000);go('busy');")
    d1 = "compute();clearTimeout(_to);if(S._rid!==_rid)return;go('done');showResults()}\n  catch(e){clearTimeout(_to);if(S._rid!==_rid)return;clearInterval(bt);go('ready');"
    doc = doc.replace(A0, a1).replace(D0, d1)
    # panel: stop following when the map is off screen; hide WhatsApp bubble while the panel floats
    css = "<style>body.mapoff #panel{position:static!important}body.pnl:not(.mapoff) .fwa{display:none!important}</style>"
    js = ("<script>(function(){var m=document.getElementById('map'),p=document.getElementById('panel'),b=document.body;if(!m||!p)return;"
          "function u(){b.classList.toggle('pnl',!!p.firstElementChild)}new MutationObserver(u).observe(p,{childList:true});u();"
          "if(window.IntersectionObserver)new IntersectionObserver(function(e){b.classList.toggle('mapoff',!e[0].isIntersecting)},{threshold:0}).observe(m)})()</script>")
    assert doc.count('</body>') == 1, code
    doc = doc.replace('</body>', css + js + '</body>')
    return doc
