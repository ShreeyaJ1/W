# Sweet Crumbs Bakery Website

A beautiful, editable static website for your bakery. Perfect for showcasing your fresh baked goods, menu, and story!

## 🎯 Quick Start

1. **Open the website**: Double-click `index.html` to view in your browser
2. **Edit content**: Modify `assets/content.json` to customize all text, prices, and contact info
3. **Replace images**: Add your photos to `assets/images/` folder
4. **Customize colors**: Edit the CSS variables in `assets/styles.css`

## 📝 How to Edit Content

### All text, prices, and contact information is stored in one file: `assets/content.json`

**To change your bakery name and tagline:**
```json
"site": {
  "bakeryName": "Your Bakery Name Here",
  "tagline": "Your Tagline Here"
}
```

**To update your hero section:**
```json
"hero": {
  "title": "Your Main Headline",
  "subtitle": "Your subtitle text"
}
```

**To modify menu items and prices:**
```json
"menu": {
  "sections": [
    {
      "name": "Cakes",
      "items": [
        {
          "name": "Your Cake Name",
          "price": "₹XXX",
          "image": "assets/images/your-image.jpg"
        }
      ]
    }
  ]
}
```

**To update contact information:**
```json
"about": {
  "ownerName": "Your Name",
  "address": "Your Full Address",
  "hours": "Your Opening Hours",
  "phone": "Your Phone Number",
  "email": "your@email.com"
}
```

## 🖼️ Adding Your Images

### Replace these placeholder images in `assets/images/`:

**Essential Images:**
- `logo.png` - Your bakery logo (60x60px)
- `hero-bakery.jpg` - Main banner image (1920x1080px)
- `owner-eashan.jpg` - Your photo (300x300px)

**Gallery Images (300x300px each):**
- `gallery-croissants.jpg`
- `gallery-cakes.jpg`  
- `gallery-bread-loaves.jpg`
- `gallery-pastries.jpg`
- `gallery-cookies.jpg`
- `gallery-muffins.jpg`

**Menu Item Images (200x200px each):**
- All cake images: `cake-chocolate-truffle.jpg`, `cake-red-velvet.jpg`, etc.
- All pastry images: `pastry-croissant.jpg`, `pastry-eclair.jpg`, etc.
- All bread images: `bread-sourdough.jpg`, `bread-baguette.jpg`, etc.

**Tips for Great Photos:**
- Use warm, natural lighting
- Keep backgrounds clean and simple  
- Show your food at its most appetizing
- Maintain consistent style across all images

## 🎨 Customizing Colors and Fonts

### To change colors, edit the CSS variables in `assets/styles.css`:

```css
:root {
    /* Change these colors to match your brand */
    --color-primary: #f4a6cd;      /* Main pink color */
    --color-secondary: #ffeaa7;     /* Cream yellow */
    --color-accent: #dda0dd;        /* Purple accent */
    --color-warm-brown: #8b4513;    /* Brown for text */
    --color-cream: #fff8dc;         /* Background cream */
}
```

### To change the cute headline font:

1. Find a font you like (try Google Fonts for free options)
2. Download the WOFF2 version
3. Replace `assets/fonts/CuteSans.woff2` with your font file
4. Update the font name in `assets/styles.css` if needed

## 📱 Mobile-Friendly Design

The website automatically adapts to all screen sizes:
- **Desktop**: Full layout with multiple columns
- **Tablet**: Adjusted spacing and grid layouts
- **Mobile**: Single column, touch-friendly navigation

## 🛠️ Advanced Customization

### Adding/Removing Menu Sections:

To add a new section (like "Cookies"), add this to the menu sections in `content.json`:

```json
{
  "name": "Cookies",
  "items": [
    {
      "name": "Chocolate Chip",
      "price": "₹50",
      "image": "assets/images/cookie-chocolate-chip.jpg"
    }
  ]
}
```

### Adding More Gallery Images:

Simply add new image paths to the gallery array:

```json
"gallery": [
  "assets/images/gallery-croissants.jpg",
  "assets/images/gallery-your-new-image.jpg"
]
```

### Changing Social Media Links:

Update the social section with your actual profile URLs:

```json
"social": {
  "instagram": "https://instagram.com/yourbakery",
  "facebook": "https://facebook.com/yourbakery",
  "whatsapp": "https://wa.me/919876543210"
}
```

## 🚀 Publishing Your Website

### Option 1: Simple Web Hosting
Upload all files to any web hosting service:
- Keep the folder structure intact
- Upload `index.html` to the root directory
- Upload `assets/` folder with all contents

### Option 2: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in repository settings
4. Your site will be available at `username.github.io/repository-name`

### Option 3: Netlify (Free)
1. Drag and drop your entire folder to [Netlify.com](https://netlify.com)
2. Get an instant live website
3. Easy to update by dragging new versions

## 📞 Need Help?

This website is designed to be beginner-friendly. If you need help:

1. **Check the browser console** (F12) for any error messages
2. **Validate your JSON** at [jsonlint.com](https://jsonlint.com) if content doesn't appear
3. **Ensure all image files exist** in the correct paths
4. **Test on multiple browsers** to ensure compatibility

## 📋 File Structure

```
sweet-crumbs-bakery/
├── index.html              # Main website file
├── assets/
│   ├── styles.css          # All styling and colors
│   ├── script.js           # Website functionality  
│   ├── content.json        # All editable content
│   ├── images/             # Your photos go here
│   └── fonts/              # Custom fonts
└── README.md               # This guide
```

## ✨ Features Included

- **Responsive Design** - Works on all devices
- **Smooth Scrolling** - Navigation smoothly scrolls to sections
- **Copy Address Button** - Customers can easily copy your address
- **Accessible** - Screen reader friendly and keyboard navigable
- **Fast Loading** - Optimized for quick loading times
- **No External Dependencies** - Everything loads locally

---

**Enjoy your new bakery website! 🧁**

Remember to update your content regularly to keep customers engaged with seasonal items, special offers, and fresh photos of your delicious creations.