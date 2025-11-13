import http from "node:http";
import path from "node:path";
import { serveStaticContent } from "./utils/serveStaticContent.js";
import { buyGold } from "./handler/routeHandlers.js"


const __dirname = import.meta.dirname
console.log(__dirname)

const server = http.createServer(async (req, res) => {
    

    if(!req.url.startsWith("/buyGold")){
        await serveStaticContent(req, res, __dirname)
    } else if(req.url === "/buyGold" && req.method === "POST"){
        buyGold(req, res)
    }
});

server.listen(8000, () => {
    console.log(`Server running at port 8000`);
})