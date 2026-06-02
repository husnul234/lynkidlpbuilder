import React from 'react';
import { Smartphone, Monitor, ChevronLeft, Download, MessageSquare, Sparkles, Code, Eye, Upload } from 'lucide-react';
import { useAppContext } from '../context';

export function TopBar() {
  const { setCurrentRoute, getFinalHtml, setCodeCopied } = useAppContext();

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 shrink-0 shadow-sm z-50">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setCurrentRoute("dashboard")}
          className="flex items-center gap-2 p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors"
        >
          <ChevronLeft size={18} />
          <div className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold text-xs">L</div>
          <span className="font-bold text-sm text-slate-800">Lynk Builder</span>
        </button>
        <div className="h-4 w-px bg-slate-300 mx-2"></div>
      </div>

      <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
        <button className="p-1.5 px-3 rounded-md bg-white shadow-sm text-blue-600"><Smartphone size={16} /></button>
        <button className="p-1.5 px-3 rounded-md text-slate-400 hover:text-slate-700"><Monitor size={16} /></button>
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200">
          <Eye size={14} /> Preview
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors mr-2">
          <Download size={14} /> Backup
        </button>
        <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-lg transition-colors shadow-sm">
          <Sparkles size={14} /> AI Generator
        </button>
      </div>
    </header>
  );
}
