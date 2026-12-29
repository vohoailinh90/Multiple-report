import json,sys,urllib.parse,subprocess,re
from concurrent.futures import ThreadPoolExecutor
def q(a):
    s,n=a
    u="https://www.ebi.ac.uk/europepmc/webservices/rest/search?"+urllib.parse.urlencode(dict(query=s,resultType='core',format='json',pageSize=n))
    o=subprocess.run(['curl','-sSm','40',u],capture_output=True,text=True).stdout
    try: rs=json.loads(o)['resultList']['result']
    except Exception as e: return s+' ERR '+o[:200]
    return '==== '+s+'\n'+'\n'.join(f"## {r.get('id')} {r.get('pmcid')} {r.get('doi')} | {r.get('title')} | {r.get('authorString','')[:60]} | {r.get('journalInfo',{}).get('journal',{}).get('title')} {r.get('pubYear')} OA={r.get('isOpenAccess')}\n{re.sub('<[^>]+>','',r.get('abstractText',''))[:L]}" for r in rs)
L=int(sys.argv[1]); a=sys.argv[2:]
with ThreadPoolExecutor(4) as e: print('\n'.join(e.map(q,[(s,6) for s in a])))
