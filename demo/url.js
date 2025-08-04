import url from 'url'
let normalUrl1 = new URL('https://www.baidu.com:8080/info?name=bruce&age=31#hash')
let normalUrl2 = 'https://www.baidu.com:8080/info?name=bruce&age=31#hash'

// let urlObj = url.parse(normalUrl2)
// console.log(urlObj);

console.log(normalUrl1.hostname);
console.log(normalUrl1.port);
console.log(normalUrl1.host);
console.log(normalUrl1.search);
console.log(normalUrl1.searchParams);
console.log(normalUrl1.searchParams.get('age'));
console.log(normalUrl1.hash);
console.log(normalUrl1.pathname);
