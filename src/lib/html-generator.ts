export function getBlockHtml(block: any, primaryColor: string, fontFamily: string): string {
  const { type, content: c, styles } = block;
  const bg = styles?.bg || 'transparent';
  const color = styles?.color || '#0f172a';
  const align = styles?.align || 'left';
  
  // Helper for icons
  const checkIcon = `<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`;
  const crossIcon = `<svg class="w-5 h-5 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`;

  let html = `<div style="background-color: ${bg}; color: ${color}; text-align: ${align}; padding: 4rem 1.5rem; font-family: '${fontFamily}', sans-serif;">
  <div style="max-width: 64rem; margin: 0 auto;">`;

  switch(type) {
    case 'hero':
      html += `
        ${c.badge ? `<div style="display:inline-block; margin-bottom:1.5rem; padding:0.375rem 1rem; border-radius:9999px; background-color:${primaryColor}1a; color:${primaryColor}; font-weight:600; font-size:0.875rem;">${c.badge}</div>` : ''}
        <h1 style="font-size:2.5rem; font-weight:800; line-height:1.2; margin-bottom:1.5rem; letter-spacing:-0.025em; color:${color};">${c.headline}</h1>
        <p style="font-size:1.125rem; opacity:0.8; line-height:1.75; margin-bottom:2rem; max-width:48rem; margin-left:auto; margin-right:auto;">${c.subheadline}</p>
        ${c.cta ? `<a href="${c.url || '#'}" style="display:inline-block; padding:1rem 2rem; border-radius:0.75rem; background-color:${primaryColor}; color:#ffffff; font-weight:700; text-decoration:none; box-shadow:0 10px 15px -3px ${primaryColor}40; transition:all 0.2s;">${c.cta}</a>` : ''}
      `;
      break;

    case 'pain':
      html += `
        <div style="background-color:#fff; border-radius:1rem; padding:2rem; box-shadow:0 4px 6px -1px rgba(0,0,0,0.05); text-align:left;">
          ${c.intro ? `<h2 style="font-size:1.25rem; font-weight:700; margin-bottom:1.5rem; color:#991b1b;">${c.intro}</h2>` : ''}
          <div style="display:flex; flex-direction:column; gap:1rem;">
            ${c.items.map((item:any) => `
              <div style="display:flex; gap:0.75rem; align-items:flex-start;">
                ${crossIcon}
                <p style="margin:0; font-size:1rem; line-height:1.5; color:#475569;">${item}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      break;

    case 'benefits':
      html += `
        ${c.title ? `<h2 style="font-size:2rem; font-weight:800; margin-bottom:2.5rem; letter-spacing:-0.025em; color:${primaryColor};">${c.title}</h2>` : ''}
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:1.5rem; text-align:left;">
          ${c.items.map((item:any) => `
            <div style="background-color:#fff; border-radius:1rem; padding:1.5rem; box-shadow:0 4px 6px -1px rgba(0,0,0,0.05); border:1px solid #f1f5f9;">
               <div style="color:${primaryColor}; margin-bottom:1rem; background-color:${primaryColor}1a; width:3rem; height:3rem; border-radius:0.75rem; display:flex; align-items:center; justify-content:center;">${checkIcon}</div>
               <h3 style="font-size:1.125rem; font-weight:700; margin-bottom:0.5rem; color:#1e293b;">${item.title}</h3>
               <p style="margin:0; font-size:0.9375rem; line-height:1.6; color:#64748b;">${item.desc}</p>
            </div>
          `).join('')}
        </div>
      `;
      break;

    case 'video_block':
      html += `
        ${c.title ? `<h2 style="font-size:2rem; font-weight:800; margin-bottom:2rem; letter-spacing:-0.025em;">${c.title}</h2>` : ''}
        <div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:1rem; box-shadow:0 20px 25px -5px rgba(0,0,0,0.1);">
          ${c.ytId 
            ? `<iframe style="position:absolute; top:0; left:0; width:100%; height:100%; border:none;" src="https://www.youtube.com/embed/${c.ytId}" allowfullscreen></iframe>`
            : `<div style="position:absolute; top:0; left:0; width:100%; height:100%; background-color:#cbd5e1; display:flex; align-items:center; justify-content:center; color:#64748b; font-weight:bold;">Video YouTube Placeholder</div>`
          }
        </div>
      `;
      break;

    case 'testimonial':
      html += `
        ${c.title ? `<h2 style="font-size:2rem; font-weight:800; margin-bottom:2rem; letter-spacing:-0.025em;">${c.title}</h2>` : ''}
        <div style="background-color:#fff; border-radius:1rem; padding:2rem; box-shadow:0 10px 15px -3px rgba(0,0,0,0.05); max-width:48rem; margin:0 auto; text-align:center;">
          <div style="color:#f59e0b; font-size:1.5rem; margin-bottom:1rem; letter-spacing:0.2em;">★★★★★</div>
          <p style="font-size:1.25rem; font-style:italic; line-height:1.75; margin-bottom:1.5rem; color:#334155;">"${c.quote}"</p>
          <div>
             <h4 style="margin:0; font-weight:700; font-size:1.125rem; color:#0f172a;">${c.name}</h4>
             <p style="margin:0.25rem 0 0 0; font-size:0.875rem; color:#64748b;">${c.role}</p>
          </div>
        </div>
      `;
      break;

    case 'faq_block':
      html += `
        ${c.title ? `<h2 style="font-size:2rem; font-weight:800; margin-bottom:2.5rem; letter-spacing:-0.025em;">${c.title}</h2>` : ''}
        <div style="display:flex; flex-direction:column; gap:1rem; text-align:left; max-width:48rem; margin:0 auto;">
          ${(c.items || []).map((item:any) => `
            <details style="background-color:#fff; border-radius:0.75rem; padding:1.25rem; box-shadow:0 1px 3px rgba(0,0,0,0.1); border:1px solid #f1f5f9; cursor:pointer;">
               <summary style="font-weight:700; font-size:1.125rem; color:#1e293b; list-style:none; display:flex; justify-content:space-between; align-items:center;">
                 ${item.q}
                 <span style="color:${primaryColor};">+</span>
               </summary>
               <p style="margin:1rem 0 0 0; font-size:1rem; line-height:1.6; color:#64748b; padding-top:1rem; border-top:1px solid #f1f5f9;">${item.a}</p>
            </details>
          `).join('')}
        </div>
      `;
      break;

    case 'pricing':
      html += `
        ${c.title ? `<h2 style="font-size:2rem; font-weight:800; margin-bottom:3rem; letter-spacing:-0.025em;">${c.title}</h2>` : ''}
        <div style="background-color:#fff; border-radius:1.5rem; padding:3rem 2rem; box-shadow:0 25px 50px -12px rgba(0,0,0,0.1); border:2px solid ${primaryColor}; max-width:32rem; margin:0 auto; position:relative;">
          ${c.urgency ? `<div style="position:absolute; top:-1rem; left:50%; transform:translateX(-50%); background-color:#ef4444; color:#fff; padding:0.25rem 1rem; border-radius:9999px; font-size:0.875rem; font-weight:700; white-space:nowrap; box-shadow:0 4px 6px -1px rgba(239,68,68,0.3);">${c.urgency}</div>` : ''}
          <h3 style="font-size:3rem; font-weight:900; margin-bottom:2rem; color:#0f172a; line-height:1;">${c.price}</h3>
          <div style="display:flex; flex-direction:column; gap:1rem; margin-bottom:2.5rem; text-align:left;">
             ${(c.items || []).map((item:any) => `
               <div style="display:flex; gap:0.75rem; align-items:center;">
                 <div style="color:${primaryColor};">${checkIcon}</div>
                 <p style="margin:0; font-size:1rem; color:#475569;">${item}</p>
               </div>
             `).join('')}
          </div>
          <a href="${c.url || '#'}" style="display:block; width:100%; padding:1.25rem; border-radius:0.75rem; background-color:${primaryColor}; color:#ffffff; font-weight:700; text-decoration:none; text-align:center; font-size:1.125rem; box-shadow:0 10px 15px -3px ${primaryColor}40; transition:all 0.2s;">${c.cta}</a>
        </div>
      `;
      break;

    case 'contact_form':
      html += `
        <div style="background-color:#fff; border-radius:1.5rem; padding:3rem 2rem; box-shadow:0 10px 15px -3px rgba(0,0,0,0.05); max-width:32rem; margin:0 auto; text-align:left;">
          ${c.title ? `<h2 style="font-size:2rem; font-weight:800; margin-bottom:0.5rem; letter-spacing:-0.025em; text-align:center;">${c.title}</h2>` : ''}
          ${c.email ? `<p style="text-align:center; margin-bottom:2rem; color:#64748b;">${c.email}</p>` : ''}
          <div style="display:flex; flex-direction:column; gap:1rem;">
             <input type="text" placeholder="Nama Lengkap" style="width:100%; padding:1rem; border-radius:0.75rem; border:1px solid #cbd5e1; font-size:1rem; outline:none;" />
             <input type="email" placeholder="Email Aktif" style="width:100%; padding:1rem; border-radius:0.75rem; border:1px solid #cbd5e1; font-size:1rem; outline:none;" />
             <textarea placeholder="Pesan Anda..." rows="4" style="width:100%; padding:1rem; border-radius:0.75rem; border:1px solid #cbd5e1; font-size:1rem; outline:none; resize:none;"></textarea>
             <button style="width:100%; padding:1rem; background-color:${primaryColor}; color:#fff; border:none; border-radius:0.75rem; font-size:1.125rem; font-weight:700; cursor:pointer; margin-top:0.5rem;">${c.cta}</button>
          </div>
        </div>
      `;
      break;

    case 'form':
      html += `
        <div style="background-color:#fff; border-radius:1.5rem; padding:2rem; box-shadow:0 10px 15px -3px rgba(0,0,0,0.05); max-width:28rem; margin:0 auto; text-align:left;">
          ${c.title ? `<h3 style="font-size:1.5rem; font-weight:800; margin-bottom:1.5rem;">${c.title}</h3>` : ''}
          <div style="display:flex; flex-direction:column; gap:1rem;">
             <input type="text" placeholder="Nama" style="width:100%; padding:1rem; border-radius:0.75rem; border:1px solid #cbd5e1; font-size:1rem; outline:none;" />
             <input type="text" placeholder="No. WhatsApp" style="width:100%; padding:1rem; border-radius:0.75rem; border:1px solid #cbd5e1; font-size:1rem; outline:none;" />
             <button style="width:100%; padding:1rem; background-color:${primaryColor}; color:#fff; border:none; border-radius:0.75rem; font-size:1.125rem; font-weight:700; cursor:pointer; margin-top:0.5rem;">${c.cta}</button>
          </div>
        </div>
      `;
      break;

    case 'feature_grid':
      html += `
        ${c.title ? `<h2 style="font-size:2rem; font-weight:800; margin-bottom:2.5rem; text-align:center; letter-spacing:-0.025em;">${c.title}</h2>` : ''}
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:1.5rem;">
          ${(c.items || []).map((item:any) => `
            <div style="background-color:#fff; border-radius:1rem; padding:1.5rem; border:1px solid #e2e8f0; text-align:center;">
               <h3 style="font-size:1.125rem; font-weight:700; margin-bottom:0.5rem; color:${primaryColor};">${item.title}</h3>
               <p style="margin:0; font-size:0.9375rem; line-height:1.6; color:#64748b;">${item.desc}</p>
            </div>
          `).join('')}
        </div>
      `;
      break;

    case 'slider':
    case 'includes_list':
      html += `
        ${c.title ? `<h2 style="font-size:2rem; font-weight:800; margin-bottom:2rem; letter-spacing:-0.025em;">${c.title}</h2>` : ''}
        <div style="display:flex; flex-direction:column; gap:1rem; text-align:left;">
          ${(c.items || []).map((item:any) => `
            <div style="background-color:#fff; border-radius:0.75rem; padding:1rem 1.5rem; border:1px solid #e2e8f0; font-weight:600; display:flex; align-items:center; gap:1rem; color:#0f172a;">
              <span style="color:${primaryColor};">${checkIcon}</span>
              ${item}
            </div>
          `).join('')}
        </div>
      `;
      break;

    case 'trust':
      html += `
        <div style="text-align:center;">
          <p style="font-size:0.875rem; font-weight:700; text-transform:uppercase; color:#64748b; margin-bottom:0.5rem; letter-spacing:0.1em;">${c.title}</p>
          <div style="font-size:1.5rem; letter-spacing:0.5rem;">${c.emoji}</div>
        </div>
      `;
      break;

    case 'columns':
      html += `
        <div style="display:flex; flex-wrap:wrap; gap:2rem;">
          <div style="flex:1; min-width:280px;">${c.left}</div>
          <div style="flex:1; min-width:280px;">${c.right}</div>
        </div>
      `;
      break;

    case 'container':
      html += `
        <div style="background-color:#fff; border-radius:1.5rem; padding:2rem; border:1px solid #e2e8f0;">
          ${c.text}
        </div>
      `;
      break;

    case 'promo':
      html += `
        <div style="text-align:center;">
          <s style="color:#ef4444; margin-right:0.5rem; font-size:1.25rem;">${c.normal}</s>
          <b style="font-size:2rem; color:${primaryColor};">${c.promo}</b>
        </div>
      `;
      break;

    case 'icon':
      html += `
        <div style="font-size:4rem; text-align:center;">${c.emoji}</div>
      `;
      break;

    case 'footer_cta':
      html += `
        <div style="background-color:${primaryColor}; border-radius:1.5rem; padding:4rem 2rem; box-shadow:0 20px 25px -5px ${primaryColor}40; color:#fff; text-align:center;">
          <h2 style="font-size:2.5rem; font-weight:800; margin-bottom:2rem; letter-spacing:-0.025em; line-height:1.2;">${c.headline}</h2>
          <a href="${c.url || '#'}" style="display:inline-block; padding:1.25rem 2.5rem; border-radius:0.75rem; background-color:#ffffff; color:${primaryColor}; font-weight:800; text-decoration:none; font-size:1.125rem; box-shadow:0 10px 15px -3px rgba(0,0,0,0.1); transition:all 0.2s;">${c.cta}</a>
        </div>
      `;
      break;

    // Additional generic blocks
    case 'text':
      html += `<p style="font-size:1.125rem; line-height:1.8; margin:0; white-space:pre-wrap;">${c.text}</p>`;
      break;
    
    case 'image':
      html += `<img src="${c.url}" alt="image" style="width:100%; max-width:100%; height:auto; border-radius:1rem; box-shadow:0 10px 15px -3px rgba(0,0,0,0.1);" />`;
      break;

    case 'button':
      html += `<a href="${c.url || '#'}" style="display:inline-block; padding:1rem 2rem; border-radius:0.75rem; background-color:${primaryColor}; color:#ffffff; font-weight:700; text-decoration:none; font-size:1.125rem; box-shadow:0 10px 15px -3px ${primaryColor}40;">${c.cta}</a>`;
      break;

    case 'divider':
      html += `<hr style="border:none; border-top:1px solid #e2e8f0; margin:0; width:100%;" />`;
      break;

    case 'custom':
      html += c.html;
      break;

    default:
      html += `<div style="padding:2rem; border:1px dashed #cbd5e1; border-radius:0.5rem; text-align:center; color:#64748b;">Block: ${type.replace('_', ' ')} (Render belum diimplementasikan sepenuhnya)</div>`;
      break;
  }

  html += `</div></div>`;
  return html;
}
