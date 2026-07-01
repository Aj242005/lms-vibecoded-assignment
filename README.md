# Exceptionals - Premium Learning Management System 🎓

A modern, feature-rich Learning Management System (LMS) built with React, Framer Motion, GSAP, and Clerk authentication. This project showcases premium animations, micro-interactions, and a beautiful UI/UX design inspired by leading platforms like Udemy and Coursera.

## ✨ Features

### Core Functionality
- 📚 **Course Catalog** - Browse and filter courses by category and sort options
- 🎥 **Video Player** - Smooth video learning experience with progress tracking
- 📊 **Dashboard** - Track learning progress with animated statistics
- 🏆 **Gamification** - Achievements, progress rings, and confetti celebrations
- 🔐 **Authentication** - Secure user authentication with Clerk
- 📱 **Responsive Design** - Works beautifully on all devices

### Premium Animations & Effects
- **Framer Motion Animations**
  - 3D tilt hover effects on course cards
  - Staggered animations for smooth reveals
  - Spring physics for natural motion
  - Page transitions and layout animations
  - Gesture-based interactions (hover, tap, drag)

- **GSAP Animations**
  - Scroll-triggered animations with ScrollTrigger
  - Animated number counters
  - Circular progress rings with SVG path animation
  - Smooth parallax effects

- **Modern Design Patterns**
  - Glassmorphism effects throughout
  - Gradient backgrounds and overlays
  - Smooth micro-interactions
  - Achievement unlock animations with confetti
  - Loading states and skeleton screens

### Accessibility
- ♿ **Reduced Motion Support** - Respects user's `prefers-reduced-motion` preference
- ⌨️ **Keyboard Navigation** - Full keyboard support
- 🎯 **ARIA Labels** - Proper semantic HTML and ARIA attributes

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- A Clerk account (free tier available at [clerk.com](https://clerk.com))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd logicmojo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Clerk Authentication**
   - Create a free account at [https://clerk.com](https://clerk.com)
   - Create a new application in the Clerk Dashboard
   - Copy your Publishable Key
   - Create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local
   ```
   - Add your Clerk Publishable Key to `.env.local`:
   ```
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎨 Key Technologies

- **React 18** - Modern React with Hooks
- **Vite** - Fast build tool and dev server
- **Framer Motion** - Production-ready animation library
- **GSAP** - Professional-grade animations
- **Clerk** - Complete user authentication
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library
- **React Rewards** - Celebration effects (confetti)

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.jsx
│   ├── ProtectedRoute.jsx
│   └── *.css
├── pages/              # Page components
│   ├── Home.jsx        # Course catalog with 3D cards
│   ├── CoursePage.jsx  # Course details with animations
│   ├── Dashboard.jsx   # User dashboard with gamification
│   ├── VideoPlayer.jsx # Video learning interface
│   ├── SignIn.jsx      # Clerk sign-in page
│   ├── SignUp.jsx      # Clerk sign-up page
│   └── *.css
├── data/               # Static data
│   └── courses.js      # Course catalog data
├── utils/              # Utility functions
│   ├── animations.js   # Framer Motion presets
│   ├── hooks.js        # Custom React hooks
│   ├── gsapAnimations.js # GSAP helper functions
│   └── accessibility.js  # Accessibility utilities
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🎯 Key Components

### Home Page
- **Animated Course Grid** - 3D tilt effect on hover with mouse tracking
- **Staggered Reveals** - Cards animate in sequence as you scroll
- **Category Filters** - Smooth transitions between categories
- **Animated Statistics** - Numbers count up with GSAP

### Course Page
- **3D Parallax Hero** - Dynamic course header with depth
- **Animated Curriculum** - Smooth expand/collapse with layout animations
- **Progress Tracking** - Visual progress bars with spring physics
- **Glassmorphism Card** - Sticky course info card with frosted glass effect

### Dashboard
- **Circular Progress Rings** - SVG animations with gradient strokes
- **Achievement System** - Unlock badges with confetti celebrations
- **Animated Counters** - GSAP-powered number animations
- **Staggered Cards** - Course cards reveal in sequence

### Video Player
- **Smooth Transitions** - Directional slide animations between lessons
- **Animated Sidebar** - Slide-in/out curriculum navigation
- **Progress Tracking** - Real-time lesson completion tracking
- **Loading States** - Smooth spinner during video load

## 🎬 Animation Utilities

### Framer Motion Presets (`utils/animations.js`)
```javascript
import { fadeInUp, cardHover, staggerContainer } from './utils/animations';

// Use pre-built animation variants
<motion.div variants={fadeInUp} initial="initial" animate="animate">
  Content
</motion.div>
```

### Custom Hooks (`utils/hooks.js`)
```javascript
import { useReducedMotion, useCountUp, use3DTilt } from './utils/hooks';

// Respect user motion preferences
const prefersReducedMotion = useReducedMotion();

// Animated counter
const count = useCountUp(1234, 2000);

// 3D tilt effect
const tilt = use3DTilt();
<motion.div {...tilt}>Tiltable Card</motion.div>
```

### GSAP Helpers (`utils/gsapAnimations.js`)
```javascript
import { counterAnimation, progressRingAnimation } from './utils/gsapAnimations';

// Animate numbers
counterAnimation(element, 5000, 2, '+');

// Animate circular progress
progressRingAnimation(svgCircle, 75, 1.5);
```

## 🔐 Authentication Flow

The app uses Clerk for secure authentication:

1. **Protected Routes** - `/dashboard` and `/learn/*` require authentication
2. **Sign In/Sign Up** - Beautiful animated auth pages
3. **User Profile** - Clerk's UserButton component in header
4. **Per-User Data** - Course enrollment stored by user ID

## 🎮 Gamification Features

- **Quick Learner** - Complete your first lesson (confetti 🎉)
- **Progress Master** - Reach 50% in any course
- **Course Collector** - Enroll in 3+ courses
- **Animated Badges** - Scale and rotate on unlock
- **Confetti Effects** - React Rewards celebrations

## 🎨 Design Philosophy

This LMS follows modern design principles:

1. **Performance First** - Only animate `transform` and `opacity` for 60fps
2. **Spring Physics** - Natural, organic motion with Framer Motion springs
3. **Accessibility** - Full `prefers-reduced-motion` support
4. **Visual Hierarchy** - Glassmorphism and depth for clear structure
5. **Micro-interactions** - Delightful details on every interaction

## 📱 Responsive Design

- **Mobile-First** - Optimized for all screen sizes
- **Adaptive Animations** - Simplified on mobile for performance
- **Touch-Friendly** - Large tap targets and gesture support
- **Progressive Enhancement** - Works without JavaScript

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Vercel/Netlify
1. Connect your Git repository
2. Add environment variable: `VITE_CLERK_PUBLISHABLE_KEY`
3. Build command: `npm run build`
4. Output directory: `dist`

## 📚 Learning Resources

- [Framer Motion Documentation](https://www.framer.com/motion/)
- [GSAP Documentation](https://gsap.com/docs/v3/)
- [Clerk Documentation](https://clerk.com/docs)
- [React Documentation](https://react.dev)

## 🤝 Contributing

This is a learning project created for the LogicMojo LMS Design Assignment. Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Use as learning material

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from Udemy, Coursera, and MasterClass
- Animation patterns from Awwwards and Dribbble
- Icons by Lucide
- Authentication by Clerk
- Sample course images from Unsplash

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Check the documentation
- Review the code comments

---

**Built with ❤️ using modern web technologies and design patterns**

*Transforming education through beautiful, performant user experiences* ✨
