import json,os,hashlib,time,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
B='https://lovely-frangollo-398659.netlify.app/'
def g(x):
    p,h=x;e=''
    for i in range(4):
        try:
            d=urllib.request.urlopen(urllib.request.Request(B+urllib.parse.quote(p),headers={'User-Agent':'Mozilla/5.0'}),timeout=60).read()
            if hashlib.sha256(d).hexdigest()==h:
                os.makedirs(os.path.dirname(p) or '.',exist_ok=True);open(p,'wb').write(d);return None
            return [p,'different',len(d)]
        except Exception as ex: e=str(ex);time.sleep(2)
    return [p,e]
L=json.load(open('.transfert/liste.json'))
with ThreadPoolExecutor(6) as t: r=[x for x in t.map(g,L) if x]
json.dump({'total':len(L),'echecs':r},open('.transfert/rapport.json','w'),indent=0)
print(len(L),len(r),r[:20])
