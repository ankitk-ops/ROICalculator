import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const downloadPdf = async () => {
    const reportElement = document.getElementById('pdf-content');
    if (!reportElement) {
        console.error("Could not find element with id 'pdf-content'");
        return;
    }

    const originalTheme = document.documentElement.className;
    // Force light theme for consistent, print-friendly capture
    document.documentElement.className = 'light';
    
    // Allow time for theme to apply before capturing
    await new Promise(resolve => setTimeout(resolve, 50));

    try {
        const canvas = await html2canvas(reportElement, {
            scale: 2, // Higher scale for better resolution
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff', // Explicitly set background to white
            windowWidth: 1200 // Use a fixed wide width to capture the layout correctly
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.95); // Use JPEG for smaller file size
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        
        const imgWidth = pdfWidth;
        const imgHeight = imgWidth / ratio;

        let heightLeft = imgHeight;
        let position = 0;
        
        // Add the first page
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;

        // Add more pages if content overflows
        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
            heightLeft -= pdfHeight;
        }

        // Add disclaimer to the last page
        pdf.setFontSize(8);
        pdf.setTextColor(150, 150, 150);
        const disclaimerText = pdf.splitTextToSize(
            "Disclaimer: The financial projections and ROI calculations presented in this report are estimates provided for informational purposes only and do not constitute a guarantee of future results. The figures are based on the data you provided and standardized industry assumptions. Actual outcomes are subject to variation based on your unique business conditions, resource allocation, execution strategy, market dynamics, competitive landscape, and other external factors beyond our control. We recommend consulting with your financial advisor to conduct a more detailed analysis tailored to your specific circumstances.",
            pdfWidth - 20
        );
        pdf.text(disclaimerText, 10, pdfHeight - 15);


        pdf.save('Abstrabit-ROI-Analysis.pdf');

    } catch (error) {
        console.error("Error generating PDF:", error);
    } finally {
        // Restore original theme
        document.documentElement.className = originalTheme;
    }
};
