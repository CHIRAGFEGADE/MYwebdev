const http = require('http')
const fs = require('fs')
const path = require('path')

const port = 5000


//create server here 
const server = http.createServer((req, res) => {
    const filepath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url) //createpath

    const extName = String(path.extname(filepath)).toLowerCase();


    //optional things here we decide which extension work on my server 
    const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.png': 'image/png',
    }

    const contentType = mimeTypes[extName] || "application/octet-stream";

    fs.readFile(filepath, (err, content) => {
        if (err) {
            if (err.code === "ENOENT") {
                res.writeHead(404, { "content-type": 'text/html' });
                res.end("404: file not found brooo..");
            }
        } else {
            res.writeHead(200, { "content-Type": contentType });
            res.end(content, "utf-8")
        }
    });

});

/* Key Difference in Your Code
Static vs. Dynamic: "content-type": 'text/html' is always 'text/html' for specific responses (like errors), while "content-Type": contentType dynamically changes based on the file being served.
Usage Context:
"content-type": 'text/html' is used when sending custom HTML error messages.
"content-Type": contentType is used when serving static files to correctly identify their type.*/


server.listen(port, () => {
    console.log(`server is listening on port ${port}`);

})