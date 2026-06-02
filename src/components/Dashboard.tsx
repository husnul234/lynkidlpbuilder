import React from 'react';
import { Plus, LayoutGrid, Calendar, LogOut, Check, ChevronRight, Upload, RefreshCw, Trash2, AlertCircle, Sparkles, Folder, Eye } from 'lucide-react';
import { useAppContext } from '../context';
import { callGemini, isValidUrl } from '../utils';
import { StepDots, Field, DarkInput, DarkTextarea, DarkSelect, SectionLabel, StepNav } from './ui-components';

export function Dashboard() {
  const { 
    showNewProjectModal, setShowNewProjectModal, setCurrentRoute,
    step, setStep, error, setError, productName, setProductName, productDesc, setProductDesc,
    price, setPrice, orderUrl, setOrderUrl, ytUrl, setYtUrl, bonuses, setBonuses,
    errors, setErrors, fileInputRef, improvingDesc, setImprovingDesc, audience, setAudience,
    coreMsg, setCoreMsg, ctaType, setCtaType, framework, setFramework, loadingBp, setLoadingBp,
    blueprint, setBlueprint, setPageBlocks, loadingMsg, startLoadingCycle, stopLoadingCycle,
    setLeftPanelTab, setSelectedBlockId, setIsBuilderMode, setViewTab, setPrimaryColor, setFontFamily
  } = useAppContext();

  // Mock projects
  const [projectsList, setProjectsList] = React.useState([
    { id: 1, name: 'Lynkid LP Builder', pages: 0, date: '17/5/2026', draft: true }
  ]);
  const [deleteConfirmId, setDeleteConfirmId] = React.useState<number | null>(null);

  const handleDeleteProject = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (deleteConfirmId === id) {
      setProjectsList(prev => prev.filter(p => p.id !== id));
      setDeleteConfirmId(null);
    } else {
      setDeleteConfirmId(id);
      setTimeout(() => setDeleteConfirmId(null), 3000);
    }
  };

  const handleFileUpload = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event: any) => setProductDesc((prev: string) => prev + (prev ? "\n\n" : "") + event.target.result);
    reader.readAsText(file);
    e.target.value = null; 
  };

  const handleImproveDesc = async () => {
    if (!productDesc.trim()) return;
    setImprovingDesc(true); setError(null);
    try {
      const prompt = `Perbaiki deskripsi produk berikut agar lebih menarik, persuasif, dan profesional untuk halaman landing page. Maksimal 3 paragraf pendek:\n\n${productDesc}`;
      const result = await callGemini(prompt, "You are an expert copywriter. Return ONLY the improved text.", false);
      if (result) setProductDesc(result.trim());
    } catch (e: any) { 
      setError("Gagal memoles: " + e.message); 
    } finally { 
      setImprovingDesc(false); 
    }
  };

  const handleBlueprint = async () => {
    if (!productDesc.trim() || !orderUrl.trim()) { 
      setError("Wajib isi Deskripsi Produk dan Link Order terlebih dahulu."); 
      return; 
    }
    setLoadingBp(true); 
    setError(null);
    startLoadingCycle(["Menganalisis produk & target pasar...", "Menyusun pain points & benefit...", "Menulis headline & CTA...", "Memfinalisasi blueprint..."]);
    
    const activeBonuses = bonuses.filter((b:string) => b.trim() !== "");
    const bonusText = activeBonuses.length > 0 ? activeBonuses.join(" | ") : "none";

    try {
      const system = `You are an elite direct-response copywriter and an expert UI/UX designer specializing in high-converting landing pages for the Indonesian market.
Use psychological triggers: loss aversion, social proof, urgency. 
You must also act as a designer who creates a visually stunning, premium UI layout. Choose distinctive web background colors, contrasting text colors, alignments, and fonts that fit the specific product's mood perfectly (e.g., dark mode for tech, bright colors for education, elegant pastels for fashion).

Output ONLY valid JSON matching exactly the requested structure.
Format:
{
  "theme": {
    "primaryColor": "#...", // Highlight color (e.g., buttons)
    "accentColor": "#...",
    "fontFamily": "..." // Choose one: "Plus Jakarta Sans", "Inter", "Space Grotesk", "Lora", "Playfair Display"
  },
  "blocks": [
    // Array of blocks representing the sections of the landing page from top to bottom.
    // Available block types: 'hero', 'pain', 'benefits', 'feature_grid', 'video_block', 'testimonial', 'faq_block', 'pricing', 'footer_cta', 'contact_form'.
    // Always include a 'styles' object with 'bg' and 'color' (hex codes) and 'align' ('left' or 'center').
    // Example:
    {
      "type": "hero",
      "content": { "headline": "...", "subheadline": "...", "badge": "...", "cta": "..." },
      "styles": { "bg": "#...", "color": "#...", "align": "center" }
    }
  ]
}`;

      const prompt = `Create a high-converting landing page copy and UI design blueprint in Bahasa Indonesia for this product:
Name: "${productName}"
Desc: ${productDesc}
Price: ${price}
Bonus: ${bonusText}
Audience: ${audience}
Core Msg: ${coreMsg}
CTA: ${ctaType}
Framework: ${framework}

Required sections: Hero, Pain Points, Solution/Benefits, Features, Testimonial, FAQ, Pricing, Footer CTA. Generate the full JSON now.`;

      const raw = await callGemini(prompt, system, true);
      const clean = raw.replace(/```json|```/gi, "").trim();
      const resultBp = JSON.parse(clean);
      setBlueprint(resultBp);
      
      // Auto-generate blocks and transition to builder
      handleGenerateVisual(resultBp);
      
    } catch (e: any) { 
      setError("Gagal generate blueprint: " + e.message); 
      setLoadingBp(false); 
      stopLoadingCycle(); 
    }
  };

  const handleGenerateVisual = (bp: any) => {
    const ytId = ytUrl.match(/(?:v=|youtu\.be\/|embed\/|v\/)([^&?#]{11})/) ? ytUrl.match(/(?:v=|youtu\.be\/|embed\/|v\/)([^&?#]{11})/)![1] : "";
    
    // Set Theme
    if (bp.theme) {
      if (bp.theme.primaryColor) setPrimaryColor(bp.theme.primaryColor);
      if (bp.theme.fontFamily) setFontFamily(bp.theme.fontFamily);
    }

    // Process Blocks
    let blocks = Array.isArray(bp.blocks) ? bp.blocks : [];
    
    // Attach unique ID to each block and ensure minimum structure
    blocks = blocks.map((b: any, i: number) => ({
      ...b,
      id: `blk_${Date.now()}_${i}`,
      styles: b.styles || { bg: '#ffffff', color: '#0f172a', align: 'left' }
    }));

    // Inject video block if youtube URL provided but AI didn't include it
    if (ytId && !blocks.find((b:any) => b.type === 'video_block')) {
      const heroIndex = blocks.findIndex((b:any) => b.type === 'hero');
      const insertAt = heroIndex !== -1 ? heroIndex + 1 : 1;
      blocks.splice(insertAt, 0, {
        id: `blk_${Date.now()}_video`, type: 'video_block', 
        content: { title: 'Tonton Video Ini', ytId: ytId }, 
        styles: { bg: '#f8fafc', color: '#0f172a', align: 'center' }
      });
    }

    setPageBlocks(blocks);
    setLoadingBp(false);
    stopLoadingCycle();
    setShowNewProjectModal(false);
    
    // Switch to builder
    setIsBuilderMode(true);
    setSelectedBlockId(null);
    setLeftPanelTab("blok");
    setViewTab("preview");
    setCurrentRoute("builder");
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans w-full flex flex-col">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
          <Sparkles /> Lynkid LP Builder
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <div className="flex items-center gap-4 ml-4">
            <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto p-8 pt-12 flex-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900">My Projects</h1>
            <p className="text-gray-500">{projectsList.length} project · 0 pages</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-white rounded-lg border border-gray-200 p-1">
              <button className="p-1.5 bg-gray-100 text-gray-700 rounded"><LayoutGrid size={18} /></button>
              <button className="p-1.5 text-gray-400 hover:text-gray-700 rounded"><Calendar size={18} /></button>
            </div>
            <button 
              onClick={() => { setStep(1); setShowNewProjectModal(true); }}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors"
            >
              <Plus size={18} /> New Project
            </button>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectsList.map(p => (
            <div key={p.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group" onClick={() => setCurrentRoute("builder")}>
              <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                    <Folder size={20} />
                  </div>
                  {p.draft && <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-0.5 rounded-full">draft</span>}
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{p.name}</h3>
                <p className="text-sm text-gray-400 mb-4">No description</p>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><LayoutGrid size={12} /> {p.pages} pages</span>
                  <span className="flex items-center gap-1"><Calendar size={12} /> {p.date}</span>
                </div>
              </div>
              <div className="border-t border-gray-100 p-3 bg-gray-50 flex justify-end">
                <button 
                  onClick={(e) => handleDeleteProject(e, p.id)} 
                  className={`transition-colors flex items-center gap-1 text-xs font-bold ${deleteConfirmId === p.id ? 'text-red-600 bg-red-100 px-2 py-1 rounded' : 'text-gray-400 hover:text-red-500'}`}
                >
                  {deleteConfirmId === p.id ? 'Hapus?' : <Trash2 size={16} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* New Project Modal (AI Planning) */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0f172a] rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative">
            
            <button onClick={() => setShowNewProjectModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white z-10 bg-slate-800 p-2 rounded-full">
              ✕
            </button>
            
            {/* Header */}
            <div className="p-6 bg-slate-900 border-b border-slate-800">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="text-blue-400" />
                AI Project Planner
              </h2>
              <p className="text-sm text-slate-400 mt-1">Lengkapi informasi produk, AI akan otomatis membuatkan struktur landing page Anda.</p>
              
              <div className="mt-6 flex items-center border-b border-slate-800 pb-2">
                {[1, 2].map((n, i) => (
                  <div key={n} className={`flex items-center ${n === 1 ? 'flex-1' : ''}`}>
                    <button 
                      onClick={() => setStep(n)} 
                      className={`flex items-center gap-2 ${step === n ? 'text-blue-400 font-bold' : step > n ? 'text-emerald-400' : 'text-slate-500'}`}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === n ? 'bg-blue-500/20 text-blue-400' : step > n ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800'}`}>
                        {step > n ? <Check size={12} /> : n}
                      </div>
                      {n === 1 ? 'Info Produk' : 'Strategi AI'}
                    </button>
                    {n === 1 && <div className="h-px bg-slate-800 flex-1 mx-4"></div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 text-slate-200">
              {error && (
                <div className="mb-4 p-3 rounded-xl flex gap-2 items-start bg-red-900/30 border border-red-500/30 text-red-200 text-sm">
                  <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                  <Field label="Nama Produk"><DarkInput value={productName} onChange={setProductName} placeholder="Misal: Kelas Online Desain Grafis" /></Field>
                  <Field label="Deskripsi & Keunggulan *">
                    <DarkTextarea value={productDesc} onChange={setProductDesc} rows={4} placeholder="Jelaskan produk sedetail mungkin agar AI mudah memahaminya..." onImprove={handleImproveDesc} isImproving={improvingDesc} />
                    {errors.productDesc && <p className="text-xs text-red-400 mt-1">{errors.productDesc}</p>}
                    <div className="flex justify-end mt-2">
                      <input type="file" accept=".txt,.md,.csv" className="hidden" ref={fileInputRef} onChange={handleFileUpload} />
                      <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-400 text-xs font-bold hover:bg-slate-700 hover:text-white transition-colors"><Upload size={14} /> Upload File Naskah (.txt)</button>
                    </div>
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Harga"><DarkInput value={price} onChange={setPrice} placeholder="Rp 149.000" /></Field>
                    <Field label="Link Checkout / WhatsApp *">
                      <DarkInput value={orderUrl} onChange={(val) => { setOrderUrl(val); setErrors((p:any) => ({ ...p, orderUrl: (val && !isValidUrl(val)) ? "Harus diawali https://" : "" })); }} placeholder="https://lynk.id/..." />
                      {errors.orderUrl && <p className="text-[11px] text-red-500 mt-1">{errors.orderUrl}</p>}
                    </Field>
                  </div>
                  <Field label="URL YouTube (opsional)">
                    <DarkInput value={ytUrl} onChange={setYtUrl} placeholder="https://youtu.be/..." />
                  </Field>
                  <Field label="Bonus Pembelian (opsional)">
                    <div className="space-y-2 w-full">
                      {bonuses.map((b:string, i:number) => (
                        <div key={i} className="flex gap-2 items-start w-full">
                          <div className="flex-1"><DarkTextarea value={b} onChange={val => { const newB = [...bonuses]; newB[i] = val; setBonuses(newB); }} rows={1} placeholder="Detail Bonus" /></div>
                          <button onClick={() => setBonuses(bonuses.filter((_:any, idx:number) => idx !== i))} className="p-2.5 mt-0.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"><Trash2 size={16} /></button>
                        </div>
                      ))}
                      <button onClick={() => setBonuses([...bonuses, ""])} className="px-4 py-2 text-xs font-bold text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-500/10 transition-colors w-full">+ Tambah Bonus</button>
                    </div>
                  </Field>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                  <Field label="Target Audiens"><DarkInput value={audience} onChange={setAudience} placeholder="Profesional sibuk, Ibu rumah tangga" /></Field>
                  <Field label="Satu Pesan Inti (Core Message)"><DarkTextarea value={coreMsg} onChange={setCoreMsg} rows={2} placeholder="Selesaikan pekerjaan 10x lebih cepat dengan tools ini..." /></Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Tipe CTA"><DarkSelect value={ctaType} onChange={setCtaType}><option value="WA">Arahkan ke WhatsApp</option><option value="Checkout">Langsung Checkout</option></DarkSelect></Field>
                    <Field label="Copywriting Framework"><DarkSelect value={framework} onChange={setFramework}><option value="AIDA">AIDA (Attention, Interest, Desire, Action)</option><option value="PAS">PAS (Problem, Agitate, Solve)</option></DarkSelect></Field>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-5 bg-slate-900 border-t border-slate-800 flex justify-between items-center">
              {step === 2 ? (
                <button onClick={() => setStep(1)} className="px-4 py-2 text-slate-400 hover:text-white font-medium text-sm">Kembali</button>
              ) : <div></div>}
              
              {step === 1 ? (
                <button 
                  onClick={() => setStep(2)} 
                  disabled={!orderUrl.trim() || !isValidUrl(orderUrl) || !productDesc.trim()}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Lanjut ke Strategi <ChevronRight size={16} />
                </button>
              ) : (
                <button 
                  onClick={handleBlueprint}
                  disabled={loadingBp || !orderUrl.trim() || !isValidUrl(orderUrl) || !productDesc.trim()}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-colors disabled:opacity-50 min-w-[180px] justify-center"
                >
                  {loadingBp ? (
                    <><RefreshCw className="animate-spin" size={16} /> {loadingMsg}</>
                  ) : (
                    <><Sparkles size={16} /> Generate Landing Page</>
                  )}
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
