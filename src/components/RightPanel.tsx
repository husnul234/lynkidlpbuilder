import React from 'react';
import { Type, Palette, Trash2, X, Trash } from 'lucide-react';
import { useAppContext } from '../context';
import { FIELD_LABELS } from '../constants';

export function RightPanel() {
  const {
    selectedBlockId, setSelectedBlockId, pageBlocks, setPageBlocks, setIsBuilderMode, setViewTab
  } = useAppContext();

  const activeBlock = selectedBlockId ? pageBlocks.find((b:any) => b.id === selectedBlockId) : null;

  const updateContent = (key: string, val: string) => {
    setPageBlocks((prev: any) => prev.map((b:any) => b.id === selectedBlockId ? { ...b, content: { ...b.content, [key]: val } } : b));
  };
  const updateStyle = (key: string, val: string) => {
    setPageBlocks((prev: any) => prev.map((b:any) => b.id === selectedBlockId ? { ...b, styles: { ...b.styles, [key]: val } } : b));
  };
  const updateArray = (arrKey: string, i: number, field: string|null, val: string) => {
    setPageBlocks((prev: any) => prev.map((b:any) => {
      if (b.id !== selectedBlockId) return b;
      const nArr = [...b.content[arrKey]];
      if (field) { nArr[i] = { ...nArr[i], [field]: val }; } else { nArr[i] = val; }
      return { ...b, content: { ...b.content, [arrKey]: nArr } };
    }));
  };
  const addArrayItem = (arrKey: string) => {
    setPageBlocks((prev: any) => prev.map((b:any) => {
      if (b.id !== selectedBlockId) return b;
      const nArr = [...b.content[arrKey]];
      let ni: any = '';
      if (nArr.length > 0 && typeof nArr[0] === 'object') { ni = {}; Object.keys(nArr[0]).forEach(k => ni[k] = ''); }
      nArr.push(ni);
      return { ...b, content: { ...b.content, [arrKey]: nArr } };
    }));
  };
  const removeArrayItem = (arrKey: string, index: number) => {
    setPageBlocks((prev: any) => prev.map((b:any) => b.id === selectedBlockId ? { ...b, content: { ...b.content, [arrKey]: b.content[arrKey].filter((_:any, i:number) => i !== index) } } : b));
  };

  const deleteBlock = (id: string) => {
    setPageBlocks((prev: any) => prev.filter((b: any) => b.id !== id));
    if (selectedBlockId === id) setSelectedBlockId(null);
  };

  if (!activeBlock) {
    return (
      <aside className="w-[320px] bg-white border-l border-slate-200 shrink-0 z-20 shadow-[-5px_0_20px_-10px_rgba(0,0,0,0.05)] flex items-center justify-center p-6 text-center">
        <div className="space-y-3">
          <div className="w-12 h-12 bg-slate-50 rounded-2xl mx-auto flex items-center justify-center border border-slate-100">
            <Palette className="text-slate-300" size={24} />
          </div>
          <p className="text-xs font-bold text-slate-400">Pilih blok di kanvas untuk mulai mengedit</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-[320px] bg-white border-l border-slate-200 shrink-0 z-20 shadow-[-5px_0_20px_-10px_rgba(0,0,0,0.05)] flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-slate-100">
        <span className="font-bold text-slate-800 tracking-tight">Pengaturan</span>
        <button onClick={() => setSelectedBlockId(null)} className="p-1 text-slate-400 hover:bg-slate-100 rounded-md transition-colors"><X size={16} /></button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase text-blue-600 flex items-center gap-1.5"><Type size={12} /> ISI KONTEN</h3>
          {Object.keys(activeBlock.content).map(key => {
            if (key === 'items') {
              return (
                <div key={key} className="space-y-3 border-t border-slate-100 pt-3">
                  <label className="text-[10px] font-black uppercase text-slate-400 block">Daftar Item</label>
                  <div className="space-y-2">
                  {activeBlock.content.items.map((item:any, i:number) => (
                    <div key={i} className="flex gap-2 p-3 border border-slate-200 rounded-xl bg-slate-50 relative group">
                      {typeof item === 'object' ? (
                        <div className="flex-1 space-y-3">
                          {Object.keys(item).map(k => (
                            <div key={k} className="flex flex-col gap-1.5">
                              <span className="text-[10px] font-bold text-slate-500 uppercase">{FIELD_LABELS[k] || k}</span>
                              <input value={item[k] || ''} onChange={e => updateArray('items', i, k, e.target.value)} className="w-full text-xs p-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 bg-white shadow-sm" />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <input value={item || ''} onChange={e => updateArray('items', i, null, e.target.value)} className="w-full text-xs p-2.5 border border-slate-200 rounded-lg outline-none focus:border-blue-500 flex-1 bg-white shadow-sm" />
                      )}
                      <button onClick={() => removeArrayItem('items', i)} className="absolute -top-2 -right-2 bg-white text-red-500 p-1.5 rounded-full opacity-0 group-hover:opacity-100 shadow-sm border border-slate-200 hover:bg-red-50 transition-all"><Trash size={12}/></button>
                    </div>
                  ))}
                  </div>
                  <button onClick={() => addArrayItem('items')} className="w-full py-2.5 text-[11px] font-bold text-blue-600 bg-blue-50/50 hover:bg-blue-50 border border-transparent hover:border-blue-200 rounded-xl transition-all">+ Tambah Item</button>
                </div>
              );
            }
            const isTextArea = ['text', 'subheadline', 'intro', 'quote', 'html', 'desc'].includes(key);
            return (
              <div key={key} className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase uppercase">{FIELD_LABELS[key] || key}</label>
                {isTextArea ? <textarea rows={4} value={activeBlock.content[key] || ''} onChange={e => updateContent(key, e.target.value)} className="w-full text-xs p-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 transition-all outline-none resize-none shadow-sm" /> : <input type="text" value={activeBlock.content[key] || ''} onChange={e => updateContent(key, e.target.value)} className="w-full text-xs p-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 transition-all outline-none shadow-sm" />}
              </div>
            );
          })}
        </div>

        <div className="w-full h-px bg-slate-100 my-6" />

        <div className="space-y-5">
           <h3 className="text-[10px] font-black uppercase text-blue-600 flex items-center gap-1.5"><Palette size={12} /> TAMPILAN VISUAL</h3>
           <div className="space-y-2">
             <label className="text-[10px] font-bold text-slate-500 block uppercase">Warna Latar (Background)</label>
             <div className="flex flex-wrap gap-2">
               {["#ffffff", "#2563eb", "#f8fafc", "#f3f4f6", "#e0e7ff", "#1e293b", "#0f172a", "transparent"].map(c => (
                 <button key={c} onClick={() => updateStyle('bg', c)} className={`w-8 h-8 rounded-lg border shadow-sm transition-transform ${activeBlock?.styles?.bg === c ? 'ring-2 ring-blue-500 ring-offset-2 scale-110' : 'border-slate-300'}`} style={{ backgroundColor: c === 'transparent' ? '#f1f5f9' : c, backgroundImage: c === 'transparent' ? 'linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc), linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc)' : 'none', backgroundSize: '8px 8px', backgroundPosition: '0 0, 4px 4px' }} title={c} />
               ))}
             </div>
           </div>
           
           <div className="space-y-2">
             <label className="text-[10px] font-bold text-slate-500 block uppercase">Perataan Teks (Align)</label>
             <div className="flex bg-slate-100 p-1 rounded-lg">
               {['left', 'center', 'right'].map(a => <button key={a} onClick={() => updateStyle('align', a)} className={`flex-1 py-1.5 text-xs font-bold rounded-md capitalize transition-colors ${activeBlock?.styles?.align === a ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>{a}</button>)}
             </div>
           </div>

           <div className="space-y-2">
             <label className="text-[10px] font-bold text-slate-500 block uppercase">Warna Teks Override</label>
             <div className="flex items-center gap-3 p-2 border border-slate-200 rounded-lg bg-slate-50 focus-within:ring-1 focus-within:ring-blue-500">
               <input type="color" value={activeBlock?.styles?.color || '#0f172a'} onChange={e => updateStyle('color', e.target.value)} className="w-8 h-8 rounded border-none bg-transparent cursor-pointer" />
               <input type="text" value={activeBlock?.styles?.color || '#0f172a'} onChange={e => updateStyle('color', e.target.value)} className="text-xs font-mono font-bold text-slate-600 uppercase bg-transparent outline-none flex-1" />
             </div>
           </div>
        </div>

        <div className="w-full h-px bg-slate-100 my-6" />

        <div className="pt-2">
          <button onClick={() => deleteBlock(activeBlock.id)} className="w-full py-2.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors flex items-center justify-center gap-2">
            <Trash2 size={14} /> Hapus Blok Ini
          </button>
        </div>

      </div>
    </aside>
  );
}
