import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Common/Navbar";
import GenderSelector from "../components/Common/GenderSelector";
import ImageUploader from "../components/Common/ImageUploader";
import StepIndicator from "../components/Common/StepIndicator";
import ViewSampleModal from "../components/Common/ViewSampleModal";
import { skinToneService } from "../services/api";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react";

const STEPS = ["Select Gender", "Upload Photo", "Results"];

// ── COMPLETE color map — covers ALL possible color names ──────────────────────
const COLOR_MAP = {
  // Reds & Pinks
  "Soft Pink": "#FFB6C1",
  "Blush Pink": "#FFB7C5",
  "Hot Pink": "#ff69b4",
  "Bright Red": "#ff0000",
  "Deep Red": "#8b0000",
  "Wine Red": "#722f37",
  "Brick Red": "#9c2222",
  "Coral": "#FF7F50",
  "Vivid Orange": "#ff5f00",
  "Scarlet": "#ff2400",
  "Rose Gold": "#b76e79",
  "Dusty Rose": "#dcae96",
  "Mauve": "#E0B0C8",
  "Fuchsia": "#FF00FF",
  "Magenta": "#FF00FF",
  "Burgundy": "#800020",

  // Oranges & Yellows
  "Peach": "#ffcba4",
  "Tangerine": "#f28500",
  "Burnt Orange": "#cc5500",
  "Rust": "#b7410e",
  "Terracotta": "#cc6633",
  "Mustard": "#e1aa3e",
  "Mustard Yellow": "#e1aa3e",
  "Golden Yellow": "#ffd700",
  "Bright Yellow": "#f5d800",
  "Gold": "#d4a017",
  "Caramel": "#c68642",
  "Camel": "#c19a6b",
  "Champagne": "#f7e7ce",

  // Greens
  "Mint Green": "#98FF98",
  "Sage Green": "#8fad88",
  "Olive Green": "#6b7c3a",
  "Forest Green": "#228b22",
  "Emerald Green": "#2d7a4f",
  "Emerald": "#50c878",
  "Deep Green": "#006400",
  "Lime Green": "#32cd32",
  "Teal": "#008080",
  "Jade Green": "#00a86b",

  // Blues
  "Powder Blue": "#b0cfe0",
  "Sky Blue": "#87ceeb",
  "Light Blue": "#add8e6",
  "Cobalt Blue": "#0047ab",
  "Navy Blue": "#1a3a6b",
  "Navy": "#001f5b",
  "Deep Navy": "#0d1b3e",
  "Royal Blue": "#4169e1",
  "Electric Blue": "#0066ff",
  "Slate Blue": "#6a7fa8",

  // Purples
  "Lavender": "#B57BEE",
  "Lilac": "#c8a2c8",
  "Mauve Purple": "#9b7099",
  "Deep Purple": "#6a0dad",
  "Bright Purple": "#8a2be2",

  // Neutrals
  "White": "#f5f5f5",
  "Bright White": "#f8f8f8",
  "Ivory": "#fffff0",
  "Ivory White": "#f5f0e8",
  "Cream": "#fffdd0",
  "Champagne White": "#f7e7ce",
  "Stone": "#928e85",
  "Grey": "#808080",
  "Charcoal Grey": "#36454f",
  "Charcoal": "#36454f",
  "Slate": "#708090",
  "Dark Brown": "#4a2c2a",
  "Khaki": "#c3b091",


  // Missing colors that were showing as grey
  "Yellow":        "#FFD700",
  "Bright Yellow": "#FFD700",
  "Lime":          "#32CD32",
  "Orange":        "#FF8C00",
  "Bright White":  "#FFFFFF",
  "Light Pink":    "#FFB6C1",
  "Pink":          "#FF69B4",
  "Red":           "#CC0000",
  "Black":         "#2A2A2A",
  "Brown":         "#8B4513",
  "Beige":         "#F5F5DC",
  "Silver":        "#C0C0C0",
  "Green":         "#2E7D32",
  "Blue":          "#1565C0",
  "Purple":        "#9B59B6",
  "Violet":        "#8F00FF",
  "Maroon":        "#800000",
  "Indigo":        "#4B0082",
  "Olive":         "#808000",
  // Special
  "Turquoise": "#40e0d0",
};

function getColor(name) {
  if (!name) return "#9B59B6";
  // Direct match
  if (COLOR_MAP[name]) return COLOR_MAP[name];
  // Case-insensitive match
  const lower = name.toLowerCase();
  for (const [key, val] of Object.entries(COLOR_MAP)) {
    if (key.toLowerCase() === lower) return val;
  }
  // Partial match
  for (const [key, val] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key.toLowerCase()) || key.toLowerCase().includes(lower)) return val;
  }
  return "#9B59B6";
}

