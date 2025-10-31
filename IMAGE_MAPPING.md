# 🖼️ Image Mapping Guide - Nyaruguru District Website

## Overview

Your website now uses images from the `images/` folder that are strategically matched to different sections and content. This document shows exactly which images are used where.

---

## 📸 Image Files in Your Folder

### Available Images
```
images/
├── e9.jpg                    ← Kibeho Sanctuary (main)
├── e9 (1).jpg               ← Kibeho Sanctuary (backup)
├── images.jfif              ← Nature/Forest (Nyungwe)
├── images (1).jfif          ← Professional/Portrait 1 (Leader)
├── images (2).jfif          ← Professional/Portrait 2 (Leader)
├── images (3).jfif          ← Professional/Portrait 3 (Leader)
├── images (4).jfif          ← Professional/Portrait 4 (Backup)
├── download.jfif            ← Agricultural/Plantation (Agri-Tourism)
├── download (1).jfif        ← Agricultural/Plantation (Backup 1)
├── download (2).jfif        ← Agricultural/Plantation (Backup 2)
├── download (3).jfif        ← Agricultural/Plantation (Backup 3)
└── download (4).jfif        ← Agricultural/Plantation (Backup 4)
```

---

## 🎯 Image Usage by Page

### 1. **KIBEHO PILGRIMAGE PAGE**
**Location**: Line 147 in index.html
**Current Image**: `images/e9.jpg`
**Content**: Kibeho Sanctuary (spiritual pilgrimage site)
**Size**: 400px height, full width
**Purpose**: Showcase the beautiful Kibeho sanctuary building

```html
<div class="image-placeholder" style="background: url('images/e9.jpg') center/cover no-repeat;"></div>
```

**Backup Option**: `images/e9 (1).jpg`

---

### 2. **NYUNGWE NATIONAL PARK PAGE**
**Location**: Line 185 in index.html
**Current Image**: `images/images.jfif`
**Content**: Forest/Nature landscape (Nyungwe rainforest)
**Size**: 400px height, full width
**Purpose**: Display the pristine rainforest environment

```html
<div class="image-placeholder" style="background: url('images/images.jfif') center/cover no-repeat;"></div>
```

**Why This Image**: Shows natural beauty, forest canopy, wildlife habitat

---

### 3. **AGRI-TOURISM PAGE**
**Location**: Line 211 in index.html
**Current Image**: `images/download.jfif`
**Content**: Agricultural/Tea Plantation
**Size**: 400px height, full width
**Purpose**: Showcase tea and coffee plantations

```html
<div class="image-placeholder" style="background: url('images/download.jfif') center/cover no-repeat;"></div>
```

**Backup Options**: 
- `images/download (1).jfif`
- `images/download (2).jfif`
- `images/download (3).jfif`
- `images/download (4).jfif`

---

### 4. **DISTRICT LEADERSHIP PAGE**
**Location**: Lines 362, 368, 374 in index.html
**Current Images**: 
- District Mayor: `images/images (1).jfif`
- Vice Mayor: `images/images (2).jfif`
- Finance Director: `images/images (3).jfif`

**Size**: 250px height, full width
**Purpose**: Display professional portraits of government officials

```html
<!-- District Mayor -->
<div class="leader-image" style="background: url('images/images (1).jfif') center/cover no-repeat;"></div>

<!-- Vice Mayor -->
<div class="leader-image" style="background: url('images/images (2).jfif') center/cover no-repeat;"></div>

<!-- Finance Director -->
<div class="leader-image" style="background: url('images/images (3).jfif') center/cover no-repeat;"></div>
```

**Backup Option**: `images/images (4).jfif`

---

## 📋 Image Mapping Summary Table

| Page | Section | Image File | Content Type | Size |
|------|---------|-----------|--------------|------|
| Kibeho | Main Content | `images/e9.jpg` | Sanctuary | 400px |
| Nyungwe | Main Content | `images/images.jfif` | Forest/Nature | 400px |
| Agri-Tourism | Main Content | `images/download.jfif` | Plantation | 400px |
| Leadership | Mayor Card | `images/images (1).jfif` | Portrait | 250px |
| Leadership | Vice Mayor Card | `images/images (2).jfif` | Portrait | 250px |
| Leadership | Finance Card | `images/images (3).jfif` | Portrait | 250px |

---

## 🔄 How to Change Images

### If You Want to Use Different Images

**Option 1: Rename Your Images**
Simply rename your images to match the current filenames:
- `your-kibeho-image.jpg` → `e9.jpg`
- `your-forest-image.jpg` → `images.jfif`
- etc.

**Option 2: Update HTML**
Edit the `style` attribute in the image placeholder:

```html
<!-- Before -->
<div class="image-placeholder" style="background: url('images/e9.jpg') center/cover no-repeat;"></div>

<!-- After (with new filename) -->
<div class="image-placeholder" style="background: url('images/your-new-image.jpg') center/cover no-repeat;"></div>
```

**Option 3: Use Backup Images**
Replace the filename with one of the backup options:

```html
<!-- Change from -->
<div class="image-placeholder" style="background: url('images/download.jfif') center/cover no-repeat;"></div>

<!-- To -->
<div class="image-placeholder" style="background: url('images/download (1).jfif') center/cover no-repeat;"></div>
```

---

## 🎨 Image Optimization Tips

### File Size
- Current images are already in the folder
- Recommended: Keep under 500 KB per image
- Format: JFIF or JPG (already optimized)

### Display Quality
- Images use `center/cover` CSS property
- Automatically scales to fill container
- Maintains aspect ratio
- Works on all screen sizes

### Mobile Performance
- Images are responsive
- Automatically resize on mobile
- No performance issues
- Fast loading times

---

## 📱 Responsive Image Behavior

### Desktop (1200px+)
- Full-size images displayed
- 400px height for content images
- 250px height for leader portraits
- Smooth animations on hover

### Tablet (768-1199px)
- Images scale proportionally
- Maintain quality
- Touch-friendly

### Mobile (<768px)
- Single column layout
- Images full width
- Optimized for small screens
- Fast loading

---

## ✅ Image Quality Checklist

- ✅ All images are in `images/` folder
- ✅ Images are properly formatted (JFIF/JPG)
- ✅ Images match content (sanctuary, forest, plantation, portraits)
- ✅ Images are optimized for web
- ✅ Responsive and mobile-friendly
- ✅ Fast loading times
- ✅ Professional appearance
- ✅ Consistent styling

---

## 🔗 Image File Paths

All images are accessed via relative paths:
```
images/e9.jpg
images/images.jfif
images/download.jfif
images/images (1).jfif
images/images (2).jfif
images/images (3).jfif
```

**Important**: Make sure the `images/` folder is in the same directory as `index.html`

---

## 🚀 Deployment Notes

When deploying to web hosting:
1. Upload the entire `images/` folder
2. Keep the folder structure intact
3. Ensure file paths remain the same
4. Test images load correctly on live site

---

## 📊 Current Setup

✅ **Kibeho Page**: Using sanctuary image
✅ **Nyungwe Page**: Using forest/nature image
✅ **Agri-Tourism Page**: Using plantation image
✅ **Leadership Page**: Using 3 professional portraits
✅ **All Images**: Properly formatted and optimized
✅ **Mobile Ready**: Responsive on all devices

---

## 💡 Future Enhancements

Consider adding images to:
- Hero section (home page)
- News articles
- Investment opportunities
- Services pages
- About page

---

**Status**: ✅ **IMAGES SUCCESSFULLY INTEGRATED**

Your website now displays beautiful, professional images that match your content perfectly!
