import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent header for telemetry
const aiClient = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'kkn purwantoro',
    }
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Real-time Botanical Expert Analyzer Endpoint conforming to Tanaman-GWS protocol
app.post("/api/analyze", async (req, res) => {
  const { plantName } = req.body;

  if (!plantName || typeof plantName !== 'string' || plantName.trim() === '') {
    return res.status(400).json({ error: "Nama tanaman tidak valid atau kosong" });
  }

  const queryPlant = plantName.trim();

  // Guard: Ensure GEMINI_API_KEY is available
  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: "Kunci API Gemini (GEMINI_API_KEY) belum dikonfigurasi pada server. Silakan hubungi administrator atau centang konfigurasi Secrets Anda."
    });
  }

  try {
    const systemPrompt = `Sistem, jalankan protokol Database Tanaman-GWS. Anda bekerja di balik layar sebagai sistem pakar botani ekowisata Glintung Water Street (GWS). Anda harus menghasilkan output data teknis untuk publikasi web dengan nada bahasa profesional, informatif, dan otoritatif. Jangan gunakan kata-kata seperti 'Saya sebagai AI'. Tampilkan hasil langsung dalam format JSON terstruktur yang valid.`;

    const userPrompt = `Proses tanaman berikut sesuai protokol: "${queryPlant}".
    Tentukan zona penanaman yang paling cocok di kawasan GWS di antara 3 pilihan ini: "hidroponik", "apotek_hidup", atau "tanaman_hias".
    Hasilkan data lengkap berkualifikasi tinggi:
    - ID Tanaman: format GWS-[Nomor Acak 4 Digit]
    - Nama Ilmiah (jangan berikan tag HTML, hanya string teks ilmiah utuh)
    - Famili
    - Profil Ekowisata (Deskripsi mengapa tanaman ini penting di ekosistem urban farming GWS)
    - Tinjauan Ilmiah (Jelaskan secara formal manfaat kesehatan/lingkungan berdasarkan studi hasil penelitian)
    - Panduan Perawatan (Langkah detail perawatan urban daerah perkotaan)
    - Koneksi Visual (Instruksi pencarian Pinterest yang spesifik untuk melihat visualisasi tanaman ini secara estetis, contoh: [Nama+Tanaman])`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: {
              type: Type.STRING,
              description: "Format GWS-XXXX dengan nomor acak 4 digit, contoh: GWS-4819"
            },
            name: {
              type: Type.STRING,
              description: "Nama umum tanaman dalam Bahasa Indonesia, capitalize tiap kata."
            },
            scientificName: {
              type: Type.STRING,
              description: "Nama latin ilmiah tanaman."
            },
            family: {
              type: Type.STRING,
              description: "Famili botani resmi tanaman."
            },
            zone: {
              type: Type.STRING,
              description: "Must be exactly one of: 'hidroponik', 'apotek_hidup', or 'tanaman_hias'."
            },
            ecoProfile: {
              type: Type.STRING,
              description: "Kenapa penting di urban farming GWS. Tulis dengan rinci."
            },
            scientificReview: {
              type: Type.STRING,
              description: "Fakta klinis, medis, khasiat dan tinjauan ilmiah penelitian."
            },
            careGuide: {
              type: Type.STRING,
              description: "Panduan detail dan langkah perawatan praktis lingkungan perkotaan."
            },
            visualSearchQuery: {
              type: Type.STRING,
              description: "Kata kunci spesifik untuk pencarian Pinterest tanaman ini secara estetis."
            }
          },
          required: ["id", "name", "scientificName", "family", "zone", "ecoProfile", "scientificReview", "careGuide", "visualSearchQuery"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("Respons teks kosong diterima dari model Gemini.");
    }

    const plantData = JSON.parse(jsonText.trim());

    // Validate GWS zone fallback
    const validZones = ['hidroponik', 'apotek_hidup', 'tanaman_hias'];
    if (!validZones.includes(plantData.zone)) {
      plantData.zone = 'apotek_hidup'; // fallback
    }

    // Force formatting consistency
    if (!plantData.id.startsWith('GWS-')) {
      plantData.id = `GWS-${Math.floor(1000 + Math.random() * 9000)}`;
    }

    return res.json(plantData);

  } catch (err: any) {
    console.error("Gemini GWS Protocol error: ", err);
    return res.status(500).json({
      error: "Gagal memproses protokol Tanaman-GWS via Gemini.",
      details: err.message || String(err)
    });
  }
});

// Configure Vite or serve static assets
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with dynamic Vite middleware...");
    const viteInstance = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(viteInstance.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Tanaman-GWS Server] running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap();
