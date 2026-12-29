const PLACEHOLDER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
<rect width="600" height="600" fill="#f5f5f4"/>
<g fill="none" stroke="#a8a29e" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
<path d="M262 318c0-24-32-38-32-80a70 70 0 0 1 140 0c0 42-32 56-32 80z"/>
<path d="M266 346h68M280 372h40"/>
</g>
<text x="300" y="440" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#78716c">Photo Coming Soon</text>
</svg>`;

// Shown when a product has no usable photo. Not cached, so a newly uploaded photo appears at once.
export const sendPlaceholderImage = (res) => {
  res.set('Content-Type', 'image/svg+xml; charset=utf-8');
  res.set('Cache-Control', 'no-store');
  return res.status(200).send(PLACEHOLDER_SVG);
};
