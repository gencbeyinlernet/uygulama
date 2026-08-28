import React, { useState } from "react";
import { Plus, Search, Sparkles, Bot, AlertTriangle, AlertCircle, HelpCircle, ArrowRight } from "lucide-react";
import { UserScenario, CategoryType, DetectiveCard } from "../types";
import { motion } from "motion/react";

interface CardCreatorProps {
  onAddCardToDeck: (card: DetectiveCard) => void;
}

export function CardCreator({ onAddCardToDeck }: CardCreatorProps) {
  const [scenarioText, setScenarioText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleAnalyze = async () => {
    if (!scenarioText.trim()) return;
    setIsLoading(true);
    setErrorMessage("");
    setAnalysisResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ scenario: scenarioText }),
      });

      if (!response.ok) {
        throw new Error("Sunucu analiz yaparken bir hata ile karşılaştı.");
      }

      const data = await response.json();
      setAnalysisResult(data);
    } catch (err: any) {
      setErrorMessage(err.message || "Bir bağlantı hatası oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddCard = () => {
    if (!analysisResult) return;

    const newCard: DetectiveCard = {
      id: `custom-${Date.now()}`,
      scenario: scenarioText,
      kategori: analysisResult.kategori as CategoryType,
      explanation: analysisResult.aciklama,
      questions: analysisResult.sorular || [
        "Bu durum hakkında sen ne düşünüyorsun?",
        "Doğru ve dürüst davranılmış mı?",
        "Burada yapay zekanın katkısı nedir?"
      ],
      illustrationIcon: analysisResult.kategori === "faydali" ? "Sparkles" : analysisResult.kategori === "yanlis" ? "AlertOctagon" : "Lightbulb",
      ageLimit: 8,
      difficulty: "ileri"
    };

    onAddCardToDeck(newCard);
    
    // Reset state
    setScenarioText("");
    setAnalysisResult(null);
    alert("🌟 Tebrikler! Tasarladığın yeni dedektif kartı oyun destesine eklendi! Şimdi bu kartı çözebilirsin.");
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-purple-100" id="card-creator">
      <div className="flex items-center gap-2 mb-4">
        <Bot className="text-purple-600 animate-bounce" size={24} />
        <h3 className="font-sans font-bold text-lg text-slate-800">Kendi Dedektif Kartını Tasarla</h3>
      </div>
      <p className="text-xs text-slate-500 mb-6 font-medium">
        Yapay zekanın kullanıldığı bir durum yaz. Dost robotumuz <span className="font-bold text-purple-600">BİLGE</span> durumu analiz edecek, sana yeni bir dedektif kartı hazırlayacak!
      </p>

      <div className="flex flex-col gap-4">
        <div>
          <textarea
            placeholder="Örn: Yapay zekaya ödevimdeki şiiri yazdırdım ama altına kendi ismimi yazdım..."
            value={scenarioText}
            onChange={(e) => setScenarioText(e.target.value)}
            maxLength={180}
            rows={3}
            className="w-full p-4 text-sm rounded-2xl border-2 border-slate-200 focus:outline-none focus:border-purple-500 text-slate-700 font-medium"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-bold px-1 mt-1">
            <span>Maksimum 180 karakter</span>
            <span>{scenarioText.length}/180</span>
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={isLoading || !scenarioText.trim()}
          className={`flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm shadow-md transition-all duration-300 ${
            isLoading || !scenarioText.trim()
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700 cursor-pointer"
          }`}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              BİLGE Büyüteciyle İpuçlarını Topluyor...
            </span>
          ) : (
            <>
              <Sparkles size={16} />
              BİLGE'ye Sor ve Analiz Et
            </>
          )}
        </button>

        {errorMessage && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-medium">
            <AlertCircle size={16} />
            <span>{errorMessage}</span>
          </div>
        )}

        {analysisResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 border-2 border-purple-200 rounded-2xl bg-purple-50/30"
          >
            <div className="flex items-center justify-between mb-3 border-b border-purple-100 pb-2">
              <span className="text-[10px] uppercase font-extrabold text-purple-600 tracking-wider">
                Yapay Zekâ Analiz Raporu
              </span>
              <span className="text-2xl" title="Bilge'nin yüz ifadesi">
                {analysisResult.mimik || "🤖✨"}
              </span>
            </div>

            {/* Category Tag */}
            <div className="flex items-center gap-2 mb-3">
              {analysisResult.kategori === "faydali" && (
                <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  🟢 Faydalı Kullanım
                </span>
              )}
              {analysisResult.kategori === "yanlis" && (
                <span className="bg-rose-100 text-rose-800 border border-rose-300 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  🔴 Yanlış Kullanım
                </span>
              )}
              {analysisResult.kategori === "tartismali" && (
                <span className="bg-amber-100 text-amber-800 border border-amber-300 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  🟡 Emin Değilim / Tartışalım
                </span>
              )}
            </div>

            {/* Explanation */}
            <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-purple-100 mb-4">
              {analysisResult.aciklama}
            </p>

            {/* Generated Discussion Questions */}
            {analysisResult.sorular && analysisResult.sorular.length > 0 && (
              <div className="mb-4">
                <span className="block text-[10px] font-extrabold text-slate-500 uppercase mb-2 flex items-center gap-1">
                  <HelpCircle size={12} className="text-purple-500" />
                  Sınıf İçi Tartışma Soruları
                </span>
                <ul className="space-y-1 text-[11px] text-slate-600 font-medium bg-purple-50/50 p-2.5 rounded-xl border border-purple-100">
                  {analysisResult.sorular.map((q: string, idx: number) => (
                    <li key={idx} className="flex gap-1.5">
                      <span className="text-purple-600 font-bold">{idx + 1}.</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action to Add to Active Deck */}
            <button
              onClick={handleAddCard}
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              <span>Kartı Oyuna Ekle</span>
              <ArrowRight size={14} />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
