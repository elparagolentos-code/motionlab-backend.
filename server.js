import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.ALLOWED_ORIGIN || "*" }));
app.use(express.json({ limit: "2mb" }));

const PORT = process.env.PORT || 3000;
const PROVIDER = process.env.VIDEO_PROVIDER || "";

app.get("/", (_req, res) => {
  res.json({ app: "MotionLab AI Backend", status: "online", note: "Backend aktif; provider video belum dipasang." });
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    providerConfigured: Boolean(PROVIDER),
    message: PROVIDER ? "Provider terkonfigurasi." : "Backend aktif, tetapi AI video belum terhubung."
  });
});

// Endpoint aman: API key provider nantinya disimpan sebagai environment variable di hosting,
// bukan di HTML atau browser. Adapter provider harus ditambahkan setelah provider dipilih.
app.post("/api/generate", async (req, res) => {
  const { prompt, style, duration, ratio, quality } = req.body || {};

  if (!prompt || typeof prompt !== "string" || prompt.trim().length < 3) {
    return res.status(400).json({ error: "Tulis prompt cerita terlebih dahulu." });
  }

  if (!PROVIDER) {
    return res.status(503).json({
      error: "AI video belum terhubung.",
      code: "PROVIDER_NOT_CONFIGURED",
      message: "Backend sudah menerima permintaan, tetapi belum ada penyedia AI video/API yang dikonfigurasi."
    });
  }

  // Sengaja tidak mengirim request palsu ke provider yang belum diketahui.
  // Setelah provider dipilih, integrasi resmi akan ditambahkan di bagian ini.
  return res.status(501).json({
    error: "Adapter provider belum dibuat.",
    code: "PROVIDER_ADAPTER_PENDING",
    message: "Nama provider sudah diisi, tetapi format API resminya belum diintegrasikan."
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`MotionLab backend listening on port ${PORT}`);
});
