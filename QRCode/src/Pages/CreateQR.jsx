
import { useState, useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";
import Qrcodestyling from "./Qrcodestyling.jsx";

import { Link } from "react-router-dom";
import { Palette } from "lucide-react";

import "../App.css";
import "./CreateQR.css";

function CreateQR() {

  const [link, setLink] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");

  const qrRef = useRef(null);
  const qrCode = useRef(null);

  // QR Settings

  const [settings, setSettings] = useState({
    theme: "default",
    pattern: "square",
    qrColor: "#000000",
    bgColor: "#ffffff",
    gradient: false,
    gradientColor: "#8b5cf6",
    cornerSquare: "extra-rounded",
    cornerDot: "dot",
    cornerColor: "#000000",
    logo: "",
    logoSize: 0.3,
    margin: 10,
    exportSize: 1024
  });

  // INITIAL QR CODE

  useEffect(() => {

    qrCode.current = new QRCodeStyling({

      width: 300,
      height: 300,
      type: "canvas",

      data: "",

      margin: settings.margin,

      qrOptions: {
        errorCorrectionLevel: "H"
      },

      dotsOptions: {
        color: settings.qrColor,
        type: settings.pattern
      },

      backgroundOptions: {
        color: settings.bgColor
      },

      cornersSquareOptions: {
        color: settings.cornerColor,
        type: settings.cornerSquare
      },

      cornersDotOptions: {
        color: settings.cornerColor,
        type: settings.cornerDot
      },

      imageOptions: {
        crossOrigin: "anonymous",
        margin: 5,
        imageSize: settings.logoSize
      }

    });

    if (qrRef.current) {
      qrCode.current.append(qrRef.current);
    }

    return () => {

      if (qrRef.current) {
        qrRef.current.innerHTML = "";
      }

    };

  }, []);

  // UPDATE QR CODE

  useEffect(() => {

    if (!qrCode.current) return;

    const dotsOptions = {
      color: settings.qrColor,
      type: settings.pattern
    };

    if (settings.gradient) {

      dotsOptions.gradient = {

        type: "linear",
        rotation: 0,

        colorStops: [
          {
            offset: 0,
            color: settings.qrColor
          },
          {
            offset: 1,
            color: settings.gradientColor
          }
        ]

      };

    }

    qrCode.current.update({

      width: 300,
      height: 300,

      data: generatedLink,

      margin: settings.margin,

      dotsOptions,

      backgroundOptions: {
        color: settings.bgColor
      },

      cornersSquareOptions: {
        color: settings.cornerColor,
        type: settings.cornerSquare
      },

      cornersDotOptions: {
        color: settings.cornerColor,
        type: settings.cornerDot
      },

      image: settings.logo || undefined,

      imageOptions: {
        crossOrigin: "anonymous",
        margin: 5,
        imageSize: settings.logoSize,
        hideBackgroundDots: true
      }

    });

  }, [generatedLink, settings]);

  // GENERATE QR

  function generateQR() {

    const cleanLink = link.trim();

    if (cleanLink === "") {
      alert("Please enter a valid Link");
      return;
    }

    try {

      new URL(cleanLink);

      setGeneratedLink(cleanLink);

    } catch {

      alert("Please enter a valid website URL including https://");

    }

  }

  // DOWNLOAD QR

  async function downloadQR(format) {

    if (!qrCode.current || !generatedLink) {

      alert("Please generate QR Code first.");
      return;

    }

    try {

      qrCode.current.update({

        width: Number(settings.exportSize),
        height: Number(settings.exportSize)

      });

      await qrCode.current.download({

        name: "my-qr-code",
        extension: format

      });

    } catch (error) {

      console.log("Download Error:", error);

      alert("QR download failed.");

    } finally {

      qrCode.current.update({

        width: 300,
        height: 300

      });

    }

  }

  return (

    <div className="create-qr-page">

      <div className="create-qr-card">

        {/* LEFT SECTION */}

        <div className="create-qr-left">

          <div className="qr-heading">

            <h1>Link To QRCode</h1>

            <p>
              Generate, customize, and download your QR
              codes with just one click.
            </p>

          </div>

          {/* INPUT SECTION */}

          <div className="qr-input-section">

            <input
              type="url"
              placeholder="Enter your website link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") generateQR();
              }}
            />

            <button
              type="button"
              onClick={generateQR}
            >
              Generate QR Code
            </button>

          </div>

          {/* CUSTOMIZATION */}

          <div className="qr-customization-wrapper">

            <Qrcodestyling
              settings={settings}
              setSettings={setSettings}
              qrCode={qrCode}
            />

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="create-qr-right">

          <div className="preview-header">

            <h2>QR Code Preview</h2>

            <span>Live Preview</span>

          </div>

          <div className="qr-preview-card">

            {/* QR PREVIEW */}

            <div className="qr-box">

              <div
                ref={qrRef}
                className="qr-render-target"
              ></div>

            </div>

            {/* QR STATUS */}

            <p className="qr-status">

              {generatedLink
                ? "Your QR Code is ready!"
                : "Enter your website link to generate QR"}

            </p>

            {/* DOWNLOAD SECTION */}

            <div className="download-section">

              <h3>Download QR Code</h3>

              <div className="download-buttons">

                <button
                  type="button"
                  onClick={() => downloadQR("png")}
                  disabled={!generatedLink}
                >
                  Download PNG
                </button>

                <button
                  type="button"
                  onClick={() => downloadQR("svg")}
                  disabled={!generatedLink}
                >
                  Download SVG
                </button>

                <Link
                  to="/templates"
                  className="template-page-btn"
                >
                  <Palette size={18} />
                  Go to Templates
                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default CreateQR;
