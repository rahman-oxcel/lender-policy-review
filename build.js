const fs=require('fs');
let logo=fs.readFileSync('src/brokercore-logo.svg','utf8').trim();
let html=fs.readFileSync('src/template.html','utf8').replace('<!--LOGO-->',logo);
fs.writeFileSync('src/review.html',html);
console.log('review.html',html.length,'emdash:',(html.match(/—/g)||[]).length);
