import React, { useEffect, useState } from 'react';
import { listResumes, getResume } from '../api';
import DetailsModal from './DetailsModal';

export default function HistoryTable() {
  const [resumes, setResumes] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    listResumes().then(r => setResumes(r.resumes || []));
  }, []);

  return (
    <div>
      <h2>History</h2>
      <table>
        <thead>
          <tr>
            <th>File</th><th>Name</th><th>Email</th><th>Date</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {resumes.map(r => (
            <tr key={r.id}>
              <td>{r.original_filename}</td>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{new Date(r.uploaded_at).toLocaleString()}</td>
              <td><button onClick={async()=> {
                const full = await getResume(r.id);
                setSelected(full.resume);
              }}>Details</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {selected && <DetailsModal resume={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
}

