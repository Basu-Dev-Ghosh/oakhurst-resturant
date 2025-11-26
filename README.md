# Oakhurst Grill and Whiskey 41 Lounge

A breathtaking, modern restaurant website built with Next.js 14+, TypeScript, Tailwind CSS 4, and Framer Motion.

## 🌟 Features

### Technical Stack
- **Next.js 16** with App Router
- **TypeScript** (strict mode)
- **Tailwind CSS 4** for styling
- **Framer Motion** for advanced animations
- **React Hook Form** for form validation
- Fully responsive, mobile-first design

### Visual Design
- ✨ **Parallax Hero Section** with floating particles and mouse-tracking effects
- 🎨 **Customizable Theme System** - easily change colors and fonts via config
- 🎭 **Smooth Scroll Animations** - elements fade in as users scroll
- 🖼️ **Image Lightbox Gallery** with keyboard navigation
- 🎠 **Auto-playing Testimonial Carousel**
- 💫 **Hover Effects & Micro-interactions** throughout
- 📱 **Mobile-optimized** navigation and layouts

### Pages
1. **Homepage** - Complete landing page with all sections
2. **Menu Page** - Filterable, searchable menu with badges
3. **About Page** - Timeline animation, team profiles, values
4. **Events Page** - Upcoming/past events, private event info
5. **Contact Page** - Form validation, hours, location info

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production
```bash
npm run build
npm start
```

## 🎨 Customization

### Theme Configuration
Edit `src/config/theme.config.ts` to customize:

```typescript
export const themeConfig = {
  colors: {
    primary: '#8B4513',      // Main brand color
    secondary: '#DAA520',    // Accent color
    // ... more colors
  },
  fonts: {
    heading: 'Playfair Display',
    body: 'Inter',
    accent: 'Dancing Script',
  },
}
```

### Global Styles
CSS variables in `app/globals.css` for:
- Colors and gradients
- Animation durations and easing
- Shadows and effects
- Custom animations

### Menu Data
Update menu items in `src/data/menuData.ts`:

```typescript
export const menuData: MenuItem[] = [
  {
    name: 'Your Dish',
    price: '$XX',
    description: 'Description here',
    category: 'Category',
    popular: true, // Optional badges
  },
]
```

## 📁 Project Structure

```
oakhurst/
├── app/                      # Next.js app directory
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── events/              # Events page
│   ├── menu/                # Menu page
│   ├── globals.css          # Global styles & animations
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Homepage
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx    # Sticky nav with scroll effects
│   │   │   └── Footer.tsx        # Footer component
│   │   ├── sections/
│   │   │   ├── Hero.tsx          # Parallax hero
│   │   │   ├── About.tsx         # About section
│   │   │   ├── MenuHighlights.tsx
│   │   │   ├── Gallery.tsx       # Lightbox gallery
│   │   │   ├── Testimonials.tsx  # Carousel
│   │   │   └── Location.tsx      # Contact info
│   │   └── ui/
│   │       ├── Button.tsx        # Reusable button
│   │       ├── Card.tsx          # Animated cards
│   │       ├── Container.tsx     # Max-width container
│   │       └── Section.tsx       # Section wrapper
│   ├── config/
│   │   └── theme.config.ts       # Theme configuration
│   └── data/
│       └── menuData.ts           # Menu items data
└── public/
    └── data.txt                  # Restaurant information
```

## 🎯 Key Components

### Navigation
- Sticky navigation with glass morphism effect
- Changes appearance on scroll
- Mobile-responsive hamburger menu
- Smooth transitions

### Hero Section
- Parallax background with multiple layers
- Mouse-tracking effects
- Floating particle animations
- Scroll indicator
- Auto-animating content

### Menu System
- Category filtering
- Real-time search
- Badge system (Popular, Spicy, Vegetarian, GF)
- Smooth transitions between filters

### Gallery
- Click to open lightbox
- Previous/Next navigation
- Keyboard controls (arrow keys, ESC)
- Image captions

### Testimonials
- Auto-playing carousel (5s intervals)
- Manual controls with pause
- Smooth slide transitions
- Star ratings

### Contact Form
- React Hook Form validation
- Real-time error display
- Success/error states
- Accessible inputs

## 🎨 Animation Features

### Scroll Animations
- **Fade In Up** - Elements slide up as they enter viewport
- **Scale In** - Cards scale up smoothly
- **Stagger Children** - Sequential animation of child elements

### Hover Effects
- **Card Hover** - Lift effect with shadow
- **Button Hover** - Scale and shadow changes
- **Image Reveal** - Zoom on hover

### Custom Animations
- **Float** - Continuous floating motion
- **Shimmer** - Loading skeleton effect
- **Pulse Glow** - Glowing effect for emphasis

## 📱 Responsive Design

Breakpoints (Tailwind):
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

Mobile optimizations:
- Touch-friendly navigation
- Optimized images
- Readable typography
- Click-to-call buttons
- Simplified layouts

## 🔧 Performance Optimizations

- **Next.js Image** component for optimized images
- **Lazy loading** for below-fold content
- **Code splitting** via Next.js routing
- **Font optimization** with next/font
- **Smooth 60fps animations** using Framer Motion

## 🌐 SEO Features

- Semantic HTML structure
- Meta tags in layout
- OpenGraph tags
- Proper heading hierarchy
- Alt text for images
- Structured data ready

## 🎁 Additional Features

- **Glass morphism** effects
- **Gradient text** effects
- **Custom scrollbar** styling
- **Selection styling** (highlight color)
- **Focus states** for accessibility
- **Loading states** and skeletons

## 📞 Restaurant Information

All restaurant data is centralized in `public/data.txt` including:
- Menu items and prices
- Hours of operation
- Contact information
- Staff bios
- Event information
- Restaurant history

## 🛠️ Technologies Used

- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS 4
- Framer Motion 12
- React Hook Form 7
- React Intersection Observer

## 📝 License

This website is created for Oakhurst Grill and Whiskey 41 Lounge.

## 🤝 Support

For questions or support, contact:
- **Phone**: (559) 641-2477
- **Email**: info@oakhurstgrillandwhiskey41.com
- **Address**: 40530 Highway 41, Oakhurst, CA 93644

---

Built with ❤️ using modern web technologies. Perfect for restaurants looking to make a stunning first impression online.
