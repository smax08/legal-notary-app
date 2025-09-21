import React, { useState } from "react";
import axios from "axios";
import "./App.css"; // custom CSS for effects

function App() {
  const [file, setFile] = useState(null);
  const [extractedText, setExtractedText] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://127.0.0.1:8000/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setExtractedText(res.data.extracted_text);
      setQrCodeUrl("http://127.0.0.1:8000" + res.data.qr_code_url);
    } catch (err) {
      console.error(err);
      alert("Error uploading file. Please try again.");
    }
  };

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">⚖️ Legal Notary Proto</h1>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Upload</a>
          <a href="#">Contact Advocate</a>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero">
        <h2>Digital Legal Document Verification & Registration</h2>
        <p>Making registrations seamless, secure, and digital for India 🇮🇳</p>
        <button
          onClick={() => document.getElementById("fileInput").click()}
          className="upload-btn"
        >
          Upload Document
        </button>
        <input
          id="fileInput"
          type="file"
          className="hidden-input"
          onChange={handleFileChange}
        />
      </header>

      {/* Upload + Results */}
      <main className="content">
        {file && (
          <div className="card">
            <h3>📂 Selected Document:</h3>
            <p>{file.name}</p>
            <button onClick={handleUpload} className="process-btn">
              Process Document
            </button>
          </div>
        )}

        {extractedText && (
          <div className="card">
            <h3>📝 Extracted Text:</h3>
            <div className="scroll-box">{extractedText}</div>
          </div>
        )}

        {qrCodeUrl && (
          <div className="card center">
            <h3>🔍 Verification QR Code:</h3>
            <img src={qrCodeUrl} alt="QR Code" className="qr" />
          </div>
        )}
      </main>

      {/* Future Features */}
      <section className="features">
        <h3>🚀 Future Features</h3>
        <div className="feature-buttons">
          <button disabled>AI Fraud Detection</button>
          <button disabled>Blockchain Notarization</button>
          <button disabled>Contact Advocate</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Made with ❤️ by Team Legal Notary</p>
        <p>Sushant Bhosale | Prathama Ghosh | Omkar Shinde</p>
      </footer>
    </div>
  );
}

export default App;

