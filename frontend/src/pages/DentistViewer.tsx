import { useEffect, useState } from 'react';
import api from '../api/axios';
import { downloadScanPdf } from '../utils/pdf';


interface Scan {
id: number;
patientName: string;
patientId: string;
scanType: string;
region: string;
imageUrl: string;
uploadDate: string;
}


export default function DentistViewer() {
const [scans, setScans] = useState<Scan[]>([]);


useEffect(() => {
api.get('/scans').then((res) => setScans(res.data));
}, []);


return (
<div>
<h2>Scans</h2>
{scans.map((scan) => (
<div key={scan.id} style={{ border: '1px solid #ccc', margin: '1rem', padding: '1rem' }}>
<p><b>{scan.patientName}</b> ({scan.patientId})</p>
<p>{scan.scanType} - {scan.region}</p>
<p>{new Date(scan.uploadDate).toLocaleString()}</p>
<img src={scan.imageUrl} alt="scan" width={150} />
<div>
<a href={scan.imageUrl} target="_blank">View Full Image</a>
<button onClick={() => downloadScanPdf(scan)}>Download PDF</button>
</div>
</div>
))}
</div>
);
}