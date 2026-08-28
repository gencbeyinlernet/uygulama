import React from "react";
import { Badge } from "../types";
import { BADGES } from "../cardsData";
import { Trophy, Shield, Award, Award as BadgeIcon, Star } from "lucide-react";
import { motion } from "motion/react";

interface BadgeRackProps {
  score: number;
  unlockedBadgeIds: string[];
}

export function BadgeRack({ score, unlockedBadgeIds }: BadgeRackProps) {
  const getIconComponent = (iconName: string, isUnlocked: boolean) => {
    const size = 32;
    const colorClass = isUnlocked ? "text-amber-500" : "text-slate-400 opacity-40";

    switch (iconName) {
      case "Trophy":
        return <Trophy size={size} className={colorClass} />;
      case "Shield":
        return <Shield size={size} className={colorClass} />;
      case "Award":
        return <Award size={size} className={colorClass} />;
      default:
        return <BadgeIcon size={size} className={colorClass} />;
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-sky-100" id="badge-rack">
      <div className="flex items-center gap-2 mb-4">
        <Star className="text-amber-500 animate-spin-slow fill-amber-300" size={24} />
        <h3 className="font-sans font-bold text-lg text-slate-800">Dedektif Rozetlerin</h3>
      </div>
      <p className="text-xs text-slate-500 mb-6 font-medium">
        Puan topladıkça yeni rozetlerin kilidini açabilirsin! Toplam Puanın: <span className="text-sky-600 font-bold text-sm bg-sky-50 px-2 py-0.5 rounded-full">{score} AP</span>
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {BADGES.map((badge: Badge) => {
          const isUnlocked = unlockedBadgeIds.includes(badge.id) || score >= badge.pointsNeeded;
          return (
            <motion.div
              key={badge.id}
              whileHover={{ scale: isUnlocked ? 1.05 : 1 }}
              className={`relative flex flex-col items-center text-center p-4 rounded-2xl border-2 transition-all duration-300 ${
                isUnlocked
                  ? "bg-amber-50/50 border-amber-300 shadow-md shadow-amber-100/50"
                  : "bg-slate-50/50 border-slate-200"
              }`}
            >
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 ${
                  isUnlocked ? "bg-amber-100/80 animate-pulse-slow" : "bg-slate-200"
                }`}
              >
                {getIconComponent(badge.icon, isUnlocked)}
              </div>
              <h4 className={`font-bold text-sm leading-tight ${isUnlocked ? "text-amber-900" : "text-slate-400"}`}>
                {badge.title}
              </h4>
              <p className={`text-[10px] mt-1 leading-normal ${isUnlocked ? "text-amber-700 font-medium" : "text-slate-400"}`}>
                {isUnlocked ? badge.description : `${badge.pointsNeeded} Puan Gerekli`}
              </p>
              {isUnlocked && (
                <div className="absolute top-1 right-1 bg-amber-500 text-white rounded-full p-0.5 text-[8px] font-bold">
                  ✓
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
