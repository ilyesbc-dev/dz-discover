"""Acquire open-license photos with attribution from Wikimedia; no invented visuals."""
import urllib.request,urllib.parse,json,pathlib,concurrent.futures,html,re
from PIL import Image,ImageOps
from io import BytesIO
root=pathlib.Path(__file__).resolve().parents[1]
def query(host,params):
 u='https://'+host+'/w/api.php?'+urllib.parse.urlencode({**params,'format':'json'})
 return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'DZDiscover/1.0 (open-license tourism portfolio)'}),timeout=30))
places={'algiers':'Algiers','constantine':'Constantine, Algeria','bejaia':'Béjaïa','skikda':'Skikda','oran':'Oran','tlemcen':'Tlemcen','tipaza':'Tipasa','ghardaia':'Ghardaïa','djanet':'Djanet','tamanrasset':'Tamanrasset','timimoun':'Timimoun','tassili':"Tassili n'Ajjer",'timgad':'Timgad','djemila':'Djémila','couscous':'Couscous'}
overrides={'hero':'Algerian Desert.jpg','constantine':"جسر سيدي مسيد أو قنطرة السبيطار.JPG",'timimoun':'Désert à Timimoun, Adrar, Algérie.jpg','djanet':'Djanet la perle du desert algerienne.jpg'}
def clean(s): return html.unescape(re.sub('<[^>]+>','',s)).strip()
def get(k):
 try:
  page={}
  if k in places:
   q=query('en.wikipedia.org',{'action':'query','titles':places[k],'redirects':1,'prop':'pageimages|coordinates','piprop':'name','colimit':1})
   page=next(iter(q['query']['pages'].values()))
  filename=overrides.get(k,page.get('pageimage'))
  if not filename:return k,{'error':'No image'}
  i=next(iter(query('commons.wikimedia.org',{'action':'query','titles':'File:'+filename,'prop':'imageinfo','iiprop':'url|extmetadata','iiurlwidth':1920 if k=='hero' else 1280})['query']['pages'].values()))['imageinfo'][0];m=i['extmetadata']
  lic=m.get('LicenseShortName',{}).get('value','')
  if not (lic.startswith('CC BY') or lic.startswith('CC0') or lic=='Public domain'):return k,{'error':'Unknown license '+lic}
  img=urllib.request.urlopen(urllib.request.Request(i.get('thumburl',i['url']),headers={'User-Agent':'DZDiscover/1.0 (open-license tourism portfolio)'}),timeout=40).read()
  im=ImageOps.exif_transpose(Image.open(BytesIO(img))).convert('RGB');im.thumbnail((2000 if k=='hero' else 1400,1400));im.save(root/'public/photos'/f'{k}.webp','WEBP',quality=85)
  coords=page.get('coordinates',[{}])[0]
  return k,{'title':filename,'artist':clean(m.get('Artist',{}).get('value','')),'license':lic,'licenseUrl':m.get('LicenseUrl',{}).get('value',''),'source':i['descriptionurl'],'location':places.get(k,'Algerian Sahara'),'lat':coords.get('lat'),'lng':coords.get('lon')}
 except Exception as e: return k,{'error':str(e)}
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
 result=dict(pool.map(get,['hero',*places]))
(root/'data/photos.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
print(json.dumps(result,ensure_ascii=False,indent=2))
