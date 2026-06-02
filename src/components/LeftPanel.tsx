import React from 'react';
import { LayoutGrid, LayoutTemplate, Palette, Layers, Type, Trash, Trash2, Check, Columns, Square, Image as ImageIcon, Link as LinkIcon, AlignLeft, Minus, Youtube, Smile, HelpCircle, Code, ShieldCheck, PlaySquare, SlidersHorizontal, MessageSquare, ListChecks, Table, FileQuestion, Mail, ArrowDown, ArrowUp } from 'lucide-react';
import { useAppContext } from '../context';
import { CATEGORIES } from '../constants';
import { ToolItem } from './ui-components';

export function LeftPanel() {
  const {
    leftPanelTab, setLeftPanelTab, selectedBlockId, setSelectedBlockId, pageBlocks, setPageBlocks,
    orderUrl, setIsBuilderMode, setViewTab, categoryId, setCategoryId, setPrimaryColor,
    setAccentColor, fontFamily, setFontFamily
  } = useAppContext();

  const addBlock = (type: string) => {
    const id = `blk_${Date.now()}_${Math.floor(Math.random()*1000)}`;
    let content: any = {}, styles: any = { bg: '#ffffff', color: '#0f172a', align: 'center' };
    
    // Tools
    if(type === 'columns') { content = { left: 'Teks Kiri', right: 'Teks Kanan' }; styles.align = 'left'; }
    if(type === 'container') { content = { text: 'Konten Box' }; styles.bg = '#f8fafc'; }
    if(type === 'text') { content = { text: 'Klik untuk mengedit teks paragraf ini.' }; styles.align = 'left'; }
    if(type === 'promo') { content = { normal: 'Rp 299.000', promo: 'Rp 99.000' }; }
    if(type === 'image') { content = { url: 'https://via.placeholder.com/480x250?text=Gambar+Placeholder' }; }
    if(type === 'button') { content = { cta: 'Klik Di Sini', url: orderUrl || '#' }; }
    if(type === 'form') { content = { title: 'Daftar Sekarang', cta: 'Kirim' }; }
    if(type === 'divider') { content = {}; styles.bg = 'transparent'; }
    if(type === 'video') { content = { ytId: '' }; styles.bg = '#f8fafc'; }
    if(type === 'icon') { content = { emoji: '⭐' }; }
    if(type === 'faq') { content = { items: [{q: 'Pertanyaan 1?', a: 'Jawaban singkat.'}] }; styles.align = 'left'; }
    if(type === 'custom') { content = { html: '<p style="padding:20px;text-align:center;">Custom HTML</p>' }; }

    // Sections
    if(type === 'hero') { content = { headline: 'Judul Utama', subheadline: 'Deskripsi singkat.', badge: 'Terbaru' }; }
    if(type === 'trust') { content = { title: 'Dipercaya oleh 10.000+ pelanggan', emoji: '⭐⭐⭐⭐⭐' }; styles.bg = '#f8fafc'; }
    if(type === 'video_block') { content = { title: 'Tonton Video', ytId: '' }; }
    if(type === 'feature_grid') { content = { items: [{title:'Fitur A', desc:'Detail A'}, {title:'Fitur B', desc:'Detail B'}] }; }
    if(type === 'slider') { content = { items: ['Kelebihan 1', 'Kelebihan 2', 'Kelebihan 3'] }; }
    if(type === 'testimonial') { content = { name: 'Budi Santoso', role: 'Pengusaha', quote: 'Luar biasa bagus!' }; styles.bg = '#fef3c7'; }
    if(type === 'includes_list') { content = { title: 'Yang Anda Dapatkan:', items: ['Modul Lengkap', 'Grup Diskusi'] }; styles.align='left'; }
    if(type === 'pricing') { content = { title: 'Harga Spesial', price: 'Rp 99.000', items: ['Akses Selamanya'], cta: 'Beli Sekarang', urgency: 'Terbatas!' }; }
    if(type === 'faq_block') { content = { title: 'FAQ', items: [{q:'Aman?', a:'Sangat aman.'}] }; styles.align='left'; }
    if(type === 'contact_form') { content = { title: 'Hubungi Kami', email: 'admin@contoh.com', cta: 'Kirim Pesan' }; }
    // Note: primaryColor context value available, fallback safely.
    if(type === 'footer_cta') { content = { headline: 'Tunggu Apa Lagi?', cta: 'Pesan Sekarang', url: orderUrl || '#' }; styles.bg = '#2563eb'; styles.color = '#ffffff'; }

    setPageBlocks((prev: any) => [...prev, { id, type, content, styles }]);
    setSelectedBlockId(id);
    setViewTab("preview");
    setIsBuilderMode(true);
  };

  const moveBlock = (index: number, dir: number) => {
    setPageBlocks((prev: any) => {
      const arr = [...prev];
      if (index + dir < 0 || index + dir >= arr.length) return arr;
      [arr[index], arr[index + dir]] = [arr[index + dir], arr[index]];
      return arr;
    });
  };

  const deleteBlock = (id: string) => {
    setPageBlocks((prev: any) => prev.filter((b: any) => b.id !== id));
    if (selectedBlockId === id) setSelectedBlockId(null);
  };

  const applyCategory = (id: string) => {
    const cat = CATEGORIES.find(c => c.id === id);
    if (cat) { 
      setCategoryId(id); 
      setPrimaryColor(cat.primary); 
      setAccentColor(cat.accent); 
      setFontFamily(cat.font); 
    }
  };

  return (
    <aside className="w-[300px] border-r border-slate-200 bg-white shadow-sm flex flex-col z-20 shrink-0">
      <div className="flex border-b border-slate-200 text-xs font-bold text-slate-500 bg-white">
        {[ 
          { id: "alat", icon: LayoutGrid, label: "ALAT" }, 
          { id: "blok", icon: LayoutTemplate, label: "BLOK" },
          { id: "tema", icon: Palette, label: "TEMA" },
          { id: "lapisan", icon: Layers, label: "LAPISAN" }
        ].map(t => (
          <button 
            key={t.id} 
            onClick={() => setLeftPanelTab(t.id)} 
            className={`flex-1 flex flex-col items-center gap-1.5 py-3 transition-colors ${leftPanelTab === t.id ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50" : "hover:text-slate-700 border-b-2 border-transparent"}`}
          >
            <t.icon size={16} />
            <span style={{ fontSize: "9px", letterSpacing: "0.05em" }}>{t.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        {leftPanelTab === "alat" && (
          <div className="space-y-1">
            <ToolItem icon={Columns} label="2 Columns (Row)" color="text-orange-500" bg="bg-orange-50" onClick={() => addBlock('columns')} />
            <ToolItem icon={Square} label="Container / Box" color="text-blue-500" bg="bg-blue-50" onClick={() => addBlock('container')} />
            <ToolItem icon={Type} label="Text Block" color="text-emerald-500" bg="bg-emerald-50" onClick={() => addBlock('text')} />
            <ToolItem icon={ImageIcon} label="Image" color="text-pink-500" bg="bg-pink-50" onClick={() => addBlock('image')} />
            <ToolItem icon={LinkIcon} label="Button Link" color="text-amber-500" bg="bg-amber-50" onClick={() => addBlock('button')} />
            <ToolItem icon={AlignLeft} label="Form Input" color="text-indigo-500" bg="bg-indigo-50" onClick={() => addBlock('form')} />
            <ToolItem icon={Minus} label="Divider Line" color="text-slate-500" bg="bg-slate-200" onClick={() => addBlock('divider')} />
            <ToolItem icon={Youtube} label="YouTube Video" color="text-red-500" bg="bg-red-50" onClick={() => addBlock('video')} />
            <ToolItem icon={Smile} label="Icon / Symbol" color="text-purple-500" bg="bg-purple-50" onClick={() => addBlock('icon')} />
            <ToolItem icon={HelpCircle} label="FAQ (Accordion)" color="text-cyan-500" bg="bg-cyan-50" onClick={() => addBlock('faq')} />
            <ToolItem icon={Code} label="Custom HTML/CSS" color="text-slate-700" bg="bg-slate-100" onClick={() => addBlock('custom')} />
          </div>
        )}

        {leftPanelTab === "blok" && (
          <div className="space-y-1">
             <ToolItem icon={LayoutTemplate} label="Hero Utama" onClick={() => addBlock('hero')} />
             <ToolItem icon={ShieldCheck} label="Kepercayaan Pelanggan" onClick={() => addBlock('trust')} />
             <ToolItem icon={PlaySquare} label="Video Edukasi" onClick={() => addBlock('video_block')} />
             <ToolItem icon={LayoutGrid} label="Grid Fitur" onClick={() => addBlock('feature_grid')} />
             <ToolItem icon={SlidersHorizontal} label="Slider Horizontal" onClick={() => addBlock('slider')} />
             <ToolItem icon={MessageSquare} label="Testimoni (Review)" onClick={() => addBlock('testimonial')} />
             <ToolItem icon={ListChecks} label="Yang Didapatkan (List)" onClick={() => addBlock('includes_list')} />
             <ToolItem icon={ShieldCheck} label="Pain Points" onClick={() => addBlock('pain')} />
             <ToolItem icon={ListChecks} label="Solusi & Benefit" onClick={() => addBlock('benefits')} />
             <ToolItem icon={Table} label="Tabel Harga & CTA" onClick={() => addBlock('pricing')} />
             <ToolItem icon={FileQuestion} label="Tanya Jawab (FAQ)" onClick={() => addBlock('faq_block')} />
             <ToolItem icon={Mail} label="Formulir Kontak" onClick={() => addBlock('contact_form')} />
             <ToolItem icon={ArrowDown} label="Footer CTA (Kontak)" onClick={() => addBlock('footer_cta')} />
          </div>
        )}

        {leftPanelTab === "tema" && (
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Font Global</label>
              <select value={fontFamily} onChange={e => setFontFamily(e.target.value)} className="w-full p-2.5 border border-slate-200 rounded-lg text-sm bg-white outline-none focus:border-blue-500 cursor-pointer">
                <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                <option value="Lora">Lora (Serif)</option>
                <option value="Playfair Display">Playfair Display (Serif)</option>
                <option value="Space Grotesk">Space Grotesk</option>
                <option value="Inter">Inter</option>
              </select>
            </div>
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Kategori Preset</label>
              <div className="space-y-2">
                {CATEGORIES.map(c => {
                  const active = categoryId === c.id;
                  return (
                    <button key={c.id} onClick={() => applyCategory(c.id)} className="w-full flex items-center gap-3 p-3 rounded-xl text-left border transition-all" style={{ borderColor: active ? "#3b82f6" : "#e2e8f0", background: active ? "#eff6ff" : "#ffffff" }}>
                      <div className="flex gap-1 shrink-0"><div className="w-3 h-3 rounded-full" style={{ background: c.primary }} /><div className="w-3 h-3 rounded-full" style={{ background: c.accent }} /></div>
                      <div><p style={{ fontSize: "12px", fontWeight: 700, color: active ? "#1d4ed8" : "#475569" }}>{c.label}</p></div>
                      {active && <Check size={14} className="ml-auto text-blue-600" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {leftPanelTab === "lapisan" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Susunan ({pageBlocks.length})</span>
            </div>
            {pageBlocks.length === 0 && <p className="text-xs text-slate-400 text-center py-6">Kawasan kosong.</p>}
            {pageBlocks.map((block:any, index:number) => (
              <div key={block.id} className={`flex items-center justify-between p-3 bg-white border rounded-lg shadow-sm cursor-pointer transition-colors ${selectedBlockId === block.id ? 'border-blue-500 ring-1 ring-blue-500' : 'border-slate-200 hover:border-blue-300'}`} onClick={() => { setIsBuilderMode(true); setSelectedBlockId(block.id); setViewTab("preview"); }}>
                <div className="flex items-center gap-2"><span className="text-xs font-black text-slate-300 w-4">{index + 1}.</span><span className="text-xs font-bold text-slate-700 capitalize w-24 truncate">{block.type.replace('_', ' ')}</span></div>
                <div className="flex items-center gap-1">
                  <button onClick={(e) => { e.stopPropagation(); moveBlock(index, -1); }} className="p-1 text-slate-400 hover:text-blue-600 bg-slate-50 rounded" title="Naik"><ArrowUp size={12}/></button>
                  <button onClick={(e) => { e.stopPropagation(); moveBlock(index, 1); }} className="p-1 text-slate-400 hover:text-blue-600 bg-slate-50 rounded" title="Turun"><ArrowDown size={12}/></button>
                  <button onClick={(e) => { e.stopPropagation(); deleteBlock(block.id); }} className="p-1 text-slate-400 hover:text-red-600 bg-red-50 rounded ml-1" title="Hapus"><Trash size={12}/></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
