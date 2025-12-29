# Quick Start Guide - Mobile PWA Testing

## Immediate Next Steps

### 1. Generate Icons (5 minutes)

You need to create PWA icons before the app can be installed. Choose the easiest method:

#### Option A: Use PWABuilder (Easiest)
1. Go to https://www.pwabuilder.com/imageGenerator
2. Upload any square image (512x512px recommended)
3. Download the generated icons
4. Extract and copy these files to your `public/` folder:
   - pwa-64x64.png
   - pwa-192x192.png
   - pwa-512x512.png
   - apple-touch-icon.png (rename if needed from 180x180)

#### Option B: Use Placeholder Icons (For Testing)
Create simple solid color PNGs with text "TB" in any image editor, or use this online tool:
- https://www.favicon-generator.org/
- Create 512x512, then resize manually

### 2. Test Locally (2 minutes)

```bash
# Build the production version
npm run build

# Preview it
npm run preview
```

Open http://localhost:4173 in your browser.

**Check:**
- Page loads correctly
- Bingo game works
- Modal appears on win
- All buttons are tappable

### 3. Deploy to Vercel (5 minutes)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (from your project directory)
vercel
```

Follow the prompts (press Enter to accept defaults).

You'll get a URL like: `https://testimony-bingo.vercel.app`

### 4. Test on Mobile (5 minutes)

#### iOS (Safari)
1. Open the Vercel URL on your iPhone
2. Tap Share button (square with arrow)
3. Scroll down, tap "Add to Home Screen"
4. Tap "Add"
5. App icon appears on home screen
6. Open the app from home screen (should have no browser UI)

#### Android (Chrome)
1. Open the Vercel URL on your Android phone
2. Tap the menu (three dots)
3. Tap "Install app" or "Add to Home screen"
4. Confirm
5. App appears in app drawer
6. Open the app (should look like a native app)

### 5. Verify PWA Features

**On Mobile Device:**
- [ ] App installs successfully
- [ ] No browser UI when opened (standalone mode)
- [ ] Bingo grid fits perfectly on screen
- [ ] All tiles are easy to tap
- [ ] Text is readable without zooming
- [ ] Modal displays correctly
- [ ] Safe areas respected (on notched phones)
- [ ] Works offline (turn on airplane mode, reload)

## Troubleshooting

### "Icons not showing"
- Make sure all icon files are in the `public/` folder
- Rebuild: `npm run build`
- Redeploy: `vercel --prod`
- Clear browser cache
- Uninstall and reinstall the app

### "Can't install on iOS"
- Must use Safari (not Chrome)
- Must be deployed with HTTPS (local testing won't work)
- Look for Share button, not browser menu

### "Build fails"
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install

# Try building again
npm run build
```

## Development Workflow

### Making Changes
```bash
# Run dev server
npm run dev

# Make your changes
# Test at http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy
vercel --prod
```

### Testing Changes on Mobile
1. Make your changes locally
2. Deploy with `vercel`
3. Test on mobile device using Vercel URL
4. Iterate as needed

## Complete Setup (If Starting Fresh)

```bash
# Clone or navigate to project
cd TestimonyBingo

# Install dependencies
npm install

# Generate icons (see step 1 above)
# ...add icons to public/

# Run dev server to test
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to Vercel
vercel

# Test on mobile devices
```

## File Checklist

Before deploying, ensure these files exist:

```
TestimonyBingo/
├── public/
│   ├── pwa-64x64.png ✓ (generate this)
│   ├── pwa-192x192.png ✓ (generate this)
│   ├── pwa-512x512.png ✓ (generate this)
│   └── apple-touch-icon.png ✓ (generate this)
├── src/
│   ├── index.css ✓ (created)
│   ├── main.tsx ✓ (updated)
│   ├── App.tsx ✓ (existing)
│   ├── pages/
│   │   ├── Home.tsx ✓ (updated)
│   │   └── Game.tsx ✓ (updated)
│   └── components/
│       ├── BingoCard.tsx ✓ (updated)
│       └── WinModal.tsx ✓ (updated)
├── index.html ✓ (updated)
├── vite.config.ts ✓ (updated)
└── package.json ✓ (existing)
```

## Performance Check

After deploying, run a Lighthouse audit:

1. Open your deployed URL in Chrome
2. Open DevTools (F12)
3. Go to "Lighthouse" tab
4. Select "Mobile" device
5. Check "Progressive Web App"
6. Click "Generate report"

**Target Scores:**
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+
- PWA: Should pass all checks

## Common Commands Reference

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
vercel              # Deploy to preview URL
vercel --prod       # Deploy to production URL

# Troubleshooting
npm install         # Reinstall dependencies
npm run build       # Test if build works
```

## Success Criteria

You'll know everything is working when:
1. Build completes without errors ✓
2. App runs in browser ✓
3. Icons show in manifest (DevTools > Application > Manifest) ✓
4. Service worker registers (DevTools > Application > Service Workers) ✓
5. App installs on iOS (via Safari) ✓
6. App installs on Android (via Chrome) ✓
7. Installed app has no browser UI ✓
8. App works offline ✓
9. Lighthouse PWA score is passing ✓

## Next Level

Once basic PWA is working, consider:
- Custom domain (add to Vercel)
- Analytics (Google Analytics)
- Error tracking (Sentry)
- Custom install prompt
- Share screenshots with friends

## Help

If you get stuck:
1. Check IMPLEMENTATION_SUMMARY.md for overview
2. Check MOBILE_PWA_IMPLEMENTATION.md for detailed docs
3. Check browser console for errors
4. Verify all files are present
5. Try in incognito mode (fresh start)

## Estimated Time to Production

- Icon generation: 5 minutes
- Local testing: 5 minutes
- Deployment: 5 minutes
- Mobile testing: 10 minutes
- **Total: ~25 minutes**

You're ready to go! Start with generating icons, then follow the steps above.
