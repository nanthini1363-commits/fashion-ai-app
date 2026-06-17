import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = axios.create({ baseURL: BASE_URL });

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("fa_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("fa_token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────────────────────────────────
export const authService = {
  login: (email, password) =>
    api.post("/auth/login", { email, password }).then((r) => r.data),
  register: (name, email, password) =>
    api.post("/auth/register", { name, email, password }).then((r) => r.data),
  me: () => api.get("/auth/me").then((r) => r.data),
};

// ── Skin Tone ─────────────────────────────────────────────────────────────
export const skinToneService = {
  analyze: (gender, imageFile) => {
    const form = new FormData();
    form.append("gender", gender);
    form.append("image", imageFile);
    return api.post("/skin-tone/analyze", form, {
      headers: { "Content-Type": "multipart/form-data" },
    }).then((r) => r.data);
  },
  history: () => api.get("/skin-tone/history").then((r) => r.data),
};

// ── Body Type ─────────────────────────────────────────────────────────────
export const bodyTypeService = {
  analyze: (gender, imageFile) => {
    const form = new FormData();
    form.append("gender", gender);
    form.append("image", imageFile);
    return api.post("/body-type/analyze", form, {
      headers: { "Content-Type": "multipart/form-data" },
    }).then((r) => r.data);
  },
  history: () => api.get("/body-type/history").then((r) => r.data),
};

// ── Styling ───────────────────────────────────────────────────────────────
export const stylingService = {
  analyze: ({ gender, occasion, usePrevious, faceImage, bodyImage }) => {
    const form = new FormData();
    form.append("gender", gender);
    form.append("occasion", occasion);
    form.append("use_previous", usePrevious ? "true" : "false");
    if (!usePrevious) {
      form.append("face_image", faceImage);
      form.append("body_image", bodyImage);
    }
    return api.post("/styling/analyze", form, {
      headers: { "Content-Type": "multipart/form-data" },
    }).then((r) => r.data);
  },
  history: () => api.get("/styling/history").then((r) => r.data),
  occasions: () => api.get("/styling/occasions").then((r) => r.data),
};

// ── Admin ─────────────────────────────────────────────────────────────────
export const adminService = {
  users: () => api.get("/admin/users").then((r) => r.data),
  results: () => api.get("/admin/results").then((r) => r.data),
  stats: () => api.get("/admin/stats").then((r) => r.data),
};

export default api;
