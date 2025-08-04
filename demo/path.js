import url from 'url'
import path from 'path'

let __filename = url.fileURLToPath(import.meta.url)
console.log(__filename);    // 文件路径

let __dirname = path.dirname(__filename)
console.log(__dirname);     //文件夹路径

console.log(path.basename(__filename));   // 文件名
console.log(path.extname(__filename));   // 文件扩展名
console.log(path.join(__dirname, 'wx.gif'));   // 文件路径拼接
console.log(path.parse(__filename))



// console.log(path.resolve(__dirname, './hello.js'))