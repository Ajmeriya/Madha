# Madhav Green Valley - Website

A modern, premium website for Madhav Green Valley - 3 & 4 BHK Green Bungalows in Jamnagar.

## Features

- **Modern Premium Design**: Beautiful, contemporary UI with smooth animations and gradients
- **Fully Responsive**: Works perfectly on all devices (desktop, tablet, mobile)
- **Floor Plan Gallery**: Image placeholders ready for your floor plan photos
- **Sections Included**:
  - Hero section with project overview
  - Special offers and promotions
  - About section
  - Complete amenities listing
  - **Floor plans with image galleries** (3BHK and 4BHK)
  - Pricing information
  - Contact form and information
  - Footer with all project details

## Technologies Used

- React 18.2.0
- JavaScript (ES6+)
- CSS3 with modern features (Grid, Flexbox, Animations, Gradients)
- Google Fonts (Poppins)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Adding Floor Plan Images

To add your floor plan images:

1. Create the following directory structure:
```
public/
  images/
    floor-plans/
```

2. Add your floor plan images with these exact names:
   - `4bhk-1558-ground.jpg` - Ground floor plan for 4 BHK (1558.5 sq ft)
   - `4bhk-1558-first.jpg` - First floor plan for 4 BHK (1558.5 sq ft)
   - `4bhk-1402-ground.jpg` - Ground floor plan for 4 BHK (1402 sq ft)
   - `4bhk-1402-first.jpg` - First floor plan for 4 BHK (1402 sq ft)
   - `3bhk-1251-ground.jpg` - Ground floor plan for 3 BHK (1251 sq ft)
   - `3bhk-1251-first.jpg` - First floor plan for 3 BHK (1251 sq ft)

3. **Image Requirements**:
   - Format: JPG or PNG
   - Recommended size: 1200x900px or higher
   - Aspect ratio: 4:3 or 16:9 works best
   - File size: Optimize images to keep file size reasonable (< 500KB each)

4. The website will automatically display your images. If an image is missing, a placeholder will be shown.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
madhav-green-valley/
├── public/
│   ├── images/
│   │   └── floor-plans/     # Add your floor plan images here
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── SpecialOffer.js
│   │   ├── About.js
│   │   ├── Amenities.js
│   │   ├── FloorPlans.js    # Floor plans with image gallery
│   │   ├── Pricing.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Project Information

- **Project Name**: Madhav Green Valley
- **Location**: B/H Greenpine-2, Near Sandhiya Pull Naghedi, Jamnagar
- **Contact**: 94094 00034 | 97127 15991
- **Property Types**: 3 & 4 BHK Bungalows
- **Special Event**: Bhumipujan on 15/02/2026 (Mahashivratri)

## Design Features

✅ Modern gradient color scheme
✅ Smooth animations and transitions
✅ Premium card-based layouts
✅ Image galleries for floor plans
✅ Responsive navigation bar
✅ Interactive hover effects
✅ Professional typography
✅ Mobile-first responsive design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Madhav Green Valley. All rights reserved.
