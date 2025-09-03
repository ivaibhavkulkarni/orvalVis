import jsPDF from 'jspdf';


interface Scan {
patientName: string;
patientId: string;
scanType: string;
region: string;
imageUrl: string;
uploadDate: string;
}


export function downloadScanPdf(scan: Scan) {
const doc = new jsPDF();
doc.text(`Patient: ${scan.patientName}`, 10, 20);
doc.text(`Patient ID: ${scan.patientId}`, 10, 30);
doc.text(`Scan Type: ${scan.scanType}`, 10, 40);
doc.text(`Region: ${scan.region}`, 10, 50);
doc.text(`Upload Date: ${new Date(scan.uploadDate).toLocaleString()}`, 10, 60);


const img = new Image();
img.crossOrigin = 'anonymous';
img.src = scan.imageUrl;
img.onload = () => {
const w = 150; const h = (img.height / img.width) * w;
doc.addImage(img, 'JPEG', 10, 70, w, h);
doc.save(`${scan.patientName}_${scan.patientId}.pdf`);
};
}