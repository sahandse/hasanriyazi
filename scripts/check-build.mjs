import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {entries,texts,validate} from './content.mjs';
const data=entries(),full=texts(),result=validate(data,full);
for(const lang of ['','az/','en/']){
 for(const path of ['', 'blog/',...data.map(p=>'blog/'+p.key+'/')]){
  const file='dist/'+lang+path+'index.html',doc=readFileSync(file,'utf8');
  for(const [,asset] of doc.matchAll(/(?:src|href)="((?:\.\.\/|\.\/)*assets\/[^"]+)"/g))assert(existsSync(resolve(dirname(file),asset)),file+': missing '+asset);
  assert(doc.includes('https://sahandse.github.io/hasanriyazi/'+lang+path),file+': wrong URL');
  if(path.includes('blog/')&&path!=='blog/'){const id=path.split('/')[1];assert.equal(doc.includes('noindex,follow'),!full[id],file+': invalid index status');}
 }
}
console.log('Verified '+(data.length*3+6)+' generated pages.',result);
