const fs = require('fs');
const PDFDocument = require('pdfkit');

export async function generateGoldInvestmentPDF(data, outputPath = './gold_investment_report.pdf') {
    return new Promise((resolve, reject) => {
        try {
            // Create a document
            const doc = new PDFDocument({ margin: 50 });
            
            // Pipe the PDF to a file
            const stream = fs.createWriteStream(outputPath);
            doc.pipe(stream);

            // Add a title
            doc.fontSize(25).text('Gold Investment Report', { align: 'center' });
            doc.moveDown();
            
            // Add current date
            doc.fontSize(12).text(`Generated on: ${new Date().toLocaleString()}`, { align: 'right' });
            doc.moveDown(2);

            // Add summary statistics
            const totalInvestment = data.reduce((sum, item) => sum + parseFloat(item.investmentAmount), 0);
            const totalGold = data.reduce((sum, item) => sum + parseFloat(item.goldAmount), 0);
            
            doc.fontSize(16).text('Summary', { underline: true });
            doc.fontSize(12).text(`Total Investments: $${totalInvestment.toFixed(2)}`);
            doc.text(`Total Gold Purchased: ${totalGold.toFixed(2)} oz`);
            doc.moveDown(2);

            // Add transactions table
            doc.fontSize(16).text('Transaction History', { underline: true });
            doc.moveDown(0.5);
            
            // Table header
            doc.font('Helvetica-Bold');
            let x = 50;
            doc.text('Date', x, doc.y);
            x += 100;
            doc.text('Amount', x, doc.y, { width: 100, align: 'right' });
            x += 100;
            doc.text('Price/Oz', x, doc.y, { width: 100, align: 'right' });
            x += 100;
            doc.text('Gold', x, doc.y, { width: 100, align: 'right' });
            doc.moveDown(0.5);
            doc.strokeColor('#aaaaaa').lineWidth(1).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
            doc.moveDown(0.5);
            
            // Table rows
            doc.font('Helvetica');
            data.forEach((transaction, index) => {
                if (index > 0 && index % 25 === 0) {
                    doc.addPage();
                    doc.font('Helvetica-Bold');
                    doc.text('Transaction History (continued)', { underline: true });
                    doc.moveDown(0.5);
                    doc.font('Helvetica');
                }
                
                x = 50;
                doc.text(new Date(transaction.date).toLocaleDateString(), x, doc.y);
                x += 100;
                doc.text(`$${parseFloat(transaction.investmentAmount).toFixed(2)}`, x, doc.y, { width: 100, align: 'right' });
                x += 100;
                doc.text(`$${parseFloat(transaction.price).toFixed(2)}`, x, doc.y, { width: 100, align: 'right' });
                x += 100;
                doc.text(`${parseFloat(transaction.goldAmount).toFixed(2)} oz`, x, doc.y, { width: 100, align: 'right' });
                doc.moveDown(1);
                
                // Add a subtle line between rows
                if (index < data.length - 1) {
                    doc.strokeColor('#eeeeee').lineWidth(0.5).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
                    doc.moveDown(0.5);
                }
            });

            // Add a footer
            doc.addPage();
            doc.fontSize(10).text('End of Report', { align: 'center' });
            
            // Finalize the PDF and end the stream
            doc.end();
            
            stream.on('finish', () => {
                console.log(`PDF generated successfully at ${outputPath}`);
                resolve(outputPath);
            });
            
            stream.on('error', (err) => {
                reject(err);
            });
            
        } catch (error) {
            reject(error);
        }
    });
}

module.exports = { generateGoldInvestmentPDF };
