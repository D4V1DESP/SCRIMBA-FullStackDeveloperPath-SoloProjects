import fs from "node:fs/promises"
import path from "node:path"
import { getContentType } from "./getContentType.js"
import { sendResponse } from "./sendResponse.js"


export async function serveStaticContent(req, res, baseDir){
 
    console.log(req.url)
    const publicDir = path.join(baseDir, "public")
    const filePath = path.join(publicDir, 
        req.url === '/' ? 'index.html' : req.url
    )

    const extension = path.extname(filePath)
    const contentType = getContentType(extension)

    try{
        const content = await fs.readFile(filePath)
        sendResponse(res, content, 200, contentType)
    }catch(error){
        console.error(error)
        sendResponse(res, "File not found", 404, "text/plain")
    }
}