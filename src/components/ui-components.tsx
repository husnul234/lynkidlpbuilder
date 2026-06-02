import React from 'react';
import { Check, Sparkles, RefreshCw, ChevronRight } from 'lucide-react';

export function StepDots({ current, onStep }: { current: number, onStep: (n: number) => void }) {
  const labels = ["Info Produk", "Strategi", "Desain"];
  return (
    <div className="flex items-center px-5 py-3">
      {[1, 2, 3].map((n, i) => (
        <React.Fragment key={n}>
          <button onClick={() => onStep(n)} className="flex flex-col items-center gap-1 group">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${
              current === n ? "bg-emerald-500 text-white shadow-lg scale-110" : 
              current > n ? "bg-emerald-900 text-emerald-400 hover:bg-emerald-800" : 
              "bg-slate-800 text-slate-500 hover:bg-slate-700"
            }`}>
              {current > n ? <Check size={12} /> : n}
            </div>
            <span className={`text-[9px] font-bold tracking-wide hidden sm:block ${current === n ? "text-emerald-400" : "text-slate-600"}`}>
              {labels[i]}
            </span>
          </button>
          {i < 2 && <div className={`flex-1 h-px mx-2 transition-all ${current > n ? "bg-emerald-800" : "bg-slate-800"}`} />}
        </React.Fragment>
      ))}
    </div>
  );
}

export const Field = ({ label, children, extra }: { label: string, children: React.ReactNode, extra?: React.ReactNode }) => (
  <div className="space-y-1.5 w-full">
    <div className="flex justify-between items-end">
      <label className="text-xs font-bold text-slate-400 ml-0.5">{label}</label>
      {extra}
    </div>
    {children}
  </div>
);

export const DarkInput = ({ value, onChange, placeholder }: { value: string, onChange: (val: string) => void, placeholder: string }) => (
  <input 
    value={value} 
    onChange={e => onChange(e.target.value)} 
    placeholder={placeholder}
    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm outline-none focus:border-emerald-600 transition-all" 
  />
);

export const DarkTextarea = ({ value, onChange, placeholder, rows = 4, onImprove, isImproving, onBlur }: { value: string, onChange: (val: string) => void, placeholder?: string, rows?: number, onImprove?: () => void, isImproving?: boolean, onBlur?: () => void }) => (
  <div className="relative w-full">
    <textarea 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      onBlur={onBlur} 
      placeholder={placeholder} 
      rows={rows}
      className="w-full px-3.5 py-2.5 pr-12 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm outline-none focus:border-emerald-600 transition-all resize-none block" 
    />
    {onImprove && (
      <button onClick={onImprove} disabled={isImproving || !value.trim()} title="Poles dengan AI"
        className="absolute top-2 right-2 p-1.5 bg-slate-800 text-emerald-400 rounded-lg hover:bg-emerald-800 disabled:opacity-50 transition-colors border border-slate-700 shadow-sm flex items-center justify-center">
        {isImproving ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
      </button>
    )}
  </div>
);

export const DarkSelect = ({ value, onChange, children }: { value: string, onChange: (val: string) => void, children: React.ReactNode }) => (
  <select 
    value={value} 
    onChange={e => onChange(e.target.value)} 
    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm outline-none focus:border-emerald-600 cursor-pointer transition-all appearance-none"
  >
    {children}
  </select>
);

export function BpSection({ title, accent = "slate", children }: { title: string, accent?: "emerald"|"red"|"blue"|"amber"|"violet"|"slate", children: React.ReactNode }) {
  const borders: any = { emerald:"border-emerald-100", red:"border-red-100", blue:"border-blue-100", amber:"border-amber-100", violet:"border-violet-100", slate:"border-slate-100" };
  const headers: any = { emerald:"bg-emerald-50 text-emerald-700", red:"bg-red-50 text-red-700", blue:"bg-blue-50 text-blue-700", amber:"bg-amber-50 text-amber-700", violet:"bg-violet-50 text-violet-700", slate:"bg-slate-50 text-slate-700" };
  return (
    <div className={`rounded-2xl border ${borders[accent] || borders.slate} overflow-hidden bg-white mb-4 shadow-sm`}>
      <div className={`px-4 py-2.5 text-xs font-black uppercase tracking-widest ${headers[accent] || "bg-slate-50 text-slate-600"}`}>{title}</div>
      <div className="p-4 space-y-2">{children}</div>
    </div>
  );
}

export function BpRow({ label, value, bold }: { label: string, value?: string, bold?: boolean }) {
  if (!value) return null;
  return (
    <div className="flex gap-2 items-start">
      <span className="text-xs text-slate-400 shrink-0 w-[90px] pt-[2px]">{label}</span>
      <span className={`text-sm leading-snug ${bold ? "font-bold text-slate-800" : "text-slate-600"}`}>{value}</span>
    </div>
  );
}

export const ToolItem = ({ icon: Icon, label, color = "text-slate-500", bg = "bg-slate-50", onClick }: { icon: any, label: string, color?: string, bg?: string, onClick?: () => void }) => (
  <button onClick={onClick} className="w-full flex items-center gap-3 p-3 mb-2.5 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-sm transition-all text-slate-700 active:scale-[0.98]">
    <div className={`p-1.5 rounded-lg ${bg}`}><Icon size={16} className={color} /></div>
    <span className="text-xs font-bold text-left leading-tight">{label}</span>
  </button>
);

export function SectionLabel({ icon: Icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center gap-2 pt-1 pb-0.5">
      <Icon size={14} style={{ color: "#34d399" }} />
      <span style={{ fontSize: "10px", fontWeight: 800, color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.08em" }}>{text}</span>
    </div>
  );
}

export function StepNav({ onNext, nextLabel, disabled }: { onNext: () => void, nextLabel: string, disabled?: boolean }) {
  return (
    <button 
      onClick={onNext} 
      disabled={disabled} 
      className="w-full py-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all active:scale-95" 
      style={{ background: "#065f46", color: "#d1fae5", opacity: disabled ? 0.4 : 1, cursor: disabled ? "not-allowed" : "pointer" }}
    >
      {nextLabel} <ChevronRight size={14} />
    </button>
  );
}
