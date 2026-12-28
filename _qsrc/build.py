# Builds brain-bee-clinical-questions.js from _qsrc/clin-*.txt
import glob,json,hashlib,re,sys
SEE={'spinal-cord':('cord-syndromes/','Open spinal cord syndromes →','Onurğa beyni sindromlarını aç →'),
 'stroke':('blood-supply/','Open blood supply and stroke →','Qan təchizatı və insultu aç →'),
 'localization':('clinical.html','More clinical tools →','Digər klinik alətlər →'),
 'cranial-nerves':('cn-drill/','Open the cranial nerve drill →','Kəllə sinirləri məşqini aç →'),
 'neuro-imaging':('ct/','Open the CT reading room →','KT oxu otağını aç →'),
 'neuro-disease':('clinical.html','More clinical tools →','Digər klinik alətlər →'),
 'peripheral':('clinical.html','More clinical tools →','Digər klinik alətlər →')}
out=[];ids=set();errs=[]
for f in sorted(glob.glob('_qsrc/clin-*.txt')):
    for blk in open(f).read().split('\n### ')[0:]:
        blk=blk.strip().lstrip('#').strip()
        if not blk: continue
        L=blk.split('\n'); head=[x.strip() for x in L[0].split('|')]
        qid,mod,tier,diff=head[0],head[1],int(head[2]),int(head[3])
        d={'choices':[]}
        for ln in L[1:]:
            if ln.startswith('Q: '): d['qen']=ln[3:]
            elif ln.startswith('QA: '): d['qaz']=ln[4:]
            elif ln.startswith('W: '): d['wen']=ln[3:]
            elif ln.startswith('WA: '): d['waz']=ln[4:]
            elif ln.startswith('S: '): d['see']=[x.strip() for x in ln[3:].split('|')]
            elif ln.startswith('+ ') or ln.startswith('- '):
                en,az=[x.strip() for x in ln[2:].split('||')]; d['choices'].append((ln[0]=='+',en,az))
        for k in ['qen','qaz','wen','waz']:
            if k not in d: errs.append(f'{qid} missing {k}')
        if sum(c[0] for c in d['choices'])!=1 or len(d['choices'])!=4: errs.append(f'{qid} choices {len(d["choices"])}')
        if qid in ids: errs.append('dup '+qid)
        ids.add(qid)
        h=int(hashlib.md5(qid.encode()).hexdigest(),16)
        ch=d['choices'][:]; order=sorted(range(4),key=lambda i:hashlib.md5((qid+str(i)).encode()).hexdigest())
        ch=[ch[i] for i in order]; ans=[i for i,c in enumerate(ch) if c[0]][0]
        see=d.get('see') or SEE[mod]
        out.append({'id':'clin-'+qid,'topic':'clinical','sub':mod,'tier':tier,'difficulty':diff,'q':{'en':d['qen'],'az':d['qaz']},
          'choices':[{'en':c[1],'az':c[2]} for c in ch],'answer':ans,'why':{'en':d['wen'],'az':d['waz']},
          'see':{'href':see[0],'en':see[1],'az':see[2]}})
if errs: print('\n'.join(errs)); sys.exit(1)
import collections
print(len(out), collections.Counter(q['sub'] for q in out), collections.Counter(q['answer'] for q in out))
hdr='''/**
 * Clinical neuroanatomy MCQs for medical-school level practice: lesion localisation,
 * spinal cord, stroke and blood supply, cranial nerves and head CT/MRI.
 * Generated from _qsrc/clin-*.txt by _qsrc/build.py (edit the .txt, then rebuild).
 * Folded into practice-data.js by _port_practice_bank.mjs.
 */
'''
open('brain-bee-clinical-questions.js','w').write(hdr+'var BB_CLIN_QUESTIONS = '+json.dumps(out,ensure_ascii=False,indent=1)+';\n')
