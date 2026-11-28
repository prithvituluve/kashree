/* Experimental SHREE-KAN-0851 conversion engine. All rendering stays local. */
(function(root){
'use strict';
const data = typeof module !== 'undefined' ? require('./mapping.js') : SHREE_DATA;
const H='್', signs=new Set('ಾಿೀುೂೃೄೆೇೈೊೋೌೢೣ'), marks=new Set('ಂಃಁ'), bases=new Set('ಕಖಗಘಙಚಛಜಝಞಟಠಡಢಣತಥದಧನಪಫಬಭಮಯರಲವಶಷಸಹಳ');
function convert(input){
 const text=String(input).normalize('NFC'), chars=Array.from(text), segments=[], issues=[]; let i=0;
 const push=(source,code)=>{if(code==null){issues.push(source); segments.push({source,code:'⟦'+source+'⟧',ok:false});}else segments.push({source,code,ok:true});};
 while(i<chars.length){
  const start=i, c=chars[i];
  if(!bases.has(c)){i++;push(c,Object.hasOwn(data.simple,c)?data.simple[c]:null);continue;}
  const chain=[c];i++;let dead=false, unsupported=false;
  while(chars[i]===H){i++;if(chars[i]==='\u200c'){i++;dead=true;break;}if(chars[i]==='\u200d'){i++;unsupported=true;}if(bases.has(chars[i])){chain.push(chars[i++]);}else{dead=true;break;}}
  let vowel='';if(signs.has(chars[i]))vowel=chars[i++];let trailing='';while(marks.has(chars[i]))trailing+=chars[i++];
  const source=chars.slice(start,i).join('');
  let repha=false;if(chain[0]==='ರ'&&chain.length>1){chain.shift();repha=true;}
  let base=chain.shift();if(chain.length&&((base==='ಕ'&&chain[0]==='ಷ')||(base==='ಜ'&&chain[0]==='ಞ'))){base+=H+chain.shift();}
  let code=data.forms[base]?.[dead&&!chain.length?H:vowel];
  if(unsupported||dead&&(chain.length||vowel)||code==null){push(source,null);continue;}
  let sub='';for(let j=0;j<chain.length;j++){const pair=chain[j]+H+(chain[j+1]||'');if(data.compound[pair]){sub+=data.compound[pair];j++;}else if(data.subjoined[chain[j]])sub+=data.subjoined[chain[j]];else{unsupported=true;break;}}
  // Long-i/e/o markers follow the subjoined form; short vowel glyph is already attached.
  if(sub&&code.endsWith('à'))code=code.slice(0,-1)+sub+'à';else code+=sub;
  if(repha)code+=data.repha;
  for(const m of trailing){if(Object.hasOwn(data.simple,m))code+=data.simple[m];else unsupported=true;}
  push(source,unsupported?null:code);
 }
 return {output:segments.map(x=>x.code).join(''),segments,unsupported:[...new Set(issues)],complete:issues.length===0};
}
root.convertShree=convert;if(typeof module!=='undefined')module.exports=convert;
})(typeof globalThis!=='undefined'?globalThis:this);
