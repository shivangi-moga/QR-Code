
import React, { useState, useRef, useEffect } from "react";
import { toPng } from "html-to-image";
import {
  Upload,
  Download,
  Check,
  Palette,
  QrCode
} from "lucide-react";

import "./Template.css";

const frames = [
  { id: 1, name: "Sunset Pink", className: "frame-one" },
  { id: 2, name: "Ocean Fresh", className: "frame-two" },
  { id: 3, name: "Purple Glow", className: "frame-three" },
  { id: 4, name: "Nature Green", className: "frame-four" },
  { id: 5, name: "Golden", className: "frame-five" },
  { id: 6, name: "Black Premium", className: "frame-six" },
  { id: 7, name: "Sky Blue", className: "frame-seven" },
  { id: 8, name: "Techstrut Border", className: "frame-eight" }
];

function Template() {
  const [qrImage, setQrImage] = useState(null);
  const [selectedFrame, setSelectedFrame] = useState(1);
  const [fileName, setFileName] = useState("");

  const frameRef = useRef(null);
  const imageUrlRef = useRef(null);

  useEffect(() => {
    return () => {
      if (imageUrlRef.current) {
        URL.revokeObjectURL(imageUrlRef.current);
      }
    };
  }, []);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid QR image");
      return;
    }

    if (imageUrlRef.current) {
      URL.revokeObjectURL(imageUrlRef.current);
    }

    const url = URL.createObjectURL(file);

    imageUrlRef.current = url;
    setQrImage(url);
    setFileName(file.name);
  };

  const handleDownload = async () => {
    if (!qrImage || !frameRef.current) {
      alert("Please upload QR Code first");
      return;
    }

    try {
      const dataUrl = await toPng(frameRef.current, {
        pixelRatio: 3,
        backgroundColor: "#ffffff"
      });

      const link = document.createElement("a");
      link.download = `QR-${frames[selectedFrame - 1].name}.png`;
      link.href = dataUrl;
      link.click();

    } catch (error) {
      console.error("Download error:", error);
      alert("QR Download failed!");
    }
  };

  const activeFrame = frames[selectedFrame - 1];

  return (
    <div className="template-page">

      {/* Header */}
      <div className="template-header">
        <div>
          <h2>QR Templates</h2>
          <p>Choose your favorite QR Code frame</p>
        </div>

        <div className="template-icon">
          <Palette size={25} />
        </div>
      </div>

      {/* Upload Section */}
      <div className="template-upload">

        <div className="upload-icon">
          <Upload size={27} />
        </div>

        <div className="upload-details">
          <h3>Upload Your QR Code</h3>
          <p>Upload your downloaded QR image here</p>
          {fileName && <small>{fileName}</small>}
        </div>

        <label className="upload-btn">
          <Upload size={18} />
          Upload QR

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleUpload}
            hidden
          />
        </label>

      </div>

      {/* Frames */}
      <div className="frames-heading">
        <div>
          <h3>Choose Your Frame</h3>
          <p>8 beautiful colorful frames</p>
        </div>

        <span>8 Templates</span>
      </div>

      <div className="frames-grid">

        {frames.map((frame) => (

          <div
            key={frame.id}
            className={`frame-card ${
              selectedFrame === frame.id ? "active-frame" : ""
            }`}
            onClick={() => setSelectedFrame(frame.id)}
          >

            <div className="frame-card-title">
              <h4>{frame.name}</h4>

              {selectedFrame === frame.id && (
                <span className="frame-check">
                  <Check size={14} />
                </span>
              )}
            </div>

            <div className="mini-frame-area">

              <div className={`tech-qr-frame ${frame.className}`}>
                <div className="tech-qr-inner">

                  {qrImage ? (
                    <img
                      src={qrImage}
                      alt="QR Preview"
                    />
                  ) : (
                    <QrCode
                      size={65}
                      className="placeholder-qr"
                    />
                  )}

                  <h5>SCAN ME</h5>

                </div>
              </div>

            </div>

            <button
              className="select-frame-btn"
              type="button"
            >
              {selectedFrame === frame.id
                ? "Selected"
                : "Select Frame"}
            </button>

          </div>

        ))}

      </div>

      <div className="final-preview-section">

        <h3>Final QR Preview</h3>

        {qrImage ? (
          <>
           <div className="download-capture-area" ref={frameRef}>
            
              <div
              
                  className={`tech-qr-frame final-frame ${activeFrame.className}`}
              >

              <div className="tech-qr-inner">

               <img
                 src={qrImage}
                  alt="Final QR Code"
                />

      <h5>SCAN ME</h5>

    </div>
  </div>

</div>

            <div>
              <p className="selected-name">
                Selected: {activeFrame.name}
              </p>

              <button
                className="final-download-btn"
                onClick={handleDownload}
              >
                <Download size={19} />
                Download Framed QR
              </button>
            </div>
          </>
        ) : (
          <div className="empty-final-preview">
            <QrCode size={55} />
            <p>Upload QR Code to see final preview</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Template;
