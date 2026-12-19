# Official logo everywhere (video/assets/logo/vector on branch video-tools; compact copies in tools/up/logo/).
# .bb = the official emblem (tiny marks: header, favicon, section icons); .bt = the official full lockup on light
# (Hebrew line in Yaara only); #mfLgD = the official lockup on dark (dark PDF cover). No redrawn or text logos.
import os,re,base64
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'logo')
def uri(n):
  ext=n.rsplit('.',1)[1];return 'data:image/%s;base64,'%('png' if ext=='png' else 'webp')+base64.b64encode(open(os.path.join(D,n),'rb').read()).decode()
def sylvia_images(I):
  """Sylvia/Georgian shared images: 0 apple icon, 1 favicon, 2 emblem, 3 lockup on light, 4 portrait (kept), 5 lockup on dark, 6 intro film poster."""
  I[0]=uri('apple.png');I[1]=uri('fav.png');I[2]=uri('emb.webp');I[3]=uri('light.webp')
  while len(I)<7:I.append('')
  I[5]=uri('dark.webp');I[6]=uri('../vid/intro.webp');return I
def _rep(h,a,b,v,tag,n=1):
  c=h.count(a);assert c==n,(v,tag,c);return h.replace(a,b)
def _sub(h,pat,b,v,tag,n=1):
  h2,c=re.subn(pat,b,h,flags=re.S);assert c==n,(v,tag,c);return h2
def footer_nfpa(h,v):
  # bottom credit line only: NFPA 1140 stays where it is a source under a recommendation
  def f(m):return re.sub(r'NFPA 1140\s*[,،、]\s*','',m.group(0))
  return re.sub(r'<footer>.*?</footer>',f,h,flags=re.S)
def apply(h,v):
  h=footer_nfpa(h,v)
  if '/*mfOffLogo*/' in h:return h
  if v=='he':
    h=_sub(h,r'<link rel="apple-touch-icon" href="data:[^"]+">',lambda m:'<link rel="apple-touch-icon" href="'+uri('apple.png')+'">',v,'apple')
    h=_sub(h,r'<link rel="icon" type="image/png" href="data:[^"]+">',lambda m:'<link rel="icon" type="image/png" href="'+uri('fav.png')+'">',v,'fav')
    h=_sub(h,r'<img src="data:[^"]+" alt="" class="bb">',lambda m:'<img src="'+uri('emb.webp')+'" alt="" class="bb">',v,'bb')
    h=_sub(h,r'<img src="data:[^"]+" alt="Modern Forest" class="bt">',lambda m:'<img src="'+uri('light_he.webp')+'" alt="Modern Forest" class="bt"><img id="mfLgD" hidden alt="" src="'+uri('dark_he.webp')+'">',v,'bt')
  else:
    h=_rep(h,'<img src="@@DATA3@@" alt="Modern Forest" class="bt">','<img src="@@DATA3@@" alt="Modern Forest" class="bt"><img id="mfLgD" hidden alt="" src="@@DATA5@@">',v,'bt')
  # logo(): the lockup alone (it already holds the emblem)
  h=_sub(h,r'const logo=\(h=40\)=>`<span class="lk" style="--h:\$\{h\}px"><img src="\$\{BK\}" alt=""><img src="\$\{TX\}" alt="Modern Forest"></span>`;',
         lambda m:'/*mfOffLogo*/const logo=(h=40)=>`<span class="lk" style="--h:${Math.round(h*1.8)}px"><img src="${TX}" alt="Modern Forest" style="height:var(--h);width:auto"></span>`;',v,'logo')
  # splash: official lockup on its white plate
  h=_sub(h,r'\.innerHTML=`<img src="\$\{BK\}" alt=""><img src="\$\{TX\}" alt="Modern Forest" style="[^"]*">`',
         lambda m:'.innerHTML=`<img src="${TX}" alt="Modern Forest" style="height:112px;width:auto">`',v,'splash')
  # report sheet closing: official lockup instead of a typed wordmark
  h=_sub(h,r'<div class="slogan"><div class="sl-logo">.*?</div><b>MODERN FOREST</b><i>Controlling Nature</i>(?:<span>[^<]*</span>)?</div>',
         lambda m:'<div class="slogan"><img src="${TX}" alt="Modern Forest" style="display:block;margin:0 auto;width:min(300px,78%);height:auto;background:#fff;border-radius:16px;padding:14px 18px;box-sizing:border-box"></div>',v,'slogan')
  # PDF page header: the lockup in the white box
  h=_sub(h,r'c\.roundRect\((40|W-240),14,200,124,14\);c\.fill\(\);if\(bb\)\{.*?c\.drawImage\(bt,(?:52|W-228),112,w,h\)\}',
         lambda m:'c.roundRect(%s,10,200,132,14);c.fill();if(bt&&bt.naturalWidth){const r=Math.min(184/bt.naturalWidth,120/bt.naturalHeight),w=bt.naturalWidth*r,h=bt.naturalHeight*r;c.drawImage(bt,%s-w/2,76-h/2,w,h)}'%(m.group(1),'140' if m.group(1)=='40' else 'W-140'),v,'pdfhead')
  # PDF/PNG closing: lockup image instead of gradient typed logo
  h=_sub(h,r"const gr=x\.createLinearGradient\(200,0,W-200,0\);.*?x\.fillText\('MODERN FOREST',W/2,y\+50\);.*?y\+=(?:200|150);",
         lambda m:"{const bt=document.querySelector('.plate .bt');if(bt&&bt.naturalWidth){const r=Math.min(420/bt.naturalWidth,190/bt.naturalHeight),w=bt.naturalWidth*r,hh=bt.naturalHeight*r;x.drawImage(bt,W/2-w/2,y,w,hh)}}y+=210;",v,'close')
  # certificate card: lockup instead of the header mark
  h=_rep(h,"const lg=document.querySelector('.plate img,.top img');if(lg&&lg.complete&&lg.naturalWidth){const s=Math.min(150/lg.naturalWidth,110/lg.naturalHeight)",
           "const lg=document.querySelector('.plate .bt');if(lg&&lg.complete&&lg.naturalWidth){const s=Math.min(240/lg.naturalWidth,140/lg.naturalHeight)",v,'cert')
  # map watermark: the lockup alone in its white box
  h=_sub(h,r'const bw=Math\.max\(70,S\.W\*\.16\),bh=bw\*1\.05,(.*?)const ih=bh\*\.68,iw=ih\*bkI\.naturalWidth/bkI\.naturalHeight;.*?ctx\.drawImage\(txI,x0\+\(bw-tw\)/2,y0\+bh\*\.8,tw,th\)',
         lambda m:'const bw=Math.max(70,S.W*.16),bh=bw*.8,'+m.group(1)+'const r=Math.min(bw*.88/txI.naturalWidth,bh*.88/txI.naturalHeight),tw=txI.naturalWidth*r,th=txI.naturalHeight*r;ctx.drawImage(txI,x0+(bw-tw)/2,y0+(bh-th)/2,tw,th)',v,'mapmark')
  # splash tag line repeated the logo as text
  h=h.replace('</head>','<style>.sp-tag{display:none!important}</style></head>',1)
  return h
