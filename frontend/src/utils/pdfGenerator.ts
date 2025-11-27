import jsPDF from 'jspdf';

export const generatePDF = (formType: string, formData: any, signature?: string) => {
  const doc = new jsPDF();

  let title = '';
  switch (formType) {
    case 'registro_asistencia':
      title = 'REGISTRO DE ASISTENCIA';
      break;
    case 'chequeo_medico':
      title = 'CHEQUEO MÉDICO';
      break;
    case 'inspeccion_escaleras':
      title = 'INSPECCIÓN DE ESCALERAS';
      break;
    case 'lista_verificacion_escaleras':
      title = 'LISTA DE VERIFICACIÓN - ESCALERAS';
      break;
  }

  doc.setFontSize(18);
  doc.text(title, 105, 20, { align: 'center' });

  doc.setFontSize(12);
  let yPosition = 40;
  const lineHeight = 10;

  Object.entries(formData).forEach(([key, value]) => {
    const label = key.replace(/_/g, ' ').toUpperCase();
    const valueStr = typeof value === 'boolean' ? (value ? 'Sí' : 'No') : String(value);

    if (yPosition > 270) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFont('helvetica', 'bold');
    doc.text(`${label}:`, 20, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(valueStr, 80, yPosition);
    yPosition += lineHeight;
  });

  if (signature) {
    yPosition += 10;
    if (yPosition > 230) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFont('helvetica', 'bold');
    doc.text('FIRMA:', 20, yPosition);
    yPosition += 10;

    try {
      doc.addImage(signature, 'PNG', 20, yPosition, 80, 30);
    } catch (error) {
      console.error('Error al agregar firma al PDF:', error);
    }
  }

  doc.text(`Fecha: ${new Date().toLocaleDateString('es-ES')}`, 20, 280);

  return doc;
};

export const downloadPDF = (formType: string, formData: any, signature?: string) => {
  const doc = generatePDF(formType, formData, signature);
  const fileName = `${formType}_${new Date().getTime()}.pdf`;
  doc.save(fileName);
};