export default function SkinTonePage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [gender, setGender] = useState("female");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleImage = (file) => {
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };
  const clearImage = () => {
    setImageFile(null);
    setPreview(null);
  };

  const analyze = async () => {
    if (!imageFile) return toast.error("Please upload an image");
    setLoading(true);
    try {
      const data = await skinToneService.analyze(gender, imageFile);
      setResult(data);
      setStep(2);
      toast.success("Analysis complete!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(0);
    setGender("female");
    setImageFile(null);
    setPreview(null);
    setResult(null);
    setModalOpen(false);
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="container page-content">
        <div style={{ maxWidth: 640, margin: "0 auto" }}>

          {/* Header */}
          <div className="fade-in" style={{ marginBottom: 36 }}>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => navigate("/dashboard")}
              style={{ marginBottom: 20 }}
            >
              <ArrowLeft size={14} /> Dashboard
            </button>
            <p className="section-eyebrow">AI Analysis</p>
            <h2>Skin Tone Detection</h2>
            <p style={{ marginTop: 8 }}>
              Upload a clear photo of your face for AI-powered skin tone analysis.
            </p>
          </div>

          <StepIndicator steps={STEPS} current={step} />

          {/* Step 0 — Gender */}
          {step === 0 && (
            <div className="card fade-in">
              <GenderSelector value={gender} onChange={setGender} />
              <div style={{ marginTop: 28, display: "flex", justifyContent: "flex-end" }}>
                <button className="btn btn-primary" onClick={() => setStep(1)}>
                  Continue <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* Step 1 — Upload */}
          {step === 1 && (
            <div className="card fade-in">
              <ImageUploader
                label="Upload Photo"
                hint="Upload a face photo — AI will detect the face automatically."
                onChange={handleImage}
                preview={preview}
                onClear={clearImage}
              />
              {preview && (
                <div style={{
                  marginTop: 16, padding: "12px 16px",
                  background: "var(--clr-bg-2)", borderRadius: "var(--radius-md)",
                  border: "1px solid var(--clr-accent-border)",
                  fontSize: "0.82rem", color: "var(--clr-gold)",
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  ✓ Image ready — Gender:{" "}
                  <strong style={{ textTransform: "capitalize" }}>{gender}</strong>
                </div>
              )}
              <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "space-between" }}>
                <button className="btn btn-ghost" onClick={() => setStep(0)}>
                  <ArrowLeft size={14} /> Back
                </button>
                <button
                  className="btn btn-primary"
                  onClick={analyze}
                  disabled={!imageFile || loading}
                >
                  {loading
                    ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Analyzing…</>
                    : <>Analyze Now <ArrowRight size={15} /></>}
                </button>
              </div>
            </div>
          )}

          {/* Step 2 — Results */}
          {step === 2 && result && (
            <div className="result-section">
              <div className="card card-gold" style={{ marginBottom: 20 }}>

                {/* Result header */}
                <div className="result-header">
                  <div className="result-icon">🎨</div>
                  <div>
                    <p className="section-eyebrow">Detection Result</p>
                    <h3 style={{ marginBottom: 2 }}>
                      Skin Tone:{" "}
                      <span style={{ color: "var(--clr-gold)" }}>{result.skin_tone}</span>
                    </h3>
                    <p style={{ fontSize: "0.85rem", color: "var(--clr-text-3)" }}>
                      Gender:{" "}
                      <span style={{ textTransform: "capitalize" }}>{result.gender}</span>
                      {result.face_detected !== undefined && (
                        <> · Face {result.face_detected ? "detected ✓" : "not found — used full image"}</>
                      )}
                    </p>
                  </div>
                </div>

                {/* Detected skin color swatch */}
                {result.detected_skin_hex && (
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                    <div style={{
                      width: 48, height: 48,
                      borderRadius: "var(--radius-md)",
                      background: result.detected_skin_hex,
                      border: "2px solid var(--clr-border)",
                      flexShrink: 0,
                    }} />
                    <div>
                      <p style={{ fontSize: "0.78rem", color: "var(--clr-text-3)", marginBottom: 2 }}>
                        Detected skin color
                      </p>
                      <p style={{ fontSize: "0.88rem", color: "var(--clr-text-2)" }}>
                        {result.detected_skin_hex}
                      </p>
                    </div>
                  </div>
                )}

                <hr className="divider divider-gold" />

                {/* Recommended colors */}
                <div style={{ marginBottom: 24 }}>
                  <p className="section-eyebrow" style={{ marginBottom: 14 }}>
                    Recommended Colors
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                    {result.recommended_colors?.map((color) => {
                      const hex = getColor(color);
                      return (
                        <div
                          key={color}
                          style={{ display: "flex", alignItems: "center", gap: 8 }}
                          title={color + " — " + hex}
                        >
                          <div style={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            background: hex,
                            border: hex === "#9B59B6"
                              ? "2px dashed rgba(255,255,255,0.3)"
                              : "2px solid rgba(255,255,255,0.2)",
                            flexShrink: 0,
                            boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                          }} />
                          <span style={{ fontSize: "0.85rem", color: "var(--clr-text-2)" }}>
                            {color}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* View Sample Outfits banner */}
                <div style={{
                  padding: "16px 20px",
                  background: "var(--clr-bg-2)",
                  border: "1px solid var(--clr-accent-border)",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 12,
                }}>
                  <div>
                    <p style={{
                      fontSize: "0.88rem", fontWeight: 500,
                      color: "var(--clr-text)", marginBottom: 2,
                    }}>
                      ✨ Want to see actual outfit ideas?
                    </p>
                    <p style={{ fontSize: "0.78rem", color: "var(--clr-text-3)" }}>
                      Gemini AI will generate 3 personalized outfits with photos
                    </p>
                  </div>
                  <button
                    className="btn btn-primary"
                    onClick={() => setModalOpen(true)}
                    style={{ gap: 8 }}
                  >
                    <Sparkles size={15} />
                    View Sample Outfits
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn btn-outline" onClick={reset}>
                  <RotateCcw size={14} /> Analyze Again
                </button>
                <button className="btn btn-primary" onClick={() => navigate("/styling")}>
                  Get Full Styling <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* View Sample Modal */}
      <ViewSampleModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        gender={result?.gender || gender}
        skinTone={result?.skin_tone || ""}
        bodyType="Rectangle"
        occasion="Casual"
        skinHex={result?.detected_skin_hex || "#D2C1B8"}
      />
    </div>
  );
}