import React from 'react';
import AnalysisView from './AnalysisView';

export default function DetailsModal({ resume, onClose }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={onClose}>X</button>
        <h2>{resume.original_filename}</h2>
        <AnalysisView data={resume.extracted_json} />
      </div>
    </div>
  );
}

