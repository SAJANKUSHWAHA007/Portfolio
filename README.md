# Sajan Kushwaha - Premium 3D Creative Portfolio

A premium, modern, highly interactive 3D portfolio website built using **Next.js (App Router)**, **React Three Fiber (Three.js)**, **Material UI (MUI v6)**, **Framer Motion**, **GSAP ScrollTrigger**, and **Lenis Smooth Scroll**.

This portfolio features an Awwwards-inspired design focusing on rich aesthetics, dark/light modes, micro-interactions, responsive styling, and fluid WebGL 3D visualizations.

## 🛠️ Tech Stack

- **Core Framework:** Next.js 15+ (App Router, JavaScript)
- **Styling & UI:** Material UI (MUI v6) & Emotion CSS
- **3D Engines:** Three.js, `@react-three/fiber`, and `@react-three/drei`
- **Animations:** GSAP (ScrollTrigger) & Framer Motion
- **Scrolling Physics:** Lenis Smooth Scroll
- **Contact Integration:** EmailJS Browser SDK
- **Icons:** React Icons & MUI Icons

---

## 📂 Project Structure

```text
├── app/
│   ├── globals.css          # Core premium design system, custom scrollbars, grids & noise overlays
│   ├── layout.js            # Next.js Root Layout (Google fonts & registries setup)
│   └── page.js              # Home page orchestrator
├── components/
│   ├── 3d/
│   │   ├── HeroScene.js     # Distorted wireframe sphere, particles, and floating elements
│   │   ├── SkillsCloud.js   # 3D Fibonacci sphere word cloud
│   │   └── ContactScene.js  # Reflective metallic torus knot
│   ├── sections/
│   │   ├── Hero.js          # Interactive landing page with role typewriter effect
│   │   ├── About.js         # Bio & education detail cards with stat counter
│   │   ├── Skills.js        # Progress bars & WebGL word cloud container
│   │   ├── Projects.js      # Awwwards-style showcase with 3D tilt interaction cards
│   │   ├── Experience.js    # Chronological vertical timeline powered by GSAP ScrollTrigger
│   │   ├── Testimonials.js  # 3D slide-carousel with auto-play using Framer Motion
│   │   └── Contact.js       # Validated form with EmailJS integration
│   ├── ui/
│   │   ├── Navbar.js        # Responsive glassmorphism AppBar with Theme toggle
│   │   └── CustomCursor.js  # Soft background cursor-glow follower
│   ├── ThemeRegistry.js     # Light/Dark mode Material UI theme setup
│   └── SmoothScroll.js      # Lenis and GSAP ScrollTrigger sync hook
├── public/
│   ├── images/              # Custom project screenshots
│   └── Sajan_Kushwaha_Resume.pdf  # Downloadable PDF profile overview
├── package.json
└── jsconfig.json
```

---

## 🚀 Getting Started

### 1. Install Dependencies
Run the package installation with peer dependency support enabled:
```bash
npm install --legacy-peer-deps
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Build for Production
To build and optimize the portfolio for production:
```bash
npm run build
```

---

## 🔒 Environment Variables

To activate the contact form through EmailJS, create a `.env.local` file in your root folder and add your credentials:
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```
*Note: If these variables are not present, the contact form operates in **Demo Mode**, displaying mock validation success animations.*

---

## 📄 License & Contact
Developed by **Sajan Kushwaha** (Frontend Developer).
- Email: [sajankushwaha885@gmail.com](mailto:sajankushwaha885@gmail.com)
- LinkedIn: [Sajan Kushwaha](https://www.linkedin.com/in/sajan-kushwaha-9aa52728a/)
- Address: Vapi, Gujarat, India
