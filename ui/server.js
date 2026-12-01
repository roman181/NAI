import http from "node:http";
const host = process.env.UI_HOST || "127.0.0.1";
const port = Number(process.env.UI_PORT || 3000);
http.createServer((_req, res) => {
  res.writeHead(503, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "UI implementation pending; see docs/IMPLEMENTATION_STATUS.md" }));
}).listen(port, host, () => console.log(`NClaw placeholder listening on http://${host}:${port}`));
