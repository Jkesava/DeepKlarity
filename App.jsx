import React, { useState, useEffect } from 'react';

function App() {
  const [tab, setTab] = useState('live');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');

  const API_BASE = "http://localhost:4000"; // backend URL

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
    setResult(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please choose a PDF file first.");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("resume", file);

      // ✅ Correct backend route
      const res = await fetch(`${API_BASE}/api/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error(`Upload failed: ${res.statusText}`);
      const data = await res.json();
      setResult(data.analysis); // ✅ matches backend response
      setError('');
    } catch (err) {
      console.error(err);
      setError("Invalid URL or backend not reachable.");
    }
  };

  const loadHistory = async () => {
    try {
      // ❌ You don’t yet have a history route in backend.
      // ✅ Keep it for later (you can add /api/history in backend if needed)
      const res = await fetch(`${API_BASE}/api/history`);
      if (!res.ok) throw new Error("Failed to fetch history");
      const data = await res.json();
      setHistory(data.resumes || []);
      setError('');
    } catch (err) {
      console.error(err);
      setError("Invalid URL or backend not reachable.");
    }
  };

  useEffect(() => {
    if (tab === "history") {
      loadHistory();
    }
  }, [tab]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Resume Analyzer</h1>

      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setTab("live")}>Live Analysis</button>
        <button onClick={() => setTab("history")}>History</button>
      </div>

      {tab === "live" && (
        <div>
          <input type="file" accept="application/pdf" onChange={handleFileChange} />
          <button onClick={handleUpload}>Analyze</button>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {result && (
            <div style={{ marginTop: 20 }}>
              <h3>Analysis Result</h3>
              <pre>{result}</pre>
            </div>
          )}
        </div>
      )}

      {tab === "history" && (
        <div>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <h3>Previously Analyzed Resumes</h3>
          <table border="1" cellPadding="6">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>File</th>
              </tr>
            </thead>
            <tbody>
              {history.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.name}</td>
                  <td>{r.email}</td>
                  <td>{r.original_filename}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
