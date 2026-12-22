const http=require('http');
http.createServer((req,res) => { res.end("docker pipeline"); }).listen(3000);
