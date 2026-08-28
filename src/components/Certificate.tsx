import React, { useRef, useState } from "react";
import { Award, Printer, User, Sparkles, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface CertificateProps {
  score: number;
  currentLevel: string;
}

export function Certificate({ score, currentLevel }: CertificateProps) {
  const [studentName, setStudentName] = useState("");
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = printRef.current?.innerHTML;
    const originalContent = document.body.innerHTML;

    if (printContent) {
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Yapay Zekâ Dedektifi Sertifikası</title>
              <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
              <style>
                @media print {
                  body { margin: 0; padding: 20px; }
                  .no-print { display: none; }
                }
                body {
                  font-family: 'Inter', system-ui, sans-serif;
                }
              </style>
            </head>
            <body class="bg-white flex items-center justify-center p-8">
              <div class="border-8 border-double border-sky-600 p-8 rounded-3xl max-w-4xl w-full bg-sky-50/20 text-center relative overflow-hidden" style="border-width: 12px;">
                ${printContent}
              </div>
              <script>
                window.onload = function() {
                  window.print();
                  window.close();
                }
              </script>
            </body>
          </html>
        `);
        printWindow.document.close();
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-sky-100" id="certificate-generator">
      <div className="flex items-center gap-2 mb-4">
        <Award className="text-sky-600 animate-pulse" size={24} />
        <h3 className="font-sans font-bold text-lg text-slate-800">Dedektif Sertifikası</h3>
      </div>
      <p className="text-xs text-slate-500 mb-6 font-medium">
        Usta dedektiflerimiz için bir başarı belgesi! Öğrencinin adını yazıp yazdırabilirsin.
      </p>

      <div className="flex flex-col gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-2">Öğrenci veya Sınıf Adı:</label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Örn: Burak Turgut veya 2-A Sınıfı"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border-2 border-slate-200 focus:outline-none focus:border-sky-500 text-slate-700 font-medium"
            />
          </div>
        </div>

        <button
          onClick={handlePrint}
          disabled={!studentName.trim()}
          className={`flex items-center justify-center gap-2 w-full py-3 rounded-2xl font-bold text-sm shadow-md transition-all duration-300 ${
            studentName.trim()
              ? "bg-gradient-to-r from-sky-500 to-sky-600 text-white hover:from-sky-600 hover:to-sky-700 cursor-pointer"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          <Printer size={18} />
          Sertifikayı Yazdır / PDF Kaydet
        </button>
      </div>

      {/* Preview Container */}
      <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-1 bg-sky-500 text-white text-[9px] font-bold rounded-bl-xl uppercase tracking-wider">
          Önizleme
        </div>

        <div
          ref={printRef}
          className="border-4 border-double border-sky-500 p-6 rounded-xl bg-white text-center relative overflow-hidden"
          style={{ borderWidth: "6px" }}
        >
          {/* Certificate Background Elements (Not displayed in print natively but good for preview) */}
          <div className="absolute -left-10 -top-10 w-32 h-32 bg-sky-100 rounded-full opacity-30 pointer-events-none"></div>
          <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-sky-100 rounded-full opacity-30 pointer-events-none"></div>

          <div className="flex justify-center mb-2">
            <ShieldCheck size={48} className="text-sky-600" />
          </div>

          <h2 className="text-sky-800 text-xl font-extrabold uppercase tracking-widest font-sans mb-1">
            BAŞARI SERTİFİKASI
          </h2>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-4">
            YAPAY ZEKA DEDEKTİFLERİ AKADEMİSİ
          </p>

          <p className="text-[11px] text-slate-500 italic mb-1">Bu belge, üstün gayret ve etik değerlere bağlılığıyla</p>
          
          <h3 className="text-lg font-bold text-slate-800 border-b border-sky-200 inline-block min-w-[200px] pb-1 mb-2">
            {studentName || "...................................................."}
          </h3>

          <p className="text-[11px] text-slate-500 italic mb-4">isimli teknoloji kaşifine takdim edilmiştir.</p>

          <p className="text-[12px] text-slate-700 font-medium px-4 leading-relaxed mb-6">
            Yapay zekanın faydalı, doğru ve etik kullanım alanlarını başarıyla analiz ederek, sorumluluk, dürüstlük ve dijital vatandaşlık ilkelerini benimseyip birer 
            <span className="text-sky-600 font-bold"> {currentLevel || "Genç Dedektif"}</span> olduğunu kanıtlamıştır!
          </p>

          <div className="flex justify-between items-end mt-4 px-4">
            <div className="text-left">
              <p className="text-[9px] text-slate-400 font-bold">AKADEMİ PUANI</p>
              <p className="text-sm font-extrabold text-amber-500">{score} AP / Yıldız</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-slate-400 font-bold">BAŞ DEDEKTİF BİLGE</p>
              <div className="inline-block border-t border-slate-300 min-w-[80px] text-center mt-1">
                <span className="text-[10px] font-bold text-slate-700">🤖 Bilge</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
