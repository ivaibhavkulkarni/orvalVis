import { useState } from 'react';
import api from '../api/axios';


export default function TechnicianUpload() {
  const [patientName, setPatientName] = useState('');
  const [patientId, setPatientId] = useState('');
  const [scanType, setScanType] = useState('RGB');
  const [region, setRegion] = useState('Frontal');
  const [file, setFile] = useState<File | null>(null);
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return setMsg('Please select a file');
    const fd = new FormData();
    fd.append('patientName', patientName);
    fd.append('patientId', patientId);
    fd.append('scanType', scanType);
    fd.append('region', region);
    fd.append('image', file);
    try {
      await api.post('/upload', fd);
      setMsg('Upload successful!');
    } catch (err: any) {
      setMsg(err.response?.data?.error || 'Upload failed');
    }
  };

  return (
    <div>
      <h2>Upload Scan</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Patient Name"
          value={patientName}
          onChange={e => setPatientName(e.target.value)}
        />
        <input
          placeholder="Patient ID"
          value={patientId}
          onChange={e => setPatientId(e.target.value)}
        />
        <select value={scanType} onChange={e => setScanType(e.target.value)}>
          <option value="RGB">RGB</option>
        </select>
        <select value={region} onChange={e => setRegion(e.target.value)}>
          <option value="Frontal">Frontal</option>
          <option value="Upper Arch">Upper Arch</option>
          <option value="Lower Arch">Lower Arch</option>
        </select>
        <input
          type="file"
          accept="image/*"
          onChange={e => setFile(e.target.files?.[0] || null)}
        />
        <button type="submit">Upload</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}

