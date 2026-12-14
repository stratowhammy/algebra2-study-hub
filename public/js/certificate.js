// Trophy Case SVG Cups & Canvas PNG Certificate Generator (ZERO PII)

export function trophyCupSVG(tier, size = 44) {
  if (!tier) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="19" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="2"/>
      <path d="M17 24l5 5 10-10" stroke="#64748B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }
  const palette = tier === 'gold'
    ? { main: '#F59E0B', light: '#FDE68A', dark: '#B45309', rim: '#FBBF24' }
    : tier === 'silver'
    ? { main: '#94A3B8', light: '#E2E8F0', dark: '#475569', rim: '#CBD5E1' }
    : { main: '#D97706', light: '#FED7AA', dark: '#92400E', rim: '#F59E0B' };

  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
    <path d="M13 10h22v10c0 6.5-4.8 11.5-11 11.5S13 26.5 13 20V10z" fill="${palette.main}" stroke="${palette.dark}" stroke-width="2"/>
    <path d="M13 13H8c0 5 2 8 5 9" stroke="${palette.dark}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M35 13h5c0 5-2 8-5 9" stroke="${palette.dark}" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="21" y="31.5" width="6" height="6" fill="${palette.main}" stroke="${palette.dark}" stroke-width="1.8"/>
    <rect x="15" y="37.5" width="18" height="4.5" rx="2" fill="${palette.dark}"/>
    <path d="M17 13h14v4c0 3.5-2.5 6.5-7 7.5" stroke="${palette.light}" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}

export function trophyLabel(tier) {
  if (tier === 'gold') return 'Gold Cup (0 Wrong)';
  if (tier === 'silver') return 'Silver Cup (1 Wrong)';
  if (tier === 'bronze') return 'Bronze Cup (2 Wrong)';
  return 'Certificate Earned';
}

export function renderCertificateCanvas(cert, accountNumber) {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1100;
  const ctx = canvas.getContext('2d');

  // Cream & Indigo formal background
  const grad = ctx.createLinearGradient(0, 0, 1600, 1100);
  grad.addColorStop(0, '#FFFDF7');
  grad.addColorStop(1, '#F8FAFF');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1600, 1100);

  // Outer ornate borders
  ctx.strokeStyle = '#312E81';
  ctx.lineWidth = 14;
  ctx.strokeRect(42, 42, 1516, 1016);

  ctx.strokeStyle = cert.trophy_tier === 'gold' ? '#D97706' : cert.trophy_tier === 'silver' ? '#64748B' : cert.trophy_tier === 'bronze' ? '#B45309' : '#0D9488';
  ctx.lineWidth = 5;
  ctx.strokeRect(64, 64, 1472, 972);

  // Corner diamonds
  const corners = [[64, 64], [1536, 64], [64, 1036], [1536, 1036]];
  ctx.fillStyle = '#312E81';
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 14);
    ctx.lineTo(cx + 14, cy);
    ctx.lineTo(cx, cy + 14);
    ctx.lineTo(cx - 14, cy);
    ctx.closePath();
    ctx.fill();
  }

  // Header Badge
  ctx.fillStyle = '#4F46E5';
  ctx.fillRect(620, 118, 360, 44);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 20px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ALGEBRA 2', 800, 147);

  // Title
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 56px Georgia, serif';
  ctx.fillText('Certificate of Completion', 800, 245);

  ctx.fillStyle = '#475569';
  ctx.font = '400 24px Verdana, sans-serif';
  ctx.fillText('AWARDED TO STUDENT ACCOUNT', 800, 315);

  // Numeric Account Number (ZERO PII)
  ctx.fillStyle = '#312E81';
  ctx.font = '700 58px monospace';
  ctx.fillText(`Account #${accountNumber}`, 800, 395);

  // Divider
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(420, 425);
  ctx.lineTo(1180, 425);
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.font = '400 24px Verdana, sans-serif';
  ctx.fillText('has successfully completed the review assessment for', 800, 480);

  // Module & Section Title
  const modLabel = `Module ${String(cert.module_id || '').replace(/^mod/i, '')}`;
  ctx.fillStyle = '#0D9488';
  ctx.font = '700 32px Verdana, sans-serif';
  ctx.fillText(`${modLabel} · ${cert.section_title}`, 800, 545);

  // Score & Cup Badge Box
  const pct = cert.total > 0 ? Math.round((cert.best_score / cert.total) * 100) : 100;
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(430, 595, 740, 120);
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.strokeRect(430, 595, 740, 120);

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 30px Verdana, sans-serif';
  ctx.fillText(`Best Score: ${cert.best_score} / ${cert.total} (${pct}%)`, 800, 645);

  const cupText = cert.trophy_tier === 'gold'
    ? 'AWARDED: GOLD CUP (0 WRONG ANSWERS)'
    : cert.trophy_tier === 'silver'
    ? 'AWARDED: SILVER CUP (1 WRONG ANSWER)'
    : cert.trophy_tier === 'bronze'
    ? 'AWARDED: BRONZE CUP (2 WRONG ANSWERS)'
    : 'SECTION REVIEW COMPLETED';

  ctx.fillStyle = cert.trophy_tier === 'gold' ? '#B45309' : cert.trophy_tier === 'silver' ? '#475569' : cert.trophy_tier === 'bronze' ? '#92400E' : '#059669';
  ctx.font = '700 22px Verdana, sans-serif';
  ctx.fillText(cupText, 800, 690);

  // Trophy Seal Circle
  const sealX = 800, sealY = 825;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 64, 0, Math.PI * 2);
  ctx.fillStyle = cert.trophy_tier === 'gold' ? '#FEF3C7' : cert.trophy_tier === 'silver' ? '#F1F5F9' : cert.trophy_tier === 'bronze' ? '#FFEDD5' : '#D1FAE5';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = cert.trophy_tier === 'gold' ? '#F59E0B' : cert.trophy_tier === 'silver' ? '#94A3B8' : cert.trophy_tier === 'bronze' ? '#D97706' : '#059669';
  ctx.stroke();

  ctx.fillStyle = ctx.strokeStyle;
  ctx.font = '700 22px Verdana, sans-serif';
  ctx.fillText(cert.trophy_tier ? cert.trophy_tier.toUpperCase() : 'COMPLETED', sealX, sealY + 8);

  // Footer metadata
  const dateStr = new Date(cert.updated_at || cert.earned_at).toLocaleDateString();
  ctx.fillStyle = '#475569';
  ctx.font = '600 18px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`Date Earned: ${dateStr}`, 110, 980);

  ctx.textAlign = 'right';
  ctx.fillText(`Certificate ID: ${cert.id}`, 1490, 980);

  return canvas;
}

export function downloadCertificatePNG(cert, accountNumber) {
  const canvas = renderCertificateCanvas(cert, accountNumber);
  const url = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = `certificate-${accountNumber}-${cert.module_id}-${cert.section_id}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
