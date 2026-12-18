let http=require('http');

let server=http.createServer((req,res)=>{
    if (req.url=="/") {

    res.end("Hello welcome to backend development with nodejs")}
    if (req.url=="/about") {

    res.end("About Us")}
    if (req.url=="/contact") {

    res.end("Contact Us")}

});
server.listen(8000);  //http://localhost:8000

