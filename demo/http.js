import { log } from 'console'
import http from 'http'

let hostname = '127.0.0.1'
let port = 8008

const server = http.createServer((req, res) => {
    console.log(req.method);
    console.log(req.url);
    
    res.write('this is bruce wang')
    res.end()
})

server.listen(port,hostname, () => {
    console.log(`server running at http://${hostname}:${port}/`);
    
})