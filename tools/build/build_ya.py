a=open('/home/claude/gh/yaara/app/index.html',encoding='utf8').read()
src=open('/home/claude/yaara/index.html',encoding='utf8').read()
k=a.index('<link rel="apple-touch-icon" href="data:')
prefix=a[:k]
assert prefix.count('<head>')==1
pre_head=prefix[:prefix.index('<head>')]
assert src.startswith(pre_head),'pre-head differs'
j=src.index('<head>')+len('<head>')
out=prefix+src[j:]
sw='<!--/mfx3d-src--><script>if(\'serviceWorker\' in navigator)navigator.serviceWorker.register(\'sw.js\').catch(function(){})</script></body>'
assert out.count('<!--/mfx3d-src--></body>')==1
out=out.replace('<!--/mfx3d-src--></body>',sw)
open('/home/claude/gh/yaara/app/index.html','w',encoding='utf8').write(out);print('built',len(out))
