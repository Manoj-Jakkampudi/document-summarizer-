import { useState } from 'react';

export default function Home() {
  const [document, setDocument] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setLoading(true);

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setDocument(data.text || '');
    } catch (error) {
      alert('Error uploading file.');
    }
    setLoading(false);
  };

  const handleSummarize = async () => {
    if (!document.trim()) return;
    setLoading(true);
    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: document }),
      });
      const data = await response.json();
      setSummary(data.summary || 'Error summarizing document.');
    } catch (error) {
      setSummary('Error summarizing document.');
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '10px',
        padding: '30px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#333',
          marginBottom: '30px',
          fontSize: '2.5em'
        }}>Document Summarizer</h1>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '10px',
            fontWeight: 'bold',
            color: '#555'
          }}>Upload Document (PDF, DOCX, TXT):</label>
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={handleFileUpload}
            style={{
              width: '100%',
              padding: '10px',
              border: '2px dashed #ccc',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '10px',
            fontWeight: 'bold',
            color: '#555'
          }}>Or Paste Text:</label>
          <textarea
            value={document}
            onChange={(e) => setDocument(e.target.value)}
            placeholder="Paste your document here or upload a file..."
            rows={10}
            style={{
              width: '100%',
              padding: '15px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px',
              resize: 'vertical'
            }}
          />
        </div>

        <button
          onClick={handleSummarize}
          disabled={loading || !document.trim()}
          style={{
            width: '100%',
            padding: '15px',
            background: loading ? '#ccc' : '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '18px',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'background 0.3s'
          }}
        >
          {loading ? 'Processing...' : 'Summarize Document'}
        </button>

        {summary && (
          <div style={{
            marginTop: '30px',
            padding: '20px',
            background: '#f9f9f9',
            borderRadius: '5px',
            borderLeft: '5px solid #4CAF50'
          }}>
            <h2 style={{ color: '#333', marginBottom: '10px' }}>Summary:</h2>
            <p style={{ lineHeight: '1.6', color: '#555' }}>{summary}</p>
          </div>
        )}
      </div>
    </div>
  );
}
