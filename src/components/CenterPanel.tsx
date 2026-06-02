import React, { useCallback } from 'react';
import { Eye, Terminal, FileText, Check, Copy, Download, MousePointer2, ArrowUp, ArrowDown, Trash, Sparkles, Monitor, Smartphone as Phone } from 'lucide-react';
import { useAppContext } from '../context';
import { BpSection, BpRow } from './ui-components';
import { getBlockHtml } from '../lib/html-generator';

export function CenterPanel() {
  const {
    viewTab, setViewTab, isBuilderMode, setIsBuilderMode, pageBlocks, setPageBlocks,
    selectedBlockId, setSelectedBlockId, blueprint, productName, primaryColor,
    fontFamily, orderUrl, codeCopied, setCodeCopied
  } = useAppContext();

  const [previewDevice, setPreviewDevice] = React.useState<'desktop' | 'mobile'>('desktop');

  const hasBlocks = pageBlocks.length > 0;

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

  const renderBlockCanvas = (b: any) => {
    const htmlString = getBlockHtml(b, primaryColor, fontFamily);
    // Remove the outermost <html> wrappers if we are just injecting blocks. The generator returns just <div>s anyway.
    return <div dangerouslySetInnerHTML={{ __html: htmlString }} />;
  };

  const getFinalHtml = useCallback(() => {
    if (pageBlocks.length === 0) return "";
    let html = '';
    pageBlocks.forEach((b:any) => { 
      html += getBlockHtml(b, primaryColor, fontFamily); 
    }); 
    const fontQ = fontFamily.replace(/ /g, "+");
    return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${productName || "Landing Page"}</title>
<link href="https://fonts.googleapis.com/css2?family=${fontQ}:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: #f8fafc; -webkit-font-smoothing: antialiased; }
</style>
</head>
<body>
${html}
</body>
</html>`;
  }, [pageBlocks, fontFamily, primaryColor, productName, orderUrl]);

  return (
    <main className="flex-1 flex flex-col overflow-hidden relative bg-slate-100" onClick={() => setSelectedBlockId(null)}>
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 shadow-sm z-10" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 gap-0.5">
            {[
              { id: "blueprint", icon: FileText, label: "Blueprint", dot: !!blueprint },
              { id: "preview",   icon: Eye,      label: "Kanvas",    dot: hasBlocks },
              { id: "code",      icon: Terminal, label: "Kode",      dot: hasBlocks },
            ].map(t => (
              <button key={t.id} onClick={() => (t.id === "blueprint" ? blueprint : hasBlocks) ? setViewTab(t.id) : null}
                className={`relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-black transition-all ${viewTab === t.id ? "bg-white text-emerald-600 shadow-sm" : (t.dot ? "text-slate-500 hover:text-slate-700" : "text-slate-300 cursor-not-allowed")}`}>
                <t.icon size={13} /> {t.label}
                {t.dot && viewTab !== t.id && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 absolute top-1.5 right-1.5" />}
              </button>
            ))}
          </div>
          {viewTab === "preview" && (
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 ml-4">
              <div className="flex items-center gap-1 border-r border-slate-200 pr-2 mr-2">
                <button onClick={() => setPreviewDevice('desktop')} className={`p-1.5 rounded-lg transition-colors ${previewDevice === 'desktop' ? 'bg-white shadow-sm text-slate-700' : 'text-slate-400 hover:text-slate-600'}`}><Monitor size={14} /></button>
                <button onClick={() => setPreviewDevice('mobile')} className={`p-1.5 rounded-lg transition-colors ${previewDevice === 'mobile' ? 'bg-white shadow-sm text-slate-700' : 'text-slate-400 hover:text-slate-600'}`}><Phone size={14} /></button>
              </div>
              <button onClick={() => { setIsBuilderMode(false); setSelectedBlockId(null); }} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${!isBuilderMode ? "bg-white text-blue-600 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}><Eye size={14} /> Preview Bersih</button>
              <button onClick={() => setIsBuilderMode(true)} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${isBuilderMode ? "bg-white text-indigo-600 shadow-sm border border-indigo-100" : "text-slate-400 hover:text-slate-600"}`}><MousePointer2 size={14} /> Mode Builder</button>
            </div>
          )}
        </div>
      </header>
      <div className="flex-1 overflow-auto p-8 flex justify-center" style={{ fontFamily: fontFamily }}>
        {viewTab === "empty" && (
          <div className="flex flex-col items-center justify-center text-center mt-20">
            <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-5 border border-slate-100"><Sparkles size={36} className="text-emerald-400 opacity-80" /></div>
            <h2 className="text-xl font-black text-slate-800">Mulai dari panel kiri</h2>
            <p className="text-sm text-slate-400 max-w-xs mt-2 leading-relaxed">Isi Info Produk atau Upload Naskah Anda, klik Generate, lalu susun dan edit blok secara visual di Kanvas.</p>
          </div>
        )}
        {viewTab === "blueprint" && blueprint && (
          <div className="max-w-2xl mx-auto w-full pb-20 font-sans" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-black text-slate-800 mb-6">Draft Copy (Blueprint)</h2>
            <BpSection title="Hero Section" accent="emerald">
              <BpRow label="Headline" value={blueprint.headline} bold /><BpRow label="Sub-headline" value={blueprint.subheadline} /><BpRow label="Badge" value={blueprint.badge} />
            </BpSection>
            <BpSection title="Pain Points" accent="red">
              <p className="text-sm italic mb-3 text-slate-500">{blueprint.pain_intro}</p>
              <ul className="space-y-1.5">{blueprint.pain_points?.map((p:string, i:number) => <li key={i} className="flex gap-2 text-sm"><span className="text-red-400 font-black shrink-0">✗</span> {p}</li>)}</ul>
            </BpSection>
            <BpSection title={blueprint.solution_title || "Solusi & Benefit"} accent="blue">
              <div className="space-y-3">{blueprint.benefits?.map((b:any, i:number) => <div key={i} className="flex gap-2"><span className="text-emerald-500 font-black shrink-0">✓</span><div><span className="text-sm font-bold block">{b.title}</span><span className="text-sm text-slate-500">{b.desc}</span></div></div>)}</div>
            </BpSection>
            <BpSection title="Testimoni" accent="amber">
              <div className="space-y-3">{blueprint.testimonials?.map((t:any, i:number) => <div key={i} className="bg-amber-50 rounded-xl p-3 border border-amber-100"><p className="text-sm italic text-amber-900">"{t.quote}"</p><p className="text-xs font-bold text-amber-800 mt-1.5">{t.name} · <span className="font-normal opacity-75">{t.role}</span></p></div>)}</div>
            </BpSection>
            <BpSection title="Tanya Jawab (FAQ)" accent="violet">
              <div className="space-y-3">{blueprint.faq?.map((f:any, i:number) => <div key={i}><p className="text-sm font-bold text-slate-700">{f.q}</p><p className="text-sm text-slate-500 mt-0.5">{f.a}</p></div>)}</div>
            </BpSection>
            <BpSection title="Pricing & CTA" accent="emerald">
              <BpRow label="Judul section" value={blueprint.pricing_title} bold />
              <div className="flex gap-2 flex-wrap my-2">{blueprint.includes?.map((inc:string, i:number) => <span key={i} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-full border border-emerald-100">✓ {inc}</span>)}</div>
              <BpRow label="CTA Headline" value={blueprint.cta_title} /><BpRow label="Teks Tombol" value={blueprint.cta_button} bold /><BpRow label="Urgensi" value={blueprint.urgency} />
            </BpSection>
            <div className="bg-blue-50 border border-blue-200 text-blue-700 text-sm p-4 rounded-xl text-center font-medium mt-6">Blueprint berhasil di-generate dan sudah lengkap. Silakan klik tombol <span className="font-bold">"Bangun Visual Block"</span> di kiri bawah untuk merender desain.</div>
          </div>
        )}
        {viewTab === "preview" && hasBlocks && (
          <div className="flex flex-col items-center w-full pb-32">
            {!isBuilderMode ? (
               <div className={`w-full bg-[#f8fafc] overflow-hidden transition-all duration-300 relative min-h-[800px] flex ${previewDevice === 'mobile' ? 'max-w-[400px] rounded-[36px] shadow-[0_0_0_12px_#1e293b,0_25px_50px_-12px_rgba(0,0,0,0.5)] mt-4 mb-8' : 'max-w-full shadow-2xl rounded-none sm:rounded-xl border border-slate-200'}`}>
                 <iframe 
                   title="Preview Bersih"
                   srcDoc={getFinalHtml()}
                   className="w-full h-full min-h-[800px] border-none bg-[#f8fafc]"
                 />
               </div>
            ) : (
              <div className={`w-full bg-white overflow-hidden transition-all duration-300 relative min-h-[600px] ${previewDevice === 'mobile' ? 'max-w-[480px] ring-4 ring-indigo-200 rounded-[24px]' : 'max-w-6xl ring-4 ring-indigo-200 rounded-[24px] sm:rounded-none'}`}>
                {pageBlocks.map((block:any, index:number) => {
                  const isActive = selectedBlockId === block.id && isBuilderMode;
                  return (
                    <div key={block.id} onClick={(e) => { if(isBuilderMode) { e.stopPropagation(); setSelectedBlockId(block.id); } }} className={`relative transition-all duration-200 ${isBuilderMode ? 'cursor-pointer hover:ring-2 hover:ring-indigo-300 hover:ring-inset' : ''} ${isActive ? 'ring-4 ring-indigo-500 ring-inset z-20' : 'z-10'}`}>
                      {isActive && (
                        <div className="absolute top-2 right-2 bg-indigo-900 text-white rounded-lg flex shadow-xl overflow-hidden z-50">
                          <button onClick={(e) => { e.stopPropagation(); moveBlock(index, -1); }} className="p-2 hover:bg-indigo-700 active:bg-indigo-600 transition-colors" title="Geser ke Atas"><ArrowUp size={14}/></button>
                          <button onClick={(e) => { e.stopPropagation(); moveBlock(index, 1); }} className="p-2 hover:bg-indigo-700 active:bg-indigo-600 transition-colors border-l border-indigo-800" title="Geser ke Bawah"><ArrowDown size={14}/></button>
                          <button onClick={(e) => { e.stopPropagation(); deleteBlock(block.id); }} className="p-2 bg-red-600 hover:bg-red-500 active:bg-red-700 transition-colors border-l border-indigo-800" title="Hapus Blok"><Trash size={14}/></button>
                        </div>
                      )}
                      {renderBlockCanvas(block)}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
        {viewTab === "code" && hasBlocks && (
          <div className="w-full max-w-4xl flex flex-col rounded-2xl overflow-hidden shadow-xl border border-slate-700 bg-[#0d1117] font-sans" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-700 bg-[#161b22]">
              <div className="flex items-center gap-3"><span className="text-xs text-emerald-400 font-mono font-bold">HTML Output</span></div>
              <div className="flex items-center gap-2">
                <button onClick={() => { navigator.clipboard.writeText(getFinalHtml()); setCodeCopied(true); setTimeout(() => setCodeCopied(false), 2000); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#21262d] hover:bg-[#30363d] text-slate-300 text-xs font-bold transition-colors">
                  {codeCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />} {codeCopied ? "✓ Tersalin!" : "Salin Kode"}
                </button>
              </div>
            </div>
            <pre style={{ background:"#0d1117", color:"#e2e8f0", fontFamily:"'Courier New',monospace", fontSize:"13px", padding:"24px", overflow:"auto", maxHeight:"800px", whiteSpace:"pre-wrap", wordBreak:"break-all", margin:0, lineHeight: 1.5 }}>
              {getFinalHtml()}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
