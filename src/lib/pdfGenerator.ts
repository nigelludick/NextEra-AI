import jsPDF from 'jspdf';

export function generateResumePDF(resumeData: any): jsPDF {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 20;
  let yPosition = 30;

  // Helper function to add text with word wrapping
  const addText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 12) => {
    pdf.setFontSize(fontSize);
    const lines = pdf.splitTextToSize(text, maxWidth);
    pdf.text(lines, x, y);
    return y + (lines.length * fontSize * 0.4);
  };

  // Header - Name and Contact Info
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.text(resumeData.personalInfo.name || 'Your Name', margin, yPosition);
  
  yPosition += 10;
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  
  const contactInfo = [
    resumeData.personalInfo.email,
    resumeData.personalInfo.phone,
    resumeData.personalInfo.location
  ].filter(Boolean).join(' | ');
  
  pdf.text(contactInfo, margin, yPosition);
  yPosition += 15;

  // Professional Summary
  if (resumeData.personalInfo.summary) {
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Professional Summary', margin, yPosition);
    yPosition += 8;
    
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'normal');
    yPosition = addText(resumeData.personalInfo.summary, margin, yPosition, pageWidth - 2 * margin, 11);
    yPosition += 10;
  }

  // Experience Section
  if (resumeData.experience && resumeData.experience[0]?.company) {
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Experience', margin, yPosition);
    yPosition += 8;

    resumeData.experience.forEach((exp: any) => {
      if (exp.company) {
        // Job title and company
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text(exp.position || 'Position', margin, yPosition);
        
        pdf.setFont('helvetica', 'normal');
        pdf.text(exp.company, margin + 80, yPosition);
        
        // Duration (right aligned)
        pdf.text(exp.duration || '', pageWidth - margin - 50, yPosition);
        yPosition += 6;

        // Description
        if (exp.description) {
          pdf.setFontSize(10);
          yPosition = addText(exp.description, margin, yPosition, pageWidth - 2 * margin, 10);
        }
        yPosition += 8;
      }
    });
  }

  // Education Section
  if (resumeData.education && resumeData.education[0]?.institution) {
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Education', margin, yPosition);
    yPosition += 8;

    resumeData.education.forEach((edu: any) => {
      if (edu.institution) {
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text(edu.degree || 'Degree', margin, yPosition);
        
        pdf.setFont('helvetica', 'normal');
        pdf.text(edu.institution, margin + 80, yPosition);
        
        // Year (right aligned)
        pdf.text(edu.year || '', pageWidth - margin - 30, yPosition);
        yPosition += 8;
      }
    });
  }

  // Skills Section
  if (resumeData.skills) {
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Skills', margin, yPosition);
    yPosition += 8;

    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'normal');
    yPosition = addText(resumeData.skills, margin, yPosition, pageWidth - 2 * margin, 11);
  }

  return pdf;
}

export function generateCoverLetterPDF(letterContent: string, jobTitle: string, companyName: string): jsPDF {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 20;
  let yPosition = 30;

  // Header
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text(`Cover Letter - ${jobTitle}`, margin, yPosition);
  yPosition += 8;

  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`${companyName}`, margin, yPosition);
  yPosition += 15;

  // Date
  const today = new Date().toLocaleDateString();
  pdf.text(today, margin, yPosition);
  yPosition += 20;

  // Letter content
  pdf.setFontSize(11);
  const lines = pdf.splitTextToSize(letterContent, pageWidth - 2 * margin);
  
  lines.forEach((line: string) => {
    if (yPosition > 270) { // Check if we need a new page
      pdf.addPage();
      yPosition = 30;
    }
    pdf.text(line, margin, yPosition);
    yPosition += 5;
  });

  return pdf;
}

// Client-side PDF download functions
export const downloadResumePDF = (resumeData: any, filename: string = 'resume.pdf') => {
  const pdf = generateResumePDF(resumeData);
  pdf.save(filename);
};

export const downloadCoverLetterPDF = (letterContent: string, jobTitle: string, companyName: string, filename?: string) => {
  const pdf = generateCoverLetterPDF(letterContent, jobTitle, companyName);
  const defaultFilename = `cover-letter-${jobTitle.replace(/\s+/g, '-').toLowerCase()}.pdf`;
  pdf.save(filename || defaultFilename);
};