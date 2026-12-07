import { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  Sprout,
  LayoutDashboard,
  ScanLine,
  FlaskConical,
  Bot,
  User,
  Menu,
  X,
  Leaf,
  UploadCloud,
  BrainCircuit,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Info,
  LoaderCircle,
  ImagePlus,
  ShieldCheck,
  Camera,
  ChevronDown
} from "lucide-react";

import "./Disease.css";

const API_URL =
  "https://smart-agriculture-python3.onrender.com/predictdisease";

const plants = [
  { name: "Tomato", value: "tomato", emoji: "🍅" },
  { name: "Potato", value: "potato", emoji: "🥔" },
  { name: "Pepper", value: "pepper", emoji: "🫑" }
];

const navigation = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard
  },
  {
    name: "Crop Recommendation",
    path: "/crop",
    icon: Sprout
  },
  {
    name: "Disease Detection",
    path: "/disease",
    icon: ScanLine
  },
  {
    name: "Fertilizer Recommendation",
    path: "/fertilizer",
    icon: FlaskConical
  },
  {
    name: "AI Assistant",
    path: "/chatbot",
    icon: Bot
  },
  {
    name: "My Profile",
    path: "/profile",
    icon: User
  }
];

export default function Disease() {

  const [plant, setPlant] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fileInputRef = useRef(null);

  const username =
    localStorage.getItem("username")?.trim() || "Farmer";

  const progress =
    (plant ? 50 : 0) + (image ? 50 : 0);

  // ================= IMAGE PREVIEW =================

  useEffect(() => {

    if (!image) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(image);

    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);

  }, [image]);

  // ================= CLEAR RESULT =================

  const clearResult = () => {
    setResult(null);
    setError("");
  };

  // ================= PLANT SELECTION =================

  const handlePlantChange = (e) => {

    setPlant(e.target.value);

    clearResult();

  };

  // ================= IMAGE VALIDATION =================

  const handleImage = (file) => {

    if (!file || loading) return;

    clearResult();

    const allowedTypes = [
      "image/jpeg",
      "image/png"
    ];

    if (!allowedTypes.includes(file.type)) {

      setError("Please upload a JPG, JPEG or PNG image.");
      return;

    }

    if (file.size > 5 * 1024 * 1024) {

      setError("Image size must not exceed 5 MB.");
      return;

    }

    setImage(file);

  };

  // ================= FILE INPUT =================

  const handleFileChange = (e) => {

    handleImage(e.target.files[0]);

    e.target.value = "";

  };

  // ================= DRAG AND DROP =================

  const handleDragOver = (e) => {

    e.preventDefault();

    if (!loading) {
      setDragging(true);
    }

  };

  const handleDragLeave = (e) => {

    e.preventDefault();

    setDragging(false);

  };

  const handleDrop = (e) => {

    e.preventDefault();

    setDragging(false);

    if (loading) return;

    handleImage(e.dataTransfer.files[0]);

  };

  // ================= REMOVE IMAGE =================

  const handleRemoveImage = () => {

    setImage(null);

    clearResult();

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

  };

  // ================= RESET FORM =================

  const handleReset = () => {

    setPlant("");
    setImage(null);
    setPreview("");
    setDragging(false);

    clearResult();

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

  };

  // ================= API PREDICTION =================

  const handlePredict = async (e) => {

    e.preventDefault();

    if (loading) return;

    clearResult();

    if (!plants.some((item) => item.value === plant)) {

      setError("Please select a plant type.");
      return;

    }

    if (!image) {

      setError("Please upload a leaf image.");
      return;

    }

    setLoading(true);

    try {

      const formData = new FormData();

      formData.append("plant", plant);
      formData.append("image", image);

      const response = await fetch(API_URL, {

        method: "POST",

        body: formData

      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {

        throw new Error(
          data.error ||
          "Unable to detect plant disease."
        );

      }

      if (
        typeof data.disease !== "string" ||
        !Number.isFinite(data.confidence) ||
        typeof data.is_healthy !== "boolean"
      ) {

        throw new Error(
          "The server returned an invalid prediction."
        );

      }

      setResult({
        ...data,
        confidence: Math.min(
          100,
          Math.max(0, data.confidence)
        )
      });

    } catch (err) {

      console.error("Disease prediction error:", err);

      setError(
        err.message ||
        "Server error. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="agdisease-page">

      {/* ================= MOBILE OVERLAY ================= */}

      {sidebarOpen && (

        <button
          type="button"
          className="agdisease-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />

      )}

      {/* ================= SIDEBAR ================= */}

      <aside
        className={`agdisease-sidebar ${
          sidebarOpen ? "agdisease-sidebar-open" : ""
        }`}
      >

        <div className="agdisease-sidebar-header">

          <Link
            to="/dashboard"
            className="agdisease-logo"
          >

            <div className="agdisease-logo-icon">
              <Sprout size={28} />
            </div>

            <div>
              <h2>Smart Agriculture</h2>
              <span>AI Farming Platform</span>
            </div>

          </Link>

          <button
            className="agdisease-mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>

        </div>

        <div className="agdisease-nav-label">
          WORKSPACE
        </div>

        <nav className="agdisease-navigation">

          {navigation.map((item) => {

            const Icon = item.icon;

            return (

              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `agdisease-nav-link ${
                    isActive ? "agdisease-nav-active" : ""
                  }`
                }
              >

                <Icon size={19} />

                <span>{item.name}</span>

              </NavLink>

            );

          })}

        </nav>

        <div className="agdisease-sidebar-bottom">

          <div className="agdisease-ai-card">

            <BrainCircuit size={26} />

            <h4>Intelligent Farming</h4>

            <p>
              Artificial intelligence for healthier crops
              and smarter farming decisions.
            </p>

          </div>

          <Link
            to="/profile"
            className="agdisease-user"
          >

            <div className="agdisease-avatar">
              {username.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{username}</strong>
              <span>Farmer Account</span>
            </div>

          </Link>

        </div>

      </aside>

      {/* ================= MAIN CONTENT ================= */}

      <main className="agdisease-main">

        {/* ================= TOPBAR ================= */}

        <header className="agdisease-topbar">

          <div className="agdisease-topbar-left">

            <button
              className="agdisease-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={24} />
            </button>

            <div>

              <span className="agdisease-breadcrumb">
                Workspace / Disease Detection
              </span>

              <h2>Plant Health Analysis</h2>

            </div>

          </div>

          <div className="agdisease-system-status">

            <span className="agdisease-status-dot" />

            AI Detection

          </div>

        </header>

        <div className="agdisease-content">

          {/* ================= HERO ================= */}

          <section className="agdisease-hero">

            <div className="agdisease-hero-content">

              <div className="agdisease-hero-badge">

                <Sparkles size={15} />

                AI-POWERED CROP PROTECTION

              </div>

              <h1>
                Plant Disease
                <span> Detection</span>
              </h1>

              <p>
                Identify plant diseases early using advanced
                deep learning technology. Select your crop
                and upload a leaf image to analyze its health.
              </p>

              <div className="agdisease-hero-tags">

                <span>
                  <BrainCircuit size={15} />
                  MobileNetV2
                </span>

                <span>
                  <ShieldCheck size={15} />
                  Transfer Learning
                </span>

                <span>
                  <Leaf size={15} />
                  3 Supported Crops
                </span>

              </div>

            </div>

            <div className="agdisease-hero-visual">

              <div className="agdisease-hero-circle">

                <Leaf size={92} strokeWidth={1.2} />

                <ScanLine
                  size={160}
                  strokeWidth={0.8}
                  className="agdisease-scan-icon"
                />

              </div>

            </div>

          </section>

          {/* ================= INFORMATION CARDS ================= */}

          <section className="agdisease-stats">

            <div className="agdisease-stat-card">

              <div className="agdisease-stat-icon green">
                <Leaf size={23} />
              </div>

              <div>
                <span>Supported Plants</span>
                <h3>03 Crops</h3>
              </div>

            </div>

            <div className="agdisease-stat-card">

              <div className="agdisease-stat-icon purple">
                <BrainCircuit size={23} />
              </div>

              <div>
                <span>AI Architecture</span>
                <h3>MobileNetV2</h3>
              </div>

            </div>

            <div className="agdisease-stat-card">

              <div className="agdisease-stat-icon orange">
                <ScanLine size={23} />
              </div>

              <div>
                <span>Classification</span>
                <h3>15 Classes</h3>
              </div>

            </div>

          </section>

          {/* ================= DETECTION WORKSPACE ================= */}

          <section className="agdisease-workspace">

            {/* ================= INPUT CARD ================= */}

            <div className="agdisease-card">

              <div className="agdisease-card-header">

                <div className="agdisease-heading-icon">
                  <ImagePlus size={23} />
                </div>

                <div>

                  <h2>Plant Details</h2>

                  <p>
                    Select a plant and upload its leaf image.
                  </p>

                </div>

              </div>

              {/* ================= PROGRESS ================= */}

              <div className="agdisease-progress-section">

                <div className="agdisease-progress-label">

                  <span>Input completion</span>

                  <strong>{progress}%</strong>

                </div>

                <div className="agdisease-progress-track">

                  <div
                    className="agdisease-progress-fill"
                    style={{ width: `${progress}%` }}
                  />

                </div>

              </div>

              <form onSubmit={handlePredict}>

                {/* ================= DROPDOWN ================= */}

                <div className="agdisease-field">

                  <label htmlFor="plant">

                    <Leaf size={17} />

                    Select Plant Type

                    <span className="agdisease-required">
                      *
                    </span>

                  </label>

                  <div className="agdisease-select-wrapper">

                    <select
                      id="plant"
                      value={plant}
                      onChange={handlePlantChange}
                      disabled={loading}
                    >

                      <option value="">
                        Choose your plant
                      </option>

                      {plants.map((item) => (

                        <option
                          key={item.value}
                          value={item.value}
                        >
                          {item.emoji} {item.name}
                        </option>

                      ))}

                    </select>

                    <ChevronDown
                      size={18}
                      className="agdisease-select-arrow"
                    />

                  </div>

                  <small>
                    Select the crop that matches your leaf image.
                  </small>

                </div>

                {/* ================= UPLOAD IMAGE ================= */}

                <div className="agdisease-field">

                  <label htmlFor="leaf-image">

                    <Camera size={17} />

                    Upload Leaf Image

                    <span className="agdisease-required">
                      *
                    </span>

                  </label>

                  <input
                    ref={fileInputRef}
                    id="leaf-image"
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleFileChange}
                    disabled={loading}
                    className="agdisease-file-input"
                  />

                  <div
                    className={`agdisease-upload ${
                      dragging ? "agdisease-dragging" : ""
                    } ${
                      preview ? "agdisease-has-image" : ""
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >

                    {preview ? (

                      <div className="agdisease-preview">

                        <img
                          src={preview}
                          alt="Uploaded plant leaf"
                        />

                        <button
                          type="button"
                          className="agdisease-remove-image"
                          onClick={handleRemoveImage}
                          disabled={loading}
                          aria-label="Remove uploaded image"
                        >
                          <X size={18} />
                        </button>

                      </div>

                    ) : (

                      <>

                        <div className="agdisease-upload-icon">
                          <UploadCloud size={34} />
                        </div>

                        <h3>Drag & drop your image</h3>

                        <p>
                          or browse files from your device
                        </p>

                        <button
                          type="button"
                          className="agdisease-browse-button"
                          disabled={loading}
                          onClick={() =>
                            fileInputRef.current?.click()
                          }
                        >

                          <ImagePlus size={17} />

                          Browse Image

                        </button>

                        <small>
                          JPG, JPEG, PNG • Maximum 5 MB
                        </small>

                      </>

                    )}

                  </div>

                  {image && (

                    <div className="agdisease-file-details">

                      <CheckCircle2 size={19} />

                      <div>

                        <strong>{image.name}</strong>

                        <span>
                          {(image.size / 1024).toFixed(1)} KB
                        </span>

                      </div>

                      <button
                        type="button"
                        disabled={loading}
                        onClick={() =>
                          fileInputRef.current?.click()
                        }
                      >
                        Change
                      </button>

                    </div>

                  )}

                </div>

                {/* ================= ERROR MESSAGE ================= */}

                {error && (

                  <div
                    className="agdisease-error"
                    role="alert"
                  >

                    <AlertCircle size={20} />

                    <span>{error}</span>

                  </div>

                )}

                {/* ================= FORM BUTTONS ================= */}

                <div className="agdisease-actions">

                  <button
                    type="submit"
                    className="agdisease-predict-button"
                    disabled={loading}
                  >

                    {loading ? (

                      <>

                        <LoaderCircle
                          size={20}
                          className="agdisease-spinner"
                        />

                        Analyzing Image...

                      </>

                    ) : (

                      <>

                        <ScanLine size={20} />

                        Detect Disease

                        <ArrowRight size={18} />

                      </>

                    )}

                  </button>

                  <button
                    type="button"
                    className="agdisease-reset-button"
                    onClick={handleReset}
                    disabled={loading}
                    title="Reset form"
                    aria-label="Reset form"
                  >

                    <RotateCcw size={20} />

                  </button>

                </div>

              </form>

              <div className="agdisease-input-note">

                <Info size={17} />

                <p>
                  For better results, upload a clear image of
                  a single leaf with visible disease symptoms.
                </p>

              </div>

            </div>

            {/* ================= RESULT CARD ================= */}

            <div className="agdisease-card agdisease-result-card">

              <div className="agdisease-card-header">

                <div className="agdisease-heading-icon">
                  <BrainCircuit size={23} />
                </div>

                <div>

                  <h2>Analysis Result</h2>

                  <p>
                    AI-generated plant health assessment.
                  </p>

                </div>

              </div>

              <div aria-live="polite">

                {loading ? (

                  /* ================= LOADING ================= */

                  <div className="agdisease-loading">

                    <div className="agdisease-loading-circle">

                      <BrainCircuit size={48} />

                    </div>

                    <h3>Analyzing your plant</h3>

                    <p>
                      Our MobileNetV2 model is examining
                      the uploaded leaf image.
                    </p>

                    <div className="agdisease-loading-dots">
                      <span />
                      <span />
                      <span />
                    </div>

                    <small>
                      The first prediction may take longer
                      while the server loads the model.
                    </small>

                  </div>

                ) : result ? (

                  /* ================= PREDICTION RESULT ================= */

                  <div className="agdisease-result">

                    <div
                      className={`agdisease-result-banner ${
                        result.is_healthy
                          ? "agdisease-healthy"
                          : "agdisease-diseased"
                      }`}
                    >

                      {result.is_healthy ? (
                        <CheckCircle2 size={27} />
                      ) : (
                        <AlertCircle size={27} />
                      )}

                      <div>

                        <strong>
                          {result.is_healthy
                            ? "Healthy Leaf Predicted"
                            : "Possible Disease Detected"}
                        </strong>

                        <span>
                          Image classification completed
                        </span>

                      </div>

                    </div>

                    {preview && (

                      <div className="agdisease-result-image">

                        <img
                          src={preview}
                          alt="Analyzed plant leaf"
                        />

                        <span>
                          <ScanLine size={14} />
                          Analysis Complete
                        </span>

                      </div>

                    )}

                    <div className="agdisease-result-details">

                      <div className="agdisease-result-row">

                        <span>Plant Type</span>

                        <strong>{result.plant}</strong>

                      </div>

                      <div className="agdisease-result-row">

                        <span>Detected Condition</span>

                        <strong>{result.disease}</strong>

                      </div>

                      <div className="agdisease-result-row">

                        <span>Predicted Health Status</span>

                        <span
                          className={`agdisease-health-badge ${
                            result.is_healthy
                              ? "healthy"
                              : "diseased"
                          }`}
                        >

                          {result.status}

                        </span>

                      </div>

                    </div>

                    {/* ================= CONFIDENCE ================= */}

                    <div className="agdisease-confidence">

                      <div className="agdisease-confidence-top">

                        <span>Model Confidence</span>

                        <strong>
                          {result.confidence.toFixed(2)}%
                        </strong>

                      </div>

                      <div className="agdisease-confidence-track">

                        <div
                          style={{
                            width: `${result.confidence}%`
                          }}
                        />

                      </div>

                      <small>
                        Confidence score for the predicted class.
                        It is not a guaranteed diagnosis.
                      </small>

                    </div>

                    <div className="agdisease-result-advice">

                      <Info size={20} />

                      <div>

                        <h4>Recommended Next Step</h4>

                        <p>

                          {result.is_healthy
                            ? "Continue regular monitoring and maintain suitable growing conditions."
                            : "Inspect nearby plants and consult an agricultural expert before applying any treatment."}

                        </p>

                      </div>

                    </div>

                    <Link
                      to="/chatbot"
                      className="agdisease-chatbot-link"
                    >

                      <Bot size={19} />

                      Ask AI Assistant

                      <ArrowRight size={17} />

                    </Link>

                  </div>

                ) : (

                  /* ================= EMPTY STATE ================= */

                  <div className="agdisease-empty">

                    <div className="agdisease-empty-icon">
                      <ScanLine size={54} strokeWidth={1.4} />
                    </div>

                    <h3>Ready for Analysis</h3>

                    <p>
                      Select your plant type and upload a
                      leaf image to receive an AI-powered
                      disease prediction.
                    </p>

                    <div className="agdisease-empty-steps">

                      <span>
                        <CheckCircle2 size={16} />
                        Select plant
                      </span>

                      <span>
                        <CheckCircle2 size={16} />
                        Upload image
                      </span>

                      <span>
                        <CheckCircle2 size={16} />
                        Detect disease
                      </span>

                    </div>

                  </div>

                )}

              </div>

            </div>

          </section>

          {/* ================= SUPPORTED PLANTS ================= */}

          <section className="agdisease-supported">

            <div className="agdisease-section-heading">

              <h2>Supported Plants</h2>

              <p>
                Select from our currently trained crop models.
              </p>

            </div>

            <div className="agdisease-plant-grid">

              {plants.map((item) => (

                <button
                  type="button"
                  key={item.value}
                  disabled={loading}
                  onClick={() => {

                    setPlant(item.value);
                    clearResult();

                  }}
                  className={`agdisease-plant-card ${
                    plant === item.value
                      ? "agdisease-plant-selected"
                      : ""
                  }`}
                >

                  <div className="agdisease-plant-emoji">
                    {item.emoji}
                  </div>

                  <div>

                    <h3>{item.name}</h3>

                    <p>
                      {item.value === "tomato"
                        ? "10 classification classes"
                        : item.value === "potato"
                        ? "3 classification classes"
                        : "2 classification classes"}
                    </p>

                  </div>

                  {plant === item.value ? (

                    <CheckCircle2
                      size={21}
                      className="agdisease-selected-icon"
                    />

                  ) : (

                    <ArrowRight size={19} />

                  )}

                </button>

              ))}

            </div>

          </section>

          {/* ================= FOOTER ================= */}

          <footer className="agdisease-footer">

            <span>
              © {new Date().getFullYear()} Smart AI Agriculture
            </span>

            <span>
              Powered by MobileNetV2 & Transfer Learning
            </span>

          </footer>

        </div>

      </main>

    </div>

  );

}