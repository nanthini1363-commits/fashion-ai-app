import React, { useRef } from "react";

export default function ImageUploader({ label, hint, onChange, preview, onClear }) {
  const inputRef = useRef();

  const handleDrop = e => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) onChange(file);
  };

  return (
    <div>
      {label && <p className="eyebrow" style={{ marginBottom: 10 }}>{label}</p>}
      {preview ? (
        <div style={{
          position: "relative", borderRadius: 16, overflow: "hidden",
          border: "1.5px solid var(--p300)",
        }}>
          <img src={preview} alt="preview" style={{
            width: "100%", height: 200, objectFit: "cover", display: "block",
          }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top,rgba(0,0,0,0.35),transparent)",
          }} />
          <button onClick={onClear} style={{
            position: "absolute", top: 10, right: 10,
            width: 30, height: 30, borderRadius: "50%",
            background: "rgba(0,0,0,0.6)", border: "none",
            color: "#fff", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1rem",
          }}>×</button>
          <div style={{
            position: "absolute", bottom: 10, left: 12,
            padding: "4px 10px", borderRadius: 20,
            background: "rgba(147,51,234,0.85)",
            fontSize: "0.7rem", color: "#fff", fontWeight: 600,
          }}>
            ✓ Photo ready
          </div>
        </div>
      ) : (
        <div className="upload-zone"
          onClick={() => inputRef.current?.click()}
          onDragOver={e => { e.preventDefault(); e.currentTarget.style.borderColor = "var(--p500)"; }}
          onDragLeave={e => { e.currentTarget.style.borderColor = ""; }}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef} type="file" accept="image/*"
            style={{ display: "none" }}
            onChange={e => e.target.files[0] && onChange(e.target.files[0])}
          />
          <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>📸</div>
          <p style={{
            fontSize: "0.95rem", fontWeight: 600,
            color: "var(--txt)", marginBottom: 4,
          }}>
            Click to upload or drag &amp; drop
          </p>
          {hint && <p style={{ fontSize: "0.8rem", color: "var(--txt3)" }}>{hint}</p>}
          <div style={{ marginTop: 14, display: "flex", gap: 6, justifyContent: "center" }}>
            {["JPG", "PNG", "WebP"].map(t => (
              <span key={t} style={{
                padding: "2px 9px", borderRadius: 20,
                background: "var(--p100)", color: "var(--p700)",
                fontSize: "0.68rem", fontWeight: 600,
              }}>{t}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
