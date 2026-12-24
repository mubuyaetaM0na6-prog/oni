import json,sys,os
d=os.path.dirname(os.path.abspath(__file__))
r=lambda p:open(os.path.join(d,p),encoding='utf-8').read()
blobs=json.load(open(os.path.join(d,'assets/blobs.json')))
js=r('src/app.js')+r('src/gpu.js')+r('src/features.js');css=r('src/style.css')
for k,v in blobs.items(): js=js.replace(k,v); css=css.replace(k,v)
shell=r('src/shell.html').replace('<script>/*JS*/</script>','<script type="text/plain" id="pdflib">'+r('vendor/pdf.min.js')+'</script><script type="text/plain" id="pdfworker">'+r('vendor/pdf.worker.min.js')+'</script><script>/*JS*/</script>',1)
out=shell.replace('/*CSS*/',css,1).replace('/*JS*/',js,1)
for folder in ['dist','docs']:
    os.makedirs(os.path.join(d,folder),exist_ok=True)
    open(os.path.join(d,folder,'index.html'),'w',encoding='utf-8').write(out)
print('built',len(out))
