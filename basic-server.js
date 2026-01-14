const http = require("http");
const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/html");

    if(req.url === "/") {
        res.write("<h1>This is our home page!</h1>");
    }
    else if(req.url === "/about") {
        res.write("<h1>About Us</h1><p>Practising Node.js!</p>");
    }
    else if(req.url === "/help") {
        res.write("<h1>Help Pane!</h1>");
    }
    else{
        res.statusCode = 404;
        res.write("<h1> 404 - Page Not Found!</h1>");
    }
    res.end();
});


server.listen("6000", () => {
    console.log("The server is ruining at http://localhost:6000.");
});