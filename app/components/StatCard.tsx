"use client";

interface StatProps {
  label: string;
  value: number | string;
  color: "blue" | "green" | "red" | "yellow";
}

export default function StatCard({ label, value, color }: StatProps) {
  const colors = {
    blue: "text-blue-500 border-blue-500/20 bg-blue-500/5",
    green: "text-green-500 border-green-500/20 bg-green-500/5",
    red: "text-red-500 border-red-500/20 bg-red-500/5",
    yellow: "text-yellow-500 border-yellow-500/20 bg-yellow-500/5",
  };

  return (
    <div className={`p-8 rounded-[2rem] border transition-all hover:scale-[1.02] ${colors[color]}`}>
      <p className="text-[10px] font-black tracking-[0.2em] uppercase opacity-70 mb-3">{label}</p>
      <h3 className="text-5xl font-black italic tracking-tighter">{value}</h3>
    </div>
  );
}