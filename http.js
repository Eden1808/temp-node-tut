const http = require('http')

const server = http.createServer((req,res)=>{
console.log(req.url)
  res.end('Welcome to our home page');
})

server.listen(5000)
 console.log('listening on http://localhost:5000');

