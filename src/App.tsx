import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Cpu,
  CloudSun,
  Sparkles,
  FileText,
  Calculator,
  HeartPulse,
  Palette,
  Languages,
  GraduationCap,
  Search,
  PenTool,
  Image as ImageIcon,
  Lightbulb,
  Megaphone,
  MessageSquare,
  RotateCcw,
  Check,
  X,
  ChevronRight,
  User,
  Award,
  Shield,
  Trophy,
  AlertTriangle,
  Bot,
  Compass,
  FilePlus,
  ArrowRight,
  HelpCircle,
  ThumbsUp
} from "lucide-react";
import { INITIAL_CARDS, BADGES } from "./cardsData";
import { DetectiveCard, CategoryType, Badge } from "./types";
import { BadgeRack } from "./components/BadgeRack";
import { Certificate } from "./components/Certificate";
import { CardCreator } from "./components/CardCreator";
import { TeacherGuide } from "./components/TeacherGuide";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // Load state from local storage or set defaults
  const [currentMode, setCurrentMode] = useState<6 | 7 | 8>(() => {
    const saved = localStorage.getItem("yz_detective_mode");
    return saved ? (parseInt(saved) as 6 | 7 | 8) : 6;
  });

  const [score, setScore] = useState<number>(() => {
    const saved = localStorage.getItem("yz_detective_score");
    return saved ? parseInt(saved) : 0;
  });

  const [activeCards, setActiveCards] = useState<DetectiveCard[]>(() => {
    const savedCustom = localStorage.getItem("yz_custom_cards");
    let cards = [...INITIAL_CARDS];
    if (savedCustom) {
      try {
        const parsed = JSON.parse(savedCustom);
        cards = [...cards, ...parsed];
      } catch (e) {
        console.error(e);
      }
    }
    return cards;
  });

  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"game" | "guide" | "creator" | "badges">("game");
  
  // Scoring state for current card
  const [answeredState, setAnsweredState] = useState<"idle" | "answered">("idle");
  const [userDecision, setUserDecision] = useState<CategoryType | null>(null);
  const [isCorrectDecision, setIsCorrectDecision] = useState<boolean>(false);
  const [rationaleClaimed, setRationaleClaimed] = useState<boolean>(false);
  const [respectClaimed, setRespectClaimed] = useState<boolean>(false);
  const [pointsEarnedThisTurn, setPointsEarnedThisTurn] = useState<number>(0);

  // Filter cards based on age mode
  const filteredCards = activeCards.filter((card) => card.ageLimit === currentMode);

  // Sync index if it overflows filtered deck
  useEffect(() => {
    setCurrentCardIndex(0);
    resetTurnState();
  }, [currentMode, activeCards.length]);

  // Persistent saving
  useEffect(() => {
    localStorage.setItem("yz_detective_mode", currentMode.toString());
  }, [currentMode]);

  useEffect(() => {
    localStorage.setItem("yz_detective_score", score.toString());
  }, [score]);

  const resetTurnState = () => {
    setAnsweredState("idle");
    setUserDecision(null);
    setIsCorrectDecision(false);
    setRationaleClaimed(false);
    setRespectClaimed(false);
    setPointsEarnedThisTurn(0);
  };

  const handleAddCardToDeck = (newCard: DetectiveCard) => {
    const updated = [...activeCards, newCard];
    setActiveCards(updated);
    
    // Save custom cards to local storage
    const customOnly = updated.filter(c => c.id.startsWith("custom-"));
    localStorage.setItem("yz_custom_cards", JSON.stringify(customOnly));
  };

  const handleAddExtraPoints = (points: number, reason: string) => {
    setScore((prev) => prev + points);
  };

  const handleDecision = (decision: CategoryType) => {
    if (answeredState === "answered") return;

    const currentCard = filteredCards[currentCardIndex];
    const isCorrect = currentCard.kategori === decision;
    
    setUserDecision(decision);
    setIsCorrectDecision(isCorrect);
    setAnsweredState("answered");

    let initialPoints = isCorrect ? 1 : 0;
    setPointsEarnedThisTurn(initialPoints);
    setScore((prev) => prev + initialPoints);
  };

  const claimRationaleReward = () => {
    if (rationaleClaimed) return;
    setRationaleClaimed(true);
    setPointsEarnedThisTurn((prev) => prev + 1);
    setScore((prev) => prev + 1);
  };

  const claimRespectReward = () => {
    if (respectClaimed) return;
    setRespectClaimed(true);
    setPointsEarnedThisTurn((prev) => prev + 1);
    setScore((prev) => prev + 1);
  };

  const handleNextCard = () => {
    if (currentCardIndex < filteredCards.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      setCurrentCardIndex(0); // loop deck
    }
    resetTurnState();
  };

  const handleResetGame = () => {
    if (confirm("Dedektif rozetlerini ve tüm puanlarını sıfırlamak istiyor musun?")) {
      setScore(0);
      setCurrentCardIndex(0);
      resetTurnState();
      localStorage.removeItem("yz_custom_cards");
      setActiveCards(INITIAL_CARDS);
    }
  };

  const currentLevelName = (() => {
    if (score >= 16) return "Usta Yapay Zekâ Dedektifi";
    if (score >= 11) return "Yapay Zekâ Uzmanı";
    if (score >= 6) return "Teknoloji Kaşifi";
    return "Genç Dedektif";
  })();

  const getUnlockedBadgeIds = () => {
    return BADGES.filter(b => score >= b.pointsNeeded).map(b => b.id);
  };

  const currentCard = filteredCards[currentCardIndex] || filteredCards[0];

  const renderCardIcon = (iconName: string) => {
    const size = 56;
    const className = "text-sky-500 animate-pulse-slow";
    switch (iconName) {
      case "BookOpen": return <BookOpen size={size} className={className} />;
      case "Cpu": return <Cpu size={size} className={className} />;
      case "CloudSun": return <CloudSun size={size} className={className} />;
      case "Sparkles": return <Sparkles size={size} className={className} />;
      case "FileText": return <FileText size={size} className={className} />;
      case "Calculator": return <Calculator size={size} className={className} />;
      case "HeartPulse": return <HeartPulse size={size} className={className} />;
      case "Palette": return <Palette size={size} className={className} />;
      case "Languages": return <Languages size={size} className={className} />;
      case "GraduationCap": return <GraduationCap size={size} className={className} />;
      case "Search": return <Search size={size} className={className} />;
      case "PenTool": return <PenTool size={size} className={className} />;
      case "Image": return <ImageIcon size={size} className={className} />;
      case "Lightbulb": return <Lightbulb size={size} className={className} />;
      case "Megaphone": return <Megaphone size={size} className={className} />;
      case "MessageSquare": return <MessageSquare size={size} className={className} />;
      default: return <Sparkles size={size} className={className} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-sky-200">
      
      {/* Visual Header / Banner */}
      <header className="bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-600 text-white shadow-lg relative overflow-hidden px-6 py-8" id="game-header">
        {/* Animated ambient background element */}
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-sky-400/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
              <div className="bg-white/10 p-2.5 rounded-2xl border border-white/20 animate-bounce">
                <Bot size={32} className="text-yellow-300" />
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Yapay Zekâ Dedektifleri</h1>
            </div>
            <p className="text-sm md:text-base text-sky-100 font-medium text-center md:text-left">
              6–8 Yaş Sorumluluk, Dürüstlük ve Etik Yapay Zekâ Eğitimi Oyunu
            </p>
          </div>

          {/* Interactive Score widget */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-5 py-3 rounded-3xl border border-white/20 shadow-inner">
            <div className="text-center">
              <span className="block text-[10px] text-sky-200 font-bold uppercase tracking-wider">Mevcut Seviyen</span>
              <span className="text-sm md:text-base font-bold text-yellow-300 flex items-center justify-center gap-1">
                <Trophy size={16} />
                {currentLevelName}
              </span>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <span className="block text-[10px] text-sky-200 font-bold uppercase tracking-wider">Toplam Puanın</span>
              <span className="text-xl md:text-2xl font-extrabold text-white">{score} AP</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Navigation Subbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm" id="main-navigation">
        <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto gap-2 py-3">
          <button
            onClick={() => setActiveTab("game")}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              activeTab === "game"
                ? "bg-sky-500 text-white shadow-md shadow-sky-100"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Compass size={16} />
            Dedektiflik Sahası (Oyun)
          </button>
          
          <button
            onClick={() => setActiveTab("guide")}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              activeTab === "guide"
                ? "bg-emerald-500 text-white shadow-md shadow-emerald-100"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <GraduationCap size={16} />
            Öğretmen & Veli Kılavuzu
          </button>

          <button
            onClick={() => setActiveTab("creator")}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              activeTab === "creator"
                ? "bg-purple-500 text-white shadow-md shadow-purple-100"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <FilePlus size={16} />
            Kendi Kartını Tasarla (Yapay Zeka)
          </button>

          <button
            onClick={() => setActiveTab("badges")}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              activeTab === "badges"
                ? "bg-amber-500 text-white shadow-md shadow-amber-100"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Award size={16} />
            Rozetler & Sertifika
          </button>
        </div>
      </nav>

      {/* Main Canvas Grid */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 gap-6 relative" id="game-canvas">
        <AnimatePresence mode="wait">
          {activeTab === "game" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Left Settings Sidebar - Age & Level selectors */}
              <div className="lg:col-span-3 flex flex-col gap-4">
                <div className="bg-white rounded-3xl p-5 shadow-md border border-slate-100">
                  <h3 className="font-sans font-bold text-sm text-slate-800 mb-3 flex items-center gap-2">
                    <Compass className="text-sky-500" size={16} />
                    Yaş Grubu Seç
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold mb-4">
                    Pedagojik düzeyi değiştirmek için yaş grubunu tıkla:
                  </p>

                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setCurrentMode(6)}
                      className={`w-full text-left p-3 rounded-2xl border-2 transition duration-200 cursor-pointer flex items-center gap-3 ${
                        currentMode === 6
                          ? "border-sky-500 bg-sky-50/50"
                          : "border-slate-100 hover:bg-slate-50"
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-600 font-extrabold flex items-center justify-center text-sm">
                        6
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">Genç Dedektif</span>
                        <span className="block text-[9px] text-slate-400 font-bold">Kolay / Görsel Ağırlıklı</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setCurrentMode(7)}
                      className={`w-full text-left p-3 rounded-2xl border-2 transition duration-200 cursor-pointer flex items-center gap-3 ${
                        currentMode === 7
                          ? "border-amber-500 bg-amber-50/50"
                          : "border-slate-100 hover:bg-slate-50"
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 font-extrabold flex items-center justify-center text-sm">
                        7
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">Teknoloji Kaşifi</span>
                        <span className="block text-[9px] text-slate-400 font-bold">Orta / Gerekçe Açıklamalı</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setCurrentMode(8)}
                      className={`w-full text-left p-3 rounded-2xl border-2 transition duration-200 cursor-pointer flex items-center gap-3 ${
                        currentMode === 8
                          ? "border-purple-500 bg-purple-50/50"
                          : "border-slate-100 hover:bg-slate-50"
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 font-extrabold flex items-center justify-center text-sm">
                        8
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">Yapay Zekâ Uzmanı</span>
                        <span className="block text-[9px] text-slate-400 font-bold">İleri / Tartışmalı Sorular</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Reset Progress Widget */}
                <div className="bg-slate-100/50 rounded-2xl p-4 border border-slate-200 text-center">
                  <p className="text-[10px] text-slate-500 font-bold mb-2">Dedektif İlerlemesini Sıfırla</p>
                  <button
                    onClick={handleResetGame}
                    className="inline-flex items-center gap-1 text-[10px] bg-white border border-slate-300 text-red-600 px-3 py-1.5 rounded-xl font-bold hover:bg-red-50 cursor-pointer shadow-sm transition"
                  >
                    <RotateCcw size={12} />
                    Skorları Sıfırla
                  </button>
                </div>
              </div>

              {/* Central Deck and Interaction Area */}
              <div className="lg:col-span-9 flex flex-col gap-6">
                {filteredCards.length === 0 ? (
                  <div className="bg-white rounded-3xl p-10 shadow-md text-center border-2 border-dashed border-slate-200">
                    <Bot size={48} className="text-slate-400 mx-auto mb-4 animate-bounce" />
                    <h4 className="font-bold text-slate-700 mb-2">Bu yaş grubu için henüz kart kalmadı!</h4>
                    <p className="text-xs text-slate-400 mb-6 font-semibold">
                      Kendi Yapay Zekâ kartlarını tasarlamak için üstteki "Kendi Kartını Tasarla" sekmesini kullanabilirsin!
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Active Detective Card View */}
                    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border-4 border-sky-100 relative overflow-hidden flex flex-col md:flex-row gap-6 items-center">
                      {/* Background branding subtle lines */}
                      <div className="absolute top-0 left-0 bg-sky-500 text-white text-[10px] font-extrabold px-4 py-1 rounded-br-2xl uppercase tracking-wider">
                        DURUM NO: {currentCardIndex + 1}/{filteredCards.length}
                      </div>

                      {/* Illustration Section (Left) */}
                      <div className="w-full md:w-1/3 flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-100 shadow-inner relative group min-h-[160px]">
                        {currentCard?.illustrationIcon ? renderCardIcon(currentCard.illustrationIcon) : <Sparkles />}
                        <span className="mt-4 text-[10px] uppercase font-bold text-slate-400 bg-white border border-slate-100 px-3 py-1 rounded-full shadow-sm">
                          {currentCard?.difficulty === "kolay" ? "🟢 KOLAY" : currentCard?.difficulty === "orta" ? "🟡 ORTA" : "🔴 İLERİ"}
                        </span>
                      </div>

                      {/* Scenario/Prompt Section (Right) */}
                      <div className="flex-grow w-full md:w-2/3 flex flex-col justify-between min-h-[180px]">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-[10px] uppercase tracking-wider font-extrabold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-md">
                              Olay İpucu
                            </span>
                          </div>
                          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 leading-snug tracking-tight mb-4">
                            "{currentCard?.scenario}"
                          </h2>
                        </div>

                        {/* Interaction Category Buttons (Tap placement) */}
                        {answeredState === "idle" && (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <button
                              onClick={() => handleDecision("faydali")}
                              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-2 border-emerald-300 rounded-2xl py-3 px-4 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm hover:shadow transition-all cursor-pointer"
                            >
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                              🟢 Faydalı Kullanım
                            </button>

                            <button
                              onClick={() => handleDecision("yanlis")}
                              className="bg-rose-50 hover:bg-rose-100 text-rose-800 border-2 border-rose-300 rounded-2xl py-3 px-4 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm hover:shadow transition-all cursor-pointer"
                            >
                              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
                              🔴 Yanlış Kullanım
                            </button>

                            {currentMode === 8 && (
                              <button
                                onClick={() => handleDecision("tartismali")}
                                className="bg-amber-50 hover:bg-amber-100 text-amber-800 border-2 border-amber-300 rounded-2xl py-3 px-4 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm hover:shadow transition-all cursor-pointer"
                              >
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping"></span>
                                🟡 Emin Değilim / Tartışalım
                              </button>
                            )}
                          </div>
                        )}

                        {/* Answer Feedback Display */}
                        {answeredState === "answered" && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={`p-4 rounded-2xl border-2 ${
                              isCorrectDecision
                                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                                : "bg-orange-50 border-orange-200 text-orange-900"
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-2 font-extrabold text-sm">
                              {isCorrectDecision ? (
                                <span className="flex items-center gap-1 text-emerald-600 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                                  <Check size={14} /> Doğru Kategori Yerleşimi! (+1 AP)
                                </span>
                              ) : (
                                <span className="flex items-center gap-1 text-orange-600 bg-orange-100 px-2.5 py-0.5 rounded-full">
                                  <AlertTriangle size={14} /> Farklı Bir Bakış Açısı! (+0 AP)
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-medium leading-relaxed mb-3">
                              <span className="font-extrabold">BİLGE'nin Analizi:</span> {currentCard?.explanation}
                            </p>

                            {/* Extra 3-point interactive claims */}
                            <div className="border-t border-slate-200/50 pt-3 flex flex-col md:flex-row gap-2">
                              {currentMode >= 7 && (
                                <button
                                  onClick={claimRationaleReward}
                                  disabled={rationaleClaimed}
                                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-bold text-[10px] border transition cursor-pointer ${
                                    rationaleClaimed
                                      ? "bg-slate-100 border-slate-200 text-slate-400"
                                      : "bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-800"
                                  }`}
                                >
                                  {rationaleClaimed ? "✓ Gerekçe Puanı Alındı!" : "💬 Gerekçemi Sözlü Açıkladım (+1 AP)"}
                                </button>
                              )}

                              <button
                                onClick={claimRespectReward}
                                disabled={respectClaimed}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-bold text-[10px] border transition cursor-pointer ${
                                  respectClaimed
                                    ? "bg-slate-100 border-slate-200 text-slate-400"
                                    : "bg-sky-100 hover:bg-sky-200 border-sky-300 text-sky-800"
                                }`}
                              >
                                {respectClaimed ? "✓ Dinleme Puanı Alındı!" : "🤝 Arkadaşımı Saygıyla Dinledim (+1 AP)"}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Teacher Guided Discussion Board (Below Card) */}
                    {answeredState === "answered" && currentCard?.questions && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-sky-50/40 rounded-3xl p-6 border border-sky-100"
                      >
                        <h3 className="font-sans font-bold text-sm text-sky-800 mb-3 flex items-center gap-2">
                          <MessageSquare size={16} className="text-sky-600 animate-bounce" />
                          Sınıf Arkadaşlarınla Tartış (Öğretmen Soruları)
                        </h3>
                        <p className="text-[11px] text-slate-500 mb-4 font-semibold">
                          Öğretmeniniz veya veliniz bu soruları sırayla sorabilir. Görüşlerini dürüstlük ve nezaket kurallarına göre açıklayabilirsin!
                        </p>

                        <div className="space-y-2">
                          {currentCard.questions.map((q, idx) => (
                            <div key={idx} className="flex gap-2 p-3 bg-white border border-slate-100 rounded-2xl shadow-sm text-xs font-semibold text-slate-700">
                              <span className="text-sky-500 font-bold">{idx + 1}.</span>
                              <span>{q}</span>
                            </div>
                          ))}
                        </div>

                        {/* Next Card Button */}
                        <div className="mt-6 flex justify-end">
                          <button
                            onClick={handleNextCard}
                            className="bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white rounded-2xl py-3 px-6 text-sm font-bold shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer"
                          >
                            <span>Sonraki Olay Kartı</span>
                            <ArrowRight size={16} />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === "guide" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <TeacherGuide onAddExtraPoints={handleAddExtraPoints} score={score} />
            </motion.div>
          )}

          {activeTab === "creator" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <CardCreator onAddCardToDeck={handleAddCardToDeck} />
            </motion.div>
          )}

          {activeTab === "badges" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex flex-col gap-6"
            >
              <BadgeRack score={score} unlockedBadgeIds={getUnlockedBadgeIds()} />
              <Certificate score={score} currentLevel={currentLevelName} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Playful Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-6 mt-12 border-t border-slate-800" id="game-footer">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div>
            <span className="font-sans font-bold text-sm text-slate-300 flex items-center justify-center md:justify-start gap-1">
              🕵️‍♂️ Yapay Zekâ Dedektifleri Akademisi
            </span>
            <p className="text-xs text-slate-500 mt-1">
              Bu uygulama çocukların teknoloji dürüstlüğü ve dijital sorumluluk bilincini geliştirmek amacıyla hazırlanmıştır.
            </p>
          </div>
          <div className="text-xs font-bold text-slate-500">
            © 2026 Yapay Zekâ Dedektifleri • Sorumlu Teknoloji Kullanımı Projesi
          </div>
        </div>
      </footer>

    </div>
  );
}
