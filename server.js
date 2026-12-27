const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 6969;

const server = http.createServer((req, res) => {
  req.url = req.url.toLowerCase();
  let filePath = path.join(__dirname, req.url === "/" ? "home.html" : req.url);

  if (!((path.extname(req.url)).includes(".html"))) {
    filePath = path.join(__dirname, req.url === "/" ? "home.html" : (req.url + ".html"));
  }
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(500);
        res.end("500:Bad Gateway");
      }
    } else {
      res.writeHead(200);
      res.end(content,"utf-8");
    }
  })
});

server.listen(port, () => {
  console.log("listening on port 6969");
})