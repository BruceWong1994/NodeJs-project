
let urlBuffer = Buffer.from('https://www.google.com', 'utf-8');
console.log(urlBuffer);
console.log(urlBuffer.toString('utf-8'));

// let imgBase64 = Buffer.from('img.png','base64')
// console.log(imgBase64);
let urlBase64 = urlBuffer.toString('base64');
console.log(urlBase64);
let imgBase64 = Buffer.from(urlBase64,'base64')
console.log(imgBase64);


