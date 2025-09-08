import React, { useState } from 'react';
import { uploadResume } from '../api';

export default function UploadForm({ onResult }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!file) return setError('Choose a PDF');
    setLoading(true);
    setError(null);
    try {
      const res = await uploadResume(file);
      if (res.error) setError(res.error);
      else onResult(res.resume);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} />
      <button type="submit" disabled={loading}>Analyze</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

