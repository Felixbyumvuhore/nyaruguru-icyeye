# 📸 How to Add Your Images to the Website

## Images You Have

You provided 2 images:
1. **Kibeho Sanctuary** - The beautiful church/sanctuary building
2. **Website Design Reference** - Shows the layout design

---

## Quick Steps to Add Images

### Step 1: Save Your Images
1. Save the **Kibeho Sanctuary image** as `kibeho-sanctuary.jpg` in the project folder
2. Place it in: `c:\Users\developer\Desktop\nyrgr\`

### Step 2: Update the Kibeho Page

Open `index.html` and find the Kibeho section (around line 147):

**Current code:**
```html
<div class="image-placeholder kibeho-image" style="background: linear-gradient(135deg, #87ceeb 0%, #e0f6ff 100%); ..."></div>
```

**Replace with:**
```html
<div class="image-placeholder" style="background: url('kibeho-sanctuary.jpg') center/cover no-repeat;"></div>
```

### Step 3: Save and Refresh
1. Save `index.html`
2. Refresh your browser (Ctrl+F5)
3. The Kibeho Sanctuary image should now appear! ✅

---

## Where to Add Images

### Kibeho Page (Visit → Kibeho)
- **Location**: Line ~147 in index.html
- **Current**: Gradient placeholder
- **Add**: `kibeho-sanctuary.jpg`
- **Purpose**: Show the beautiful sanctuary

### Other Pages to Add Images

**Nyungwe National Park Page**
- Find: Line ~185 (`.content-image`)
- Add: Forest/nature image
- Example: `nyungwe-forest.jpg`

**Agri-Tourism Page**
- Find: Line ~211 (`.content-image`)
- Add: Tea plantation image
- Example: `tea-plantation.jpg`

**Hero Section (Home)**
- Find: Line ~76 (`.hero-image`)
- Add: Inspiring landscape
- Example: `hero-background.jpg`

---

## Complete Example

### Before (Gradient):
```html
<div class="image-placeholder" style="background: linear-gradient(135deg, #87ceeb 0%, #e0f6ff 100%);"></div>
```

### After (Real Image):
```html
<div class="image-placeholder" style="background: url('kibeho-sanctuary.jpg') center/cover no-repeat;"></div>
```

---

## File Organization

Your project folder should look like:
```
c:\Users\developer\Desktop\nyrgr\
├── index.html                    ← Main website
├── styles.css                    ← Styling
├── script.js                     ← Interactivity
├── kibeho-sanctuary.jpg          ← Your image here
├── nyungwe-forest.jpg            ← Add more images
├── tea-plantation.jpg            ← As needed
└── ... other files
```

---

## Image Preparation Tips

### For Kibeho Sanctuary Image
1. Make sure the image is clear and high-quality
2. Recommended size: 600x400 pixels
3. File format: `.jpg` (smaller file size)
4. File size: Keep under 500 KB

### How to Optimize:
- Use free tools like:
  - **TinyPNG.com** - Compress images
  - **Squoosh.app** - Optimize and resize
  - **ImageOptim** - Mac users

---

## Testing

### To verify images are working:

1. **Save image** in project folder
2. **Update HTML** with image filename
3. **Refresh browser** (Ctrl+F5 to clear cache)
4. **Check if image appears**

### If image doesn't show:
- Check filename spelling (must match exactly)
- Verify image is in same folder as index.html
- Try refreshing with Ctrl+Shift+Delete (clear cache)
- Check browser console (F12) for errors

---

## Next Steps

1. ✅ Save your Kibeho Sanctuary image as `kibeho-sanctuary.jpg`
2. ✅ Update line 147 in index.html with the image filename
3. ✅ Refresh browser to see the image
4. ✅ Repeat for other pages as desired
5. ✅ Deploy website with images

---

## Need More Images?

You can find free images at:
- **Unsplash.com** - Free high-quality photos
- **Pexels.com** - Free stock photos
- **Pixabay.com** - Free images
- **Wikimedia Commons** - Free images (check licenses)

Search for:
- "Rwanda landscape"
- "Forest canopy"
- "Tea plantation"
- "Mountain scenery"

---

## CSS Background Properties Explained

```css
background: url('kibeho-sanctuary.jpg') center/cover no-repeat;
```

- `url('kibeho-sanctuary.jpg')` - Path to your image
- `center` - Center the image
- `/cover` - Scale to fill the container
- `no-repeat` - Don't repeat the image

---

## Alternative: Using `<img>` Tags

If you prefer using HTML image tags:

```html
<img src="kibeho-sanctuary.jpg" alt="Kibeho Sanctuary" style="width: 100%; height: 400px; border-radius: 12px; object-fit: cover;">
```

---

## Support

For more detailed information:
- See **IMAGES_GUIDE.md** for comprehensive image guide
- See **README.md** for general documentation
- See **QUICKSTART.md** for quick setup

---

**Ready to add your images? Start with the Kibeho Sanctuary! 🎉**
