import jsPDF from 'jspdf';
import { CalculationResult } from './calculations';

interface ReportData {
    farmName?: string;
    location?: string;
    result: CalculationResult;
    generatedDate: string;
}

// Helper to sanitize text for jsPDF (remove Unicode characters)
function sanitizeText(text: string): string {
    return text
        .replace(/₂/g, '2')
        .replace(/₃/g, '3')
        .replace(/©/g, '(c)')
        .replace(/™/g, '(TM)')
        .replace(/®/g, '(R)')
        .replace(/–/g, '-')
        .replace(/—/g, '-')
        .replace(/'/g, "'")
        .replace(/'/g, "'")
        .replace(/"/g, '"')
        .replace(/"/g, '"');
}

export async function generatePDFReport(data: ReportData): Promise<void> {
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();

    // Colors
    const emeraldDark = '#064E3B';
    const emerald = '#059669';
    const gray = '#4B5563';

    // Header
    pdf.setFillColor(6, 78, 59);
    pdf.rect(0, 0, pageWidth, 45, 'F');

    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(24);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Jejakarbon', 20, 25);

    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text('Carbon Footprint Assessment Report', 20, 35);

    // Report Info
    pdf.setTextColor(emeraldDark);
    pdf.setFontSize(12);
    let y = 60;

    pdf.setFont('helvetica', 'bold');
    pdf.text('Report Details', 20, y);
    y += 10;

    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(gray);
    pdf.setFontSize(10);

    pdf.text(`Generated: ${data.generatedDate}`, 20, y);
    y += 7;
    pdf.text(`Reference: JK-${Date.now().toString(36).toUpperCase()}`, 20, y);
    y += 15;

    // Emissions Summary
    pdf.setTextColor(emeraldDark);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Carbon Emissions Summary', 20, y);
    y += 12;

    // Main emissions box
    pdf.setFillColor(236, 253, 245);
    pdf.roundedRect(20, y, pageWidth - 40, 40, 5, 5, 'F');

    pdf.setTextColor(emerald);
    pdf.setFontSize(28);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${data.result.totalEmissions.toFixed(1)}`, 30, y + 25);

    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.text('tonnes CO2e/year', 75, y + 25);

    // Comparison
    const comparisonText = data.result.comparisonPercent > 0
        ? `${data.result.comparisonPercent}% below industry average`
        : `${Math.abs(data.result.comparisonPercent)}% above industry average`;
    pdf.setTextColor(gray);
    pdf.setFontSize(10);
    pdf.text(comparisonText, 30, y + 35);
    pdf.text(`Industry Average: ${data.result.industryAverage} tonnes`, pageWidth - 90, y + 25);

    y += 55;

    // Emissions Breakdown
    pdf.setTextColor(emeraldDark);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Emissions Breakdown', 20, y);
    y += 12;

    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(gray);

    data.result.breakdown.forEach((item) => {
        // Draw bar
        const barWidth = (item.value / data.result.totalEmissions) * 100;
        pdf.setFillColor(16, 185, 129);
        pdf.roundedRect(20, y, barWidth, 8, 2, 2, 'F');

        // Label
        pdf.text(sanitizeText(`${item.source}: ${item.value.toFixed(2)} tonnes (${((item.value / data.result.totalEmissions) * 100).toFixed(0)}%)`), 130, y + 6);
        y += 15;
    });

    y += 10;

    // Carbon Credit Potential
    pdf.setTextColor(emeraldDark);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Carbon Credit Potential', 20, y);
    y += 12;

    pdf.setFillColor(6, 78, 59);
    pdf.roundedRect(20, y, pageWidth - 40, 35, 5, 5, 'F');

    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${data.result.carbonCredits} Credits/Year`, 30, y + 15);
    pdf.text(`Potential Value: RM ${data.result.creditValue.toLocaleString()}/Year`, 30, y + 27);

    y += 50;

    // Recommendations
    if (y > 200) {
        pdf.addPage();
        y = 30;
    }

    pdf.setTextColor(emeraldDark);
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Top Recommendations', 20, y);
    y += 12;

    const recommendations = [
        { title: 'Switch to Organic Fertilizers', savings: '3.2 tonnes/year', difficulty: 'Medium' },
        { title: 'Optimize Harvest Routes', savings: '1.8 tonnes/year', difficulty: 'Easy' },
        { title: 'Install Solar Panels', savings: '2.4 tonnes/year', difficulty: 'Hard' },
    ];

    pdf.setFontSize(10);
    recommendations.forEach((rec, index) => {
        pdf.setTextColor(emerald);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${index + 1}. ${rec.title}`, 25, y);

        pdf.setTextColor(gray);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`Potential Savings: ${rec.savings} | Difficulty: ${rec.difficulty}`, 30, y + 7);
        y += 18;
    });

    // Footer
    const pageHeight = pdf.internal.pageSize.getHeight();
    pdf.setFillColor(248, 250, 252);
    pdf.rect(0, pageHeight - 25, pageWidth, 25, 'F');

    pdf.setTextColor(gray);
    pdf.setFontSize(8);
    pdf.setFont('helvetica', 'normal');
    pdf.text('(c) 2026 Jejakarbon - Empowering Malaysian farmers for a sustainable future', 20, pageHeight - 12);
    pdf.text('www.jejakarbon.my', pageWidth - 45, pageHeight - 12);

    // Generate proper filename
    const dateStr = new Date().toISOString().split('T')[0];
    const farmNameSafe = data.farmName
        ? data.farmName.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20)
        : 'Farm';
    const filename = `Jejakarbon_Report_${farmNameSafe}_${dateStr}.pdf`;

    // Save PDF with explicit filename
    const pdfBlob = pdf.output('blob');
    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 100);
}

