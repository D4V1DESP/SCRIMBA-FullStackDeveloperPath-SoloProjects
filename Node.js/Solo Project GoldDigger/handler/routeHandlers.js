import fs from "node:fs/promises"
import fsSync from "node:fs"
import path from "node:path"
import { parseJSONBody } from "../utils/parseJSONBody.js"
import PDFDocument from "pdfkit"


export async function buyGold(req, res){

    const parsedBody = await parseJSONBody(req)
    const { investmentAmount, price, goldAmount } = parsedBody
    parsedBody.date = new Date().toLocaleString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: '2-digit', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).replace(/,/g, '')
    parsedBody.comment = `${parsedBody.date}, amount paid: ${investmentAmount}, price per Oz: ${price}, gold sold: ${goldAmount}`

    try {
        let data = [];
        
        try {
            const fileContent = await fs.readFile("./data.json", "utf-8");
            // Only parse if file is not empty
            if (fileContent.trim()) {
                const parsed = JSON.parse(fileContent);
                // Ensure parsed data is an array
                data = Array.isArray(parsed) ? parsed : [];
            }
        } catch (error) {
            // If file doesn't exist or is invalid, start with an empty array
            if (error.code !== 'ENOENT') {
                console.error('Error reading data file:', error);
            }
            data = [];
        }
        
        // Add new data
        data.push(parsedBody);
        
        // Write back with nice formatting
        await fs.writeFile("./data.json", JSON.stringify(data, null, 2));
        
        // Generate PDF
        const pdfPath = path.join(process.cwd(), 'gold-investments.pdf');
        try {
            await generatePDF(data, pdfPath);
            console.log(`PDF successfully generated at: ${pdfPath}`);
            
            // Verify the file was created
            try {
                const stats = await fs.stat(pdfPath);
                console.log(`PDF file size: ${stats.size} bytes`);
            } catch (statError) {
                console.error('Error verifying PDF file:', statError);
            }
        } catch (pdfError) {
            console.error('Error generating PDF:', pdfError);
        }
    } catch (error) {
        console.error('Error writing to file:', error);
    }
}