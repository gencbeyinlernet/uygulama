import React, { useState } from "react";
import { Compass, Sparkles, BookOpen, User, Plus, Check, Award, GraduationCap, Heart, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

interface TeacherGuideProps {
  onAddExtraPoints: (points: number, reason: string) => void;
  score: number;
}

export function TeacherGuide({ onAddExtraPoints, score }: TeacherGuideProps) {
  const [studentName, setStudentName] = useState("");
  const [customReason, setCustomReason] = useState("");

  const handleReward = (points: number, reason: string) => {
    onAddExtraPoints(points, reason);
    alert(`🎉 Harika! "${reason}" gerekçesiyle sınıfa +${points} dedektif puanı eklendi!`);
  };

  const handleCustomReward = () => {
    if (!studentName.trim() || !customReason.trim()) return;
    const desc = `${studentName} - ${customReason}`;
    onAddExtraPoints(1, desc);
    alert(`🎉 Tebrikler! ${studentName} adlı öğrencimize "${customReason}" için +1 puan eklendi!`);
    setStudentName("");
    setCustomReason("");
  };

  const evalQuestions = [
    {
      q: "Yapay zekâ nedir?",
      hint: "Yapay zeka, bilgisayarların ve robotların bizim gibi öğrenmesini, düşünmesini ve karar vermesini sağlayan akıllı sistemlerdir."
    },
    {
      q: "Yapay zekâ bize günlük hayatta nasıl yardımcı olabilir?",
      hint: "Hava durumunu tahmin ederek, aradığımız kayıp eşyaları bularak, dilleri çevirerek veya öğrenme koçu olarak yardım edebilir."
    },
    {
      q: "Yapay zekâyı kullanırken hangi dürüstlük kurallarına dikkat etmeliyiz?",
      hint: "Ödevlerimizi tamamen ona yaptırmamalıyız, onun ürettiği şeyleri kendimiz yapmış gibi göstermemeliyiz, başkalarını kandırmak için kullanmamalıyız."
    },
    {
      q: "Yardım almak ile tamamen yaptırmak arasında nasıl bir fark vardır?",
      hint: "Yardım almak bizi geliştirir ve öğretir. Tamamen yaptırmak ise tembelliğe yol açar, yeni bir bilgi öğrenmemizi engeller."
    }
  ];

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-emerald-100 flex flex-col gap-6" id="teacher-companion">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <GraduationCap className="text-emerald-600 animate-pulse" size={26} />
          <h3 className="font-sans font-bold text-xl text-slate-800">Öğretmen & Veli Kılavuzu</h3>
        </div>
        <p className="text-xs text-slate-500 font-medium">
          Sınıf içi akıllı tahta uygulamaları ve evde eğitim için pedagojik destek modülü.
        </p>
      </div>

      {/* Interactive Classroom Rewards */}
      <div className="bg-emerald-50/40 border border-emerald-200 rounded-2xl p-4">
        <h4 className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Award size={14} className="text-emerald-600" />
          Sınıf İçi Etkileşim ve Ödüllendirme
        </h4>
        <p className="text-[11px] text-slate-600 mb-4 font-medium leading-relaxed">
          Öğrencileriniz sınıfta karar gerekçelerini açıklarken dürüstlüğü ve nezaketi teşvik etmek amacıyla bu hızlı butonları kullanarak canlı oyun skoruna puan ekleyin:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
          <button
            onClick={() => handleReward(1, "Doğru Gerekçe Açıklama")}
            className="flex items-center justify-between text-left px-3 py-2 bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl transition duration-200 text-[11px] text-slate-700 font-bold shadow-sm cursor-pointer"
          >
            <span>💬 Harika Akıl Yürütme ve Gerekçe</span>
            <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-md text-[9px]">+1 AP</span>
          </button>
          <button
            onClick={() => handleReward(1, "Arkadaşının Fikrine Saygı Gösterme")}
            className="flex items-center justify-between text-left px-3 py-2 bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl transition duration-200 text-[11px] text-slate-700 font-bold shadow-sm cursor-pointer"
          >
            <span>🤝 Arkadaşının Görüşünü Saygıyla Dinleme</span>
            <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-md text-[9px]">+1 AP</span>
          </button>
          <button
            onClick={() => handleReward(1, "Dürüstlük ve Etik Farkındalık")}
            className="flex items-center justify-between text-left px-3 py-2 bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl transition duration-200 text-[11px] text-slate-700 font-bold shadow-sm cursor-pointer"
          >
            <span>💎 Dürüstlük Değerine Vurgu Yapma</span>
            <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-md text-[9px]">+1 AP</span>
          </button>
          <button
            onClick={() => handleReward(1, "Sorumluluk Bilinci")}
            className="flex items-center justify-between text-left px-3 py-2 bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl transition duration-200 text-[11px] text-slate-700 font-bold shadow-sm cursor-pointer"
          >
            <span>🎒 Kendi Emeğini ve Sorumluluğunu Savunma</span>
            <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-md text-[9px]">+1 AP</span>
          </button>
        </div>

        {/* Custom student prize */}
        <div className="border-t border-emerald-200/60 pt-3">
          <span className="block text-[10px] font-bold text-slate-600 mb-2 uppercase">Öğrenciye Özel Ödül Ver</span>
          <div className="flex flex-col md:flex-row gap-2">
            <input
              type="text"
              placeholder="Öğrenci Adı (Örn: Ada)"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-emerald-500 text-slate-700 font-medium"
            />
            <input
              type="text"
              placeholder="Gerekçe (Örn: Çok dürüst davrandı)"
              value={customReason}
              onChange={(e) => setCustomReason(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-emerald-500 text-slate-700 font-medium"
            />
            <button
              onClick={handleCustomReward}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl cursor-pointer shadow-sm"
            >
              Gönder
            </button>
          </div>
        </div>
      </div>

      {/* Pedagojik Öneriler */}
      <div className="flex flex-col gap-3">
        <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Compass size={14} className="text-sky-500" />
          Yaşa Göre Pedagojik Uygulama Önerileri
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 bg-sky-50/40 rounded-xl border border-sky-100">
            <span className="text-[10px] font-extrabold text-sky-700 uppercase tracking-wider block mb-1">
              🟢 Kolay Sürüm (6 Yaş)
            </span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              Öğretmen kartları yüksek sesle okur. Çocuklar dev kategori kutularına yerleştirir. Doğru yerleşimlerle dürüstlük vurgusu yapılır.
            </p>
          </div>
          <div className="p-3 bg-amber-50/40 rounded-xl border border-amber-100">
            <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-wider block mb-1">
              🟡 Orta Düzey (7 Yaş)
            </span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              Öğrenciler kartları sırayla okur. Seçtikleri kararın nedenini tek cümleyle açıkladıktan sonra dürüstlük kriterlerini değerlendirirler.
            </p>
          </div>
          <div className="p-3 bg-purple-50/40 rounded-xl border border-purple-100">
            <span className="text-[10px] font-extrabold text-purple-700 uppercase tracking-wider block mb-1">
              🟣 İleri Sürüm (8 Yaş)
            </span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              Kendi kart senaryolarını tasarlarlar. Özellikle hikaye yazımı, resim çizimi gibi 'tartışmalı' alanlarda ortak emeği tartışırlar.
            </p>
          </div>
        </div>
      </div>

      {/* Değerlendirme Soruları ve Cevap Anahtarları */}
      <div>
        <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <HelpCircle size={14} className="text-emerald-500" />
          Sınıf İçi Değerlendirme & Soru Çemberi
        </h4>
        <div className="space-y-3">
          {evalQuestions.map((item, idx) => (
            <div key={idx} className="border border-slate-100 rounded-xl p-3 bg-slate-50/30">
              <span className="block text-xs font-bold text-slate-800 mb-1">
                {idx + 1}. {item.q}
              </span>
              <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                💡 <span className="text-emerald-700">Öğretmen İpucu / Cevap:</span> {item.hint}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
