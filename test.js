const assert=require('node:assert/strict'),c=require('./converter.js');
for(const [a,b] of [['ಕನ್ನಡ','PÜ®Ü°vÜ'],['ಕರ್ನಾಟಕ','PÜ®ÝìoPÜ'],['ಭಾರತ','»ÝÃÜñÜ'],['ಮಂಗಳೂರು','ÊÜáíWÜÙÜãÃÜá'],['ಕವಿ','PÜË'],['ನೀರು','¯àÃÜá'],['ತಾಯಿ','ñÝÀá'],['ನಮ್ಮ','®ÜÊÜá¾'],['ಕನ್ನಡ\n123','PÜ®Ü°vÜ\n123'],['೧೨೩','123']]){assert.equal(c(a).output,b);assert.equal(c(a).complete,true);}
for(const t of ['Hello','ಕೄ','ಝರಿ','ಕ್\u200dಕ','ಕ್ಖ್','🙂'])assert.equal(c(t).complete,false,t);assert.equal(c('').output,'');console.log('17 checks passed');
