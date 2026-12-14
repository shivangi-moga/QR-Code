
import { useState } from "react";
import "./Qrcodestyling.css";

function Qrcodestyling({ settings, setSettings, qrCode }) {

  const [activeTab, setActiveTab] = useState("design");

  function updateSetting(name, value) {
    setSettings((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  // Theme Presets
  function applyTheme(theme) {

    const themes = {
      default: {
        qrColor: "#000000",
        bgColor: "#ffffff",
        cornerColor: "#000000"
      },

      midnight: {
        qrColor: "#ffffff",
        bgColor: "#172033",
        cornerColor: "#8b5cf6"
      },

      sunset: {
        qrColor: "#ea580c",
        bgColor: "#fff7ed",
        cornerColor: "#c2410c"
      },

      ocean: {
        qrColor: "#0369a1",
        bgColor: "#ecfeff",
        cornerColor: "#0891b2"
      }
    };

    setSettings((prev) => ({
      ...prev,
      theme,
      ...themes[theme]
    }));
  }

  // Upload Logo
  function uploadLogo(e) {

    const file = e.target.files[0];

    if (!file) return;

    if (!["image/png", "image/jpeg", "image/svg+xml", "image/webp"].includes(file.type)) {
      alert("Please upload PNG, JPG, SVG or WebP image.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateSetting("logo", reader.result);
    };

    reader.readAsDataURL(file);
  }

  // Download QR
  async function downloadQR(format) {

    if (!qrCode.current) {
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

    <div className="qr-customization">

      {/* Header */}

      <div className="custom-header">
        <h2>Customize QR Code</h2>
        <span>13 Features</span>
      </div>

      {/* Horizontal Tabs */}

      <div className="custom-tabs">

        <button
          type="button"
          className={activeTab === "design" ? "tab-btn active" : "tab-btn"}
          onClick={() => setActiveTab("design")}
        >
          Design
        </button>

        <button
          type="button"
          className={activeTab === "logo" ? "tab-btn active" : "tab-btn"}
          onClick={() => setActiveTab("logo")}
        >
          Logo & Style
        </button>

        <button
          type="button"
          className={activeTab === "export" ? "tab-btn active" : "tab-btn"}
          onClick={() => setActiveTab("export")}
        >
          Export
        </button>

      </div>

      {/* PART 1 - DESIGN */}

      {activeTab === "design" && (

        <div className="tab-content">

          <div className="setting-group">

            <label>1. Theme Presets</label>

            <div className="theme-options">

              {["default", "midnight", "sunset", "ocean"].map((theme) => (

                <button
                  type="button"
                  key={theme}
                  className={`theme-btn ${settings.theme === theme ? "active" : ""}`}
                  onClick={() => applyTheme(theme)}
                >
                  {theme}
                </button>

              ))}

            </div>

          </div>

          <div className="setting-group">

            <label>2. QR Pattern</label>

            <select
              value={settings.pattern}
              onChange={(e) => updateSetting("pattern", e.target.value)}
            >
              <option value="square">Square</option>
              <option value="rounded">Rounded</option>
              <option value="dots">Dots</option>
              <option value="extra-rounded">Extra Rounded</option>
              <option value="classy">Classy</option>
              <option value="classy-rounded">Classy Rounded</option>
            </select>

          </div>

          <div className="setting-group">

            <label>3. QR Color</label>

            <div className="color-control">

              <input
                type="color"
                value={settings.qrColor}
                onChange={(e) => updateSetting("qrColor", e.target.value)}
              />

              <span>{settings.qrColor}</span>

            </div>

          </div>

          <div className="setting-group">

            <label>4. Background Color</label>

            <div className="color-control">

              <input
                type="color"
                value={settings.bgColor}
                onChange={(e) => updateSetting("bgColor", e.target.value)}
              />

              <span>{settings.bgColor}</span>

            </div>

          </div>

          <div className="setting-group">

            <label>5. QR Gradient</label>

            <label className="toggle-option">

              <input
                type="checkbox"
                checked={settings.gradient}
                onChange={(e) => updateSetting("gradient", e.target.checked)}
              />

              Enable Gradient

            </label>

          </div>

          {settings.gradient && (

            <div className="setting-group">

              <label>6. Gradient End Color</label>

              <input
                type="color"
                value={settings.gradientColor}
                onChange={(e) => updateSetting("gradientColor", e.target.value)}
              />

            </div>

          )}

        </div>

      )}

      {/* PART 2 - LOGO & STYLE */}

      {activeTab === "logo" && (

        <div className="tab-content">

          <div className="setting-group">

            <label>7. Corner Square Style</label>

            <select
              value={settings.cornerSquare}
              onChange={(e) => updateSetting("cornerSquare", e.target.value)}
            >
              <option value="square">Square</option>
              <option value="dot">Dot</option>
              <option value="extra-rounded">Rounded</option>
            </select>

          </div>

          <div className="setting-group">

            <label>8. Corner Dot Style</label>

            <select
              value={settings.cornerDot}
              onChange={(e) => updateSetting("cornerDot", e.target.value)}
            >
              <option value="dot">Dot</option>
              <option value="square">Square</option>
            </select>

          </div>

          <div className="setting-group">

            <label>9. Corner Color</label>

            <input
              type="color"
              value={settings.cornerColor}
              onChange={(e) => updateSetting("cornerColor", e.target.value)}
            />

          </div>

          <div className="setting-group">

            <label>10. Upload Custom Logo</label>

            <input
              type="file"
              accept="image/png,image/jpeg,image/svg+xml,image/webp"
              onChange={uploadLogo}
            />

            {settings.logo && (

              <div className="logo-preview">

                <img src={settings.logo} alt="Uploaded Logo" />

                <button
                  type="button"
                  className="remove-logo"
                  onClick={() => updateSetting("logo", "")}
                >
                  Remove Logo
                </button>

              </div>

            )}

          </div>

          <div className="setting-group">

            <label>
              11. Logo Size: {Math.round(settings.logoSize * 100)}%
            </label>

            <input
              type="range"
              min="0.1"
              max="0.4"
              step="0.05"
              value={settings.logoSize}
              onChange={(e) => updateSetting("logoSize", Number(e.target.value))}
            />

          </div>

        </div>

      )}

      {/* PART 3 - EXPORT */}

      {activeTab === "export" && (

        <div className="tab-content">

          <div className="setting-group">

            <label>12. QR Margin: {settings.margin}</label>

            <input
              type="range"
              min="0"
              max="30"
              value={settings.margin}
              onChange={(e) => updateSetting("margin", Number(e.target.value))}
            />

          </div>

          <div className="setting-group">

            <label>13. Export Size</label>

            <select
              value={settings.exportSize}
              onChange={(e) => updateSetting("exportSize", Number(e.target.value))}
            >
              <option value="512">512 × 512</option>
              <option value="1024">1024 × 1024</option>
              <option value="2048">2048 × 2048</option>
            </select>

          </div>

        </div>

      )}

    </div>

  );

}

export default Qrcodestyling;
