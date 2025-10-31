# 🖼️ Adding Images to Nyaruguru District Website

## Overview

The website currently uses CSS gradients as placeholders. You can easily replace them with real images.

---

## How to Add Images

### Step 1: Save Your Images
1. Save your images in the same folder as `index.html`
2. Recommended format: `.jpg` or `.png`
3. Optimize image size (compress to reduce file size)

**Example filenames:**
- `kibeho-sanctuary.jpg` - Kibeho Sanctuary
- `nyungwe-forest.jpg` - Nyungwe National Park
- `tea-plantation.jpg` - Tea plantations
- `hero-background.jpg` - Hero section image

---

## Step 2: Update HTML

### For Hero Section (Home Page)
Find this line in `index.html`:
```html
<div class="hero-image" style="background: url('data:image/svg+xml,...);"></div>
```

Replace with:
```html
<div class="hero-image" style="background: url('kibeho-sanctuary.jpg') center/cover no-repeat;"></div>
```

### For Kibeho Page
Find:
```html
<div class="image-placeholder kibeho-image" style="background: linear-gradient(135deg, #87ceeb 0%, #e0f6ff 100%);..."></div>
```

Replace with:
```html
<div class="image-placeholder" style="background: url('kibeho-sanctuary.jpg') center/cover no-repeat;"></div>
```

### For Other Pages
Find each `.image-placeholder` div and replace:
```html
style="background: linear-gradient(135deg, #1e5631 0%, #2d7a4a 100%);"
```

With:
```html
style="background: url('your-image.jpg') center/cover no-repeat;"
```

---

## Image Locations in HTML

Search for these sections to add images:

1. **Hero Section** (Line ~76)
   - `.hero-image` - Main hero background

2. **Kibeho Page** (Line ~147)
   - `.content-image` - Sanctuary image

3. **Nyungwe Page** (Line ~185)
   - `.content-image` - Forest image

4. **Agri-Tourism Page** (Line ~211)
   - `.content-image` - Plantation image

---

## Image Optimization Tips

### File Size
- Keep images under 500 KB each
- Use `.jpg` for photos (smaller file size)
- Use `.png` for graphics (if needed)

### Dimensions
- Hero image: 1200x600px recommended
- Content images: 600x400px recommended
- Optimize with tools like:
  - TinyPNG.com
  - ImageOptim
  - Squoosh.app

### Quality
- Use high-quality images
- Professional photography recommended
- Consistent style across all images

---

## CSS Background Properties

The website uses CSS background properties:
```css
background: url('image.jpg') center/cover no-repeat;
```

**Breakdown:**
- `url('image.jpg')` - Image file path
- `center` - Center the image
- `/cover` - Scale to cover entire area
- `no-repeat` - Don't repeat the image

---

## Alternative: Using Image Tags

If you prefer using `<img>` tags instead of CSS backgrounds:

### Find this:
```html
<div class="image-placeholder" style="background: linear-gradient(...)"></div>
```

### Replace with:
```html
<img src="your-image.jpg" alt="Description" class="content-image">
```

### Add to CSS:
```css
.content-image {
    width: 100%;
    height: 400px;
    border-radius: 12px;
    object-fit: cover;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}
```

---

## Recommended Images

### For Kibeho Sanctuary
- Use the provided Kibeho Sanctuary image
- Shows the beautiful architecture
- Professional and inspiring

### For Nyungwe National Park
- Forest/jungle scenery
- Wildlife (if available)
- Canopy walkway
- Misty mountains

### For Tea Plantations
- Rolling green hills
- Tea picking scenes
- Plantation workers
- Beautiful landscapes

### For Hero Section
- Scenic Rwanda landscape
- Combination of nature and spirituality
- Inspiring and welcoming

---

## File Structure Example

```
nyrgr/
├── index.html
├── styles.css
├── script.js
├── kibeho-sanctuary.jpg      ← Add images here
├── nyungwe-forest.jpg
├── tea-plantation.jpg
├── hero-background.jpg
└── ... other files
```

---

## Testing Images

1. Save image in same folder as `index.html`
2. Update HTML with image filename
3. Refresh browser (Ctrl+F5 to clear cache)
4. Check if image appears
5. Adjust if needed

---

## Troubleshooting

### Image not showing?
- Check filename spelling (case-sensitive on servers)
- Verify image is in same folder
- Check browser console for errors (F12)
- Try absolute URL if relative path doesn't work

### Image looks stretched?
- Adjust image dimensions
- Use `object-fit: cover` in CSS
- Ensure image aspect ratio matches container

### Image loads slowly?
- Compress image file size
- Use `.jpg` instead of `.png`
- Optimize with TinyPNG or similar tool

### Image quality poor?
- Use higher resolution source
- Increase image dimensions
- Use professional photography

---

## Advanced: Using Image URLs

You can also use images from URLs:

```html
<div class="image-placeholder" style="background: url('https://example.com/image.jpg') center/cover no-repeat;"></div>
```

**Note:** Make sure the URL is publicly accessible and the website allows hotlinking.

---

## Best Practices

✅ **Do:**
- Use high-quality images
- Optimize file sizes
- Keep consistent style
- Test on mobile devices
- Use descriptive alt text

❌ **Don't:**
- Use low-resolution images
- Use overly large files
- Mix different styles
- Forget to optimize
- Use copyrighted images without permission

---

## Next Steps

1. Gather high-quality images
2. Optimize image sizes
3. Save images in project folder
4. Update HTML with image filenames
5. Test on all devices
6. Deploy to web hosting

---

For more help, see README.md or QUICKSTART.md
