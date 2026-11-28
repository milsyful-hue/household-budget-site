// HomeBudget charts — small hand-written SVG charts, no library.
// donutChart(parts) draws a spending-by-category ring; barChart(rows)
// draws a simple monthly-spending bar chart. Both return SVG strings.

function donutChart(parts, size) {
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 14;
  const hole = radius - 26;
  const width = 220;
  const height = 220;
  let angle = -Math.PI / 2;
  let slices = '';
  for (const part of parts) {
    if (part.value <= 0) continue;
    const sweep = (part.value / total) * Math.PI * 2;
    const big = sweep > Math.PI ? 1 : 0;
    const x1 = cx + radius * Math.cos(angle);
    const y1 = cy + radius * Math.sin(angle);
    const x2 = cx + radius * Math.cos(angle + sweep);
    const y2 = cy + radius * Math.sin(angle + sweep);
    const ix1 = cx + hole * Math.cos(angle);
    const iy1 = cy + hole * Math.sin(angle);
    const ix2 = cx + hole * Math.cos(angle + sweep);
    const iy2 = cy + hole * Math.sin(angle + sweep);
    slices += '<path d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      ' A ' + radius + ' ' + radius + ' 0 ' + big + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
      ' L ' + ix2.toFixed(1) + ' ' + iy2.toFixed(1) +
      ' A ' + hole + ' ' + hole + ' 0 ' + big + ' 0 ' + ix1.toFixed(1) + ' ' + iy1.toFixed(1) +
      ' Z" fill="' + part.color + '"><title>' + part.label + ': $' +
      part.value.toFixed(2) + '</title></path>';
    angle += sweep;
  }
  const centre = '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" class="donut-total">$' +
    total.toLocaleString('en-US', { maximumFractionDigits: 0 }) + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" class="donut-label">spent in Nov</text>';
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="' + size + '" height="' + size +
    '" role="img" aria-label="Spending by category, total $' + total.toFixed(2) + '">' +
    slices + centre + '</svg>';
}

function barChart(rows, width, height) {
  const padLeft = 8;
  const padBottom = 26;
  const padTop = 14;
  const max = Math.max.apply(null, rows.map((row) => row.value)) * 1.1;
  const innerW = width - padLeft * 2;
  const innerH = height - padTop - padBottom;
  const gap = 10;
  const barW = (innerW - gap * (rows.length - 1)) / rows.length;
  let bars = '';
  let labels = '';
  rows.forEach((row, i) => {
    const barH = (row.value / max) * innerH;
    const x = padLeft + i * (barW + gap);
    const y = padTop + innerH - barH;
    const highlight = row.current ? ' class="bar-current"' : '';
    bars += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) +
      '" height="' + barH.toFixed(1) + '" rx="4" fill="' + (row.current ? '#d97706' : '#2f6f4f') +
      '"' + highlight + '><title>' + row.label + ': $' + row.value.toFixed(2) + '</title></rect>';
    labels += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" class="bar-label">' +
      row.label + '</text>';
    if (row.current) {
      bars += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 5).toFixed(1) +
        '" text-anchor="middle" class="bar-value">$' + row.value.toLocaleString('en-US', { maximumFractionDigits: 0 }) + '</text>';
    }
  });
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" height="' + height +
    '" role="img" aria-label="Monthly spending, June to November">' + bars + labels + '</svg>';
}
