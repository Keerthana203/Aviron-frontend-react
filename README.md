# Aviron Learning - React Website

React conversion of the Aviron Learning website. This is a **frontend-only** version for testing with `npm run dev`.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser to http://localhost:5173
```

## 📁 Project Structure

```
aviron-learning-react/
├── public/
│   ├── images/
│   │   ├── logo/          (Add your logo images here)
│   │   ├── hero/          (Add hero-student.png here)
│   │   ├── courses/       (Add mathematics-bg.jpg, science-bg.jpg, tamil-bg.jpg)
│   │   └── features/      (Add deer-icon.jpg here)
│   ├── icons/             (Add all icon SVGs here)
│   └── data/
│       └── testimonials.json  (Add your testimonials here)
├── src/
│   ├── components/
│   │   ├── Header.jsx / Header.module.css
│   │   ├── Hero.jsx / Hero.module.css
│   │   ├── Courses.jsx / Courses.module.css
│   │   ├── Features.jsx / Features.module.css
│   │   ├── About.jsx / About.module.css
│   │   ├── Testimonials.jsx / Testimonials.module.css
│   │   ├── Contact.jsx / Contact.module.css
│   │   └── Footer.jsx / Footer.module.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
└── package.json
```

## 📸 Adding Images

### Required Images:

1. **Logo** → `/public/images/logo/aviron-logo.svg`
2. **Hero** → `/public/images/hero/hero-student.png`
3. **Courses:**
   - `/public/images/courses/mathematics-bg.jpg`
   - `/public/images/courses/science-bg.jpg`
   - `/public/images/courses/tamil-bg.jpg`
4. **Features** → `/public/images/features/deer-icon.jpg`

### Required Icons:

- `/public/icons/conceptual-clarity.svg`
- `/public/icons/flexible-learning.svg`
- `/public/icons/exam-strategies.svg`
- `/public/icons/free-worksheets.svg`
- `/public/icons/free-demo.svg`
- `/public/icons/facebook.svg`
- `/public/icons/instagram.svg`
- `/public/icons/youtube.svg`
- `/public/icons/location.svg`
- `/public/icons/phone.svg`
- `/public/icons/email.svg`

**Note:** Placeholder fallbacks are configured. The site will work without images, but add them for the complete look.

## 📝 Adding Testimonials

Edit `/public/data/testimonials.json`:

```json
[
  {
    "id": 1,
    "name": "Parent Name",
    "text": "Your testimonial text here..."
  }
]
```

Leave it as `[]` if you'll add testimonials later. Default testimonials will show.

## ✨ Features

### Working Features:
- ✅ Sticky header with scroll animation
- ✅ Active navigation on scroll
- ✅ Smooth scroll to sections
- ✅ Course cards with hover effects
- ✅ Feature items with hover effects
- ✅ Testimonials carousel (auto-slide, dots, swipe)
- ✅ Contact form with phone validation
- ✅ Success modal on form submit
- ✅ Fully responsive design

### Contact Form:
- Validates 10-digit phone numbers
- Shows error messages
- Logs to console (no backend yet)
- Success modal appears for 3 seconds
- Form clears after submit

## 🔧 Modifying the Contact Form

To add Student Name or Grade dropdown later:

1. Open `src/components/Contact.jsx`
2. Update `formData` state
3. Add new form fields in JSX
4. Update validation if needed

## 🌐 Adding Backend

When ready to add backend:

1. Install axios: `npm install axios`
2. Create API service file
3. Update form submit handler in `Contact.jsx`
4. Replace `console.log` with actual API call

## 📱 Responsive Breakpoints

- Desktop: 1200px+ (3 course cards, 3 testimonials)
- Tablet: 768-1024px (2 cards, 2 testimonials)
- Mobile: <768px (1 card, 1 testimonial)

## 🎨 Color Scheme

- Primary Yellow: #F8CC1B
- Black: #000000
- White: #FFFFFF
- Cream (Header/Hero): #FFF7D7
- Light Gray (Sections): #F9FAFB
- Footer Cream: #FDF8E4

## 🛠️ Tech Stack

- React 18
- Vite
- CSS Modules
- Google Fonts (Poppins)

## 📦 Build for Production

```bash
npm run build
```

Output will be in `/dist` folder.

## 🐛 Troubleshooting

**Images not showing?**
- Check file paths in `/public/images/`
- Check file names match exactly
- Fallback placeholders will show if images missing

**Carousel not working?**
- Check `/public/data/testimonials.json` exists
- Must be valid JSON format
- Empty array `[]` is fine, defaults will load

**Form not submitting?**
- Check browser console (F12)
- Should see form data logged
- Phone must be exactly 10 digits

## 📞 Support

For issues or questions, check:
1. Browser console for errors (F12)
2. All files are in correct directories
3. `npm install` completed successfully

---

**Built with ❤️ for Aviron Learning**
