import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header as instructed
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// API endpoint to analyze custom scenarios for kids 6-8 years old
app.post("/api/analyze", async (req, res) => {
  const { scenario } = req.body;

  if (!scenario || typeof scenario !== "string") {
    return res.status(400).json({ error: "Lütfen bir senaryo metni gönderin." });
  }

  if (!ai) {
    // If Gemini key is not configured, fall back to a high-quality local analysis
    // so the app never crashes and remains fully functional
    return res.json(getFallbackAnalysis(scenario));
  }

  try {
    const prompt = `Yapay Zekâ Dedektifleri sınıf içi eğitici oyunu için bu senaryoyu analiz et: "${scenario}". 
Öğrencilerimiz 6-8 yaşlarındadır. Yapay zekanın bu durumdaki kullanımının dürüstlük, etik, sorumluluk ve fayda açısından durumunu değerlendir.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `Sen 'BİLGE' adında, 6-8 yaşındaki ilkokul çocuklarına ve öğretmenlerine rehberlik eden sevimli, dost canlısı bir robot yardımcısın.
Görevin, gelen senaryoyu inceleyip çocukların anlayacağı çok sade, sevimli ve sıcak bir dille (Türkçe) analiz etmektir.
Açıklamalarda çocukları asla korkutma veya suçlama, dürüstlük ve sorumluluk değerlerini yumuşakça aşıla.
Mutlaka belirtilen JSON şemasına uyarak yanıt ver.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            kategori: {
              type: Type.STRING,
              description: "Senaryonun kategorisi: 'faydali' (eğer yapay zeka doğru/faydalı amaçla kullanıldıysa), 'yanlis' (kopya çekme, ödevi tamamen yaptırma, izinsiz kullanım vb. durumlar varsa), veya 'tartismali' (yapay zekanın fikir vermesi, sanat yapması gibi üzerinde tartışılması gereken durumlar varsa)",
            },
            aciklama: {
              type: Type.STRING,
              description: "Çocukların düzeyine uygun, en fazla 2-3 cümlelik çok sevimli, yüreklendirici Türkçe açıklama.",
            },
            mimik: {
              type: Type.STRING,
              description: "Bilge'nin yüz ifadesini gösteren emoji veya kısa sembol (örn: '🤖✨', '🤖🤔', '🤖⚠️', '🤖❤️')",
            },
            sorular: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Öğretmenin sınıfa yöneltebileceği, çocukları düşündüren ve etik değerleri (dürüstlük, çaba) sorgulatan tam 3 adet soru.",
            }
          },
          required: ["kategori", "aciklama", "mimik", "sorular"]
        }
      }
    });

    const text = response.text;
    if (text) {
      const parsed = JSON.parse(text);
      return res.json(parsed);
    } else {
      throw new Error("Gemini empty response text");
    }
  } catch (error) {
    console.error("Gemini analysis error:", error);
    // Return fallback if API fails or times out
    return res.json(getFallbackAnalysis(scenario));
  }
});

// High-quality local analyzer fallback for fallback execution
function getFallbackAnalysis(scenario: string) {
  const text = scenario.toLowerCase();
  
  // Basic keyword-based heuristic
  let kategori = "tartismali";
  let aciklama = "Harika bir senaryo! Yapay zekanın bu kullanımı üzerinde birlikte düşünmeliyiz. Teknoloji bize yol gösterebilir ama son kararı ve emeği her zaman biz vermeliyiz! 🌟";
  let mimik = "🤖🤔";
  let sorular = [
    "Sizce bu durumda bilgisayardan yardım almak dürüstçe bir davranış mıdır?",
    "Yapay zekayı tamamen kendi işimizi yaptırmak yerine nasıl bir yardımcı olarak kullanabiliriz?",
    "Bu durumdaki çocuğun yerinde olsaydınız, kendi emeğinizi korumak için ne yapardınız?"
  ];

  if (
    text.includes("kopya") || 
    text.includes("hırsız") || 
    text.includes("kandırma") || 
    text.includes("tamamen yaptı") || 
    text.includes("izinsiz") || 
    text.includes("kendim yapmadım") ||
    text.includes("yalan")
  ) {
    kategori = "yanlis";
    aciklama = "Dostum, burada dürüstlük ve sorumluluk değerlerimiz biraz unutulmuş gibi görünüyor. Yapay zekayı işimizi tamamen yaptırmak veya başkalarını şaşırtmak için kullanmak bizi geliştirmez! En güzel başarı, kendi emeğimizle kazandığımızdır. 💪";
    mimik = "🤖⚠️";
    sorular = [
      "Ödevimizi veya işimizi tamamen bir robota yaptırdığımızda gerçekten yeni bir şey öğrenmiş olur muyuz?",
      "Başkalarının emeğini kendi çalışmamız gibi göstermek arkadaşlarımızla olan güvenimizi nasıl etkiler?",
      "Bu senaryodaki davranışı daha dürüst ve sorumluluk sahibi bir hâle nasıl getirebiliriz?"
    ];
  } else if (
    text.includes("yardım ediyor") || 
    text.includes("önerdi") || 
    text.includes("buldu") || 
    text.includes("trafik") || 
    text.includes("hastane") || 
    text.includes("çeviri") ||
    text.includes("asistan") ||
    text.includes("düzenledi") ||
    text.includes("öğrenmek") ||
    text.includes("kolaylaştırdı")
  ) {
    kategori = "faydali";
    aciklama = "İşte bu harika bir teknoloji dostluğu! Yapay zeka burada insanlara yardım etmek, hayatı kolaylaştırmak ve güzel şeyler öğrenmek için kullanılmış. Doğru kullanıldığında teknolojinin gücü gerçekten muhteşem! 🚀";
    mimik = "🤖✨";
    sorular = [
      "Yapay zekanın buradaki yardımı insanların hayatını nasıl kolaylaştırmış?",
      "Siz günlük hayatınızda yapay zekayı başka hangi faydalı işler için kullanıyorsunuz?",
      "Yapay zekadan bu şekilde yardım alırken yine de nelere dikkat etmeliyiz?"
    ];
  }

  return { kategori, aciklama, mimik, sorular };
}

// Set up server listening and Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
