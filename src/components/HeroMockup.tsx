import FotoPgEsquerda from "@/assets/foto-pg-esquerda.svg";
import { BarChart3, Bell } from "lucide-react";

export function HeroMockup() {
  const floatingBadges = [
    { name: "React", color: "#61DAFB", pos: "top-[8%] left-[-6%]" },
    { name: "Next.js", color: "#aaaaaa", pos: "top-[-4%] right-[18%]" },
    { name: "TypeScript", color: "#3178C6", pos: "top-[38%] left-[-12%]" },
    { name: "NestJS", color: "#E0234E", pos: "top-[22%] right-[-8%]" },
    { name: "Docker", color: "#2496ED", pos: "bottom-[12%] right-[-4%]" },
    { name: "React Native", color: "#4169E1", pos: "bottom-[20%] left-[-20%]" },
    { name: "PostgreSQL", color: "#4169E1", pos: "bottom-[-4%] left-[30%]" },
  ];

  return (
    <div
      className="relative w-full max-w-[500px] mx-auto"
      style={{ aspectRatio: "1/1.05" }}
    >
      <img src={FotoPgEsquerda} />
      {/* Phone mockup */}
      <div className="absolute bottom-0 left-0 w-[36%] rounded-2xl border border-white/[0.09] bg-[#0c0c0c] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
        <div className="flex justify-between items-center px-3 py-1.5 bg-[#111111]">
          <span className="text-[8px] text-white/30 font-mono">9:41</span>
          <div className="flex gap-0.5 items-center">
            <div className="w-1.5 h-1 rounded-sm bg-white/20" />
            <div className="w-1 h-1 rounded-full bg-white/20" />
          </div>
        </div>
        <div className="p-2.5 space-y-2">
          <div className="space-y-1">
            <div className="h-2.5 w-2/3 rounded bg-white/10" />
            <div className="h-1.5 w-full rounded bg-white/[0.05]" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-11 rounded-lg bg-indigo-500/[0.15] border border-indigo-500/20 flex items-center justify-center">
              <BarChart3 size={12} className="text-indigo-400" />
            </div>
            <div className="h-11 rounded-lg bg-purple-500/[0.15] border border-purple-500/20 flex items-center justify-center">
              <Bell size={12} className="text-purple-400" />
            </div>
          </div>
          {[0, 1].map((i) => (
            <div
              key={i}
              className="flex gap-2 p-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05]"
            >
              <div className="w-5 h-5 rounded-full bg-indigo-500/30 flex-shrink-0" />
              <div className="flex-1 space-y-1">
                <div className="h-1.5 w-full rounded bg-white/[0.08]" />
                <div className="h-1.5 w-3/4 rounded bg-white/[0.05]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {floatingBadges.map((badge) => (
        <div
          key={badge.name}
          className={`absolute ${badge.pos} px-2.5 py-1 rounded-full border border-white/[0.08] bg-[#0c0c0c]/80 backdrop-blur-sm text-[10px] font-mono flex items-center gap-1.5 shadow-lg`}
        >
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: badge.color }}
          />
          <span className="text-white/70">{badge.name}</span>
        </div>
      ))}

      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
