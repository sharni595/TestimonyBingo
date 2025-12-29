# PWA Icon Generation Guide

## Required Icons

Your PWA needs the following icon files in the `public/` directory:

### Standard PWA Icons
- `pwa-64x64.png` (64x64px)
- `pwa-192x192.png` (192x192px)
- `pwa-512x512.png` (512x512px)

### iOS Icons
- `apple-touch-icon.png` (180x180px minimum)

## Quick Generation Options

### Option 1: Using Online Tools (Easiest)

1. **PWA Asset Generator** (https://www.pwabuilder.com/imageGenerator)
   - Upload a single 512x512px icon
   - Download all generated sizes
   - Place them in the `public/` folder

2. **RealFaviconGenerator** (https://realfavicongenerator.net/)
   - Upload your icon
   - Select "Progressive Web App"
   - Download and extract to `public/` folder

### Option 2: Using Sharp (CLI - Recommended for Developers)

Install Sharp globally:
```bash
npm install -g sharp-cli
```

Then generate all sizes from a source image:
```bash
# Place your source icon (ideally 1024x1024px) as source-icon.png
sharp -i source-icon.png -o pwa-64x64.png resize 64 64
sharp -i source-icon.png -o pwa-192x192.png resize 192 192
sharp -i source-icon.png -o pwa-512x512.png resize 512 512
sharp -i source-icon.png -o apple-touch-icon.png resize 180 180
```

### Option 3: Using ImageMagick

```bash
convert source-icon.png -resize 64x64 pwa-64x64.png
convert source-icon.png -resize 192x192 pwa-192x192.png
convert source-icon.png -resize 512x512 pwa-512x512.png
convert source-icon.png -resize 180x180 apple-touch-icon.png
```

### Option 4: Create a Simple Icon Manually

For testing, you can create a simple colored square with text:

1. Open any image editor (Paint, GIMP, Photoshop, Figma, etc.)
2. Create a new 512x512px image
3. Fill with a solid color (match your theme color: #4169e1)
4. Add text: "TB" or "🎯" centered
5. Save as PNG
6. Resize to other required sizes

## Icon Design Best Practices

### Design Guidelines
- **Simple and Bold**: Icons should be recognizable at small sizes
- **High Contrast**: Ensure the icon is visible on various backgrounds
- **No Text** (ideally): Text becomes unreadable at small sizes
- **Safe Zone**: Keep important elements within the center 80% of the icon
- **Square Format**: Design for a 1:1 aspect ratio

### Recommended Icon Concept for Testimony Bingo
Since this is a bingo game, consider:
- A bingo card/grid icon
- The 🎯 target emoji (simple and recognizable)
- A stylized "B" letter
- Bingo ball with number

### Maskable Icons
The 512x512 icon is marked as "maskable" in the manifest, which means:
- Android can crop it into different shapes (circle, squircle, etc.)
- Keep important content in the center "safe zone" (80% of canvas)
- Allow 10% padding on all sides
- Background should extend to edges

## Testing Your Icons

After generating and placing icons in `public/`:

1. **Run the dev server**: `npm run dev`
2. **Check browser DevTools**:
   - Open DevTools > Application/Storage tab
   - Click "Manifest" to verify all icons load
3. **Test installation**:
   - Chrome: Look for install prompt or use "Install app" from menu
   - iOS Safari: Share button > "Add to Home Screen"
4. **Lighthouse Audit**: Run PWA audit to check icon requirements

## Current Status

Your app is configured to use these icons. Once you generate and place them in the `public/` folder, the PWA will be fully functional with proper app icons on all devices.

## Fallback Plan

If you want to test immediately without custom icons, you can:
1. Copy the existing `vite.svg` and rename/resize it
2. Or use placeholder solid color PNGs
3. Replace with proper icons later

The app will work without icons, but won't look polished when installed.
