/** Import a locally supplied, authorized UTF-8 JSON file; never fetches external text. */
import {readFileSync} from 'node:fs';
import {entries,texts,validate,saveTexts} from './content.mjs';
const arg=process.argv[2];if(!arg)throw Error('Usage: npm run import:texts -- <authorized-texts.json> [--apply]');
const input=JSON.parse(readFileSync(arg,'utf8'));const source=Array.isArray(input)?input:Object.entries(input).map(([id,text])=>({id,text}));
const full=texts(),seen=new Set();for(const r of source){if(!r||typeof r.id!=='string'||typeof r.text!=='string'||!r.text.trim()||seen.has(r.id))throw Error('Invalid or duplicate import entry: '+r?.id);seen.add(r.id);full[r.id]=r.text.replace(/\r\n?/g,'\n').trim();}
const result=validate(entries(),full);console.log(JSON.stringify({imported:seen.size,...result,applied:process.argv.includes('--apply')},null,2));if(process.argv.includes('--apply'))saveTexts(full);
