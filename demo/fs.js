import { log } from 'console'
import fs from 'fs'

//创建目录
const createDir = async (path) => {
    try {
        await fs.promises.mkdir(path,{ recursive: true })   // recursive: true 递归创建目录
        console.log('创建成功')
    } catch (err) {
        // console.log(err)
        console.error(`创建失败 ${err}`)
    }
}

let dir = 'log/'
// createDir(dir)


//写入文件
const writeFile = async (path, data) => {
    try {
        await fs.promises.writeFile(path, data)
        console.log('写入成功')
    } catch (err) {
        console.error(`写入失败 ${err}`)
    }
}
let name = 'bruce.txt'
let path = dir + name
// writeFile(path,'hello world')

//stream写入文件
const writeFileStream = (path, content) => {
    let writeStream = fs.createWriteStream(path)
    writeStream.on('error',err=>{
        console.log(`写入失败 ${err}`);
        writeStream.close()
    })

    writeStream.on('finish',()=>{
        console.log('写入完成');
    })

    writeStream.write(content,'utf-8')

    writeStream.end()
}

let newPath = 'file.txt'
// writeFileStream(newPath, 'hello world, this is a test file')


//追加文件内容
const appendFile = async (path, data) => {
    try {
        await fs.promises.appendFile(path, data)
        console.log('追加成功')
    }catch (err) {
        console.error(`追加失败 ${err}`)
    }
}
// appendFile(path, '\nthis is bruce')

//stream追加文件
const appendFileStream = (path, content) => {
    let writeStream = fs.createWriteStream(path,{flags:'a'})
    writeStream.on('error',err=>{
        console.log(`写入失败 ${err}`);
        writeStream.close()
    })

    writeStream.on('finish',()=>{
        console.log('写入完成');
    })

    writeStream.write(content,'utf-8')

    writeStream.end()
}

// appendFileStream(newPath, '\nit is added by bruce')


//读取文件
const readFile = async (path) => {
    try {
        let data = await fs.promises.readFile(path, 'utf-8')
        console.log(data)
    } catch (err) {
        console.error(`读取失败 ${err}`)
    }
}
// readFile(path)

//stream读取文件
const readFileStream = path => {
    let readStream = fs.createReadStream(path)

    let content = ''

    readStream.on('data',chunk=>{
        console.log(chunk);
        
        content += chunk.toString('utf-8')
    })

    readStream.on('end',()=>{
        console.log(content);
        
        console.log('读取结束');
    })

    readStream.on('error',err=>{
        console.error(`读取失败 ${err}`);
    })
}

readFileStream(newPath)


//判断文件/目录存不存在
const fileAccess = async (path) => {
    try {
        await fs.promises.access(path)
        console.log(`${path} :文件/目录存在`)
    } catch (err) {
        console.error(`文件/目录不存在 ${err}`)
    }
}

// fileAccess(dir)
// fileAccess(path)


//获取文件/目录详细信息
const stat = async (path) => {
    try {
        let res = await fs.promises.stat(path)
        // console.log(res)
        if (res.isFile()) {
            console.log(`${path} :是文件`)
            return
        }
        if (res.isDirectory()) {
            console.log(`${path} :是目录`)
            return
        }
    } catch (err) {
        console.error(`获取失败 ${err}`)
    }
}

// stat('log/bruce.txt')
// stat('log')

