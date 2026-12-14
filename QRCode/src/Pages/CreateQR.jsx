
import { useState } from "react";

import QRCode from "qrcode";

import {
  QrCode,
  Link,
  Plus,
  Download,
  Trash2
} from "lucide-react";

import "./CreateQR.css";

function CreateQR() {
    
  const [link, setLink] = useState("");
  const [qr, setQr] = useState("");
  const [error, setError] = useState("");

  // Generate QR Code

  const generateQR = async () => {

    if (!link.trim()) {
      setError("Please enter your website link!");
      setQr("");
      return;
    }

    try {

      const image = await QRCode.toDataURL(link.trim(), {
        width: 300,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF"
        }
      });

      setQr(image);
      setError("");

    } catch (err) {

      setError("Unable to generate QR code.");

    }

  };


  // Clear Input

  const clearInput = () => {

    setLink("");
    setQr("");
    setError("");

  };


  // Download QR

  const downloadQR = () => {

    if (!qr) return;

    const downloadLink = document.createElement("a");

    downloadLink.href = qr;
    downloadLink.download = "My-QRCode.png";

    downloadLink.click();

  };


  return (

    <div className="create-qr-page">

      {/* Page Heading */}

      <div className="create-heading">

        <div>
          <h1>Create QR Code</h1>

          <p>
            Enter your link and generate your QR code instantly.
          </p>
        </div>

        <div className="heading-icon">
          <QrCode size={30} />
        </div>

      </div>


      {/* Main QR Container */}

      <div className="create-qr-container">


        {/* Input Section */}

        <div className="qr-input-card">

          <div className="card-heading">

            <div className="input-icon">
              <Link size={22} />
            </div>

            <div>
              <h2>Enter Your Link</h2>
              <p>Paste your website URL below.</p>
            </div>

          </div>


          <label>Website URL</label>

          <div className="link-input-box">

            <input
              type="text"
              placeholder="https://example.com"
              value={link}
              onChange={(e) => {
                setLink(e.target.value);
                setError("");
              }}
            />

            {link && (
              <button
                className="clear-input-btn"
                onClick={clearInput}
                title="Clear"
              >
                <Trash2 size={18} />
              </button>
            )}

          </div>


          {error && (
            <p className="qr-error">{error}</p>
          )}


          <button
            className="generate-qr-btn"
            onClick={generateQR}
          >
            <Plus size={19} />
            Generate QR Code
          </button>


          <div className="input-tip">
            <QrCode size={18} />

            <p>
              Enter any website URL to create your QR code.
            </p>
          </div>

        </div>


        {/* Preview Section */}

        <div className="qr-result-card">

          <h2>QR Preview</h2>

          <p>Your generated QR code will appear here.</p>


          <div className="qr-output">

            {qr ? (

              <img
                src={qr}
                alt="Generated QR Code"
                className="generated-qr"
              />

            ) : (

              <div className="empty-qr">

                <QrCode size={75} />

                <span>QR Code Preview</span>

                <small>Your QR code will appear here</small>

              </div>

            )}

          </div>


          {qr && (

            <button
              className="download-qr-btn"
              onClick={downloadQR}
            >
              <Download size={19} />
              Download QR Code
            </button>

          )}

        </div>

      </div>

    </div>

  );

}

export default CreateQR;
