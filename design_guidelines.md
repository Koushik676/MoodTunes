# Emotion-Based Music Recommendation App - Design Guidelines

## Design Approach

**Reference-Based Approach:** Drawing inspiration from Spotify, Apple Music, and YouTube Music to create a modern, immersive music streaming experience with a unique emotion detection twist.

**Core Principle:** Blend emotional intelligence with musical discovery through vibrant, gradient-rich visuals that reflect the mood-based nature of the application.

---

## Color Palette

### Dark Mode (Primary)
- **Background Primary:** 12 8% 8% (Deep charcoal)
- **Background Secondary:** 12 8% 12% (Elevated surfaces)
- **Background Tertiary:** 12 8% 16% (Cards, modals)
- **Primary Brand:** 280 85% 65% (Vibrant purple - emotion/AI theme)
- **Accent:** 340 75% 60% (Warm pink - music/passion)
- **Success:** 145 65% 55% (Teal green - detected emotions)
- **Text Primary:** 0 0% 98%
- **Text Secondary:** 0 0% 70%

### Light Mode
- **Background Primary:** 0 0% 98%
- **Background Secondary:** 0 0% 94%
- **Primary Brand:** 280 70% 55%
- **Text Primary:** 12 8% 12%

---

## Typography

**Font Families:**
- Primary: 'Inter' (Google Fonts) - UI, body text
- Display: 'Poppins' (Google Fonts) - Headlines, emotion labels

**Scale:**
- Hero Headline: text-6xl md:text-7xl font-bold (Poppins)
- Section Headers: text-3xl md:text-4xl font-bold
- Card Titles: text-xl font-semibold
- Body Text: text-base leading-relaxed
- Captions: text-sm text-secondary

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-8
- Section spacing: py-12 md:py-20
- Grid gaps: gap-4 to gap-8

**Container Strategy:**
- App shell: max-w-screen-2xl mx-auto
- Content sections: max-w-7xl
- Forms: max-w-md

---

## Core Components

### 1. Authentication Pages
**Registration/Login:**
- Split-screen layout (md:grid-cols-2)
- Left: Gradient background (purple to pink) with animated music wave visualization
- Right: Clean form on white/dark card with glass-morphism effect
- Social login options (Google, email)
- Smooth slide-in animations for form fields

### 2. Emotion Detection Interface
**Camera View:**
- Centered circular camera feed (350px diameter) with glowing border that changes color based on detected emotion
- Real-time emotion label overlay with confidence percentage
- "Detecting..." pulse animation
- Skip option for manual mood selection
- Glass-morphism backdrop with blur

**Emotion Color Mapping:**
- Happy: 50 90% 60% (Bright yellow-orange)
- Sad: 220 60% 50% (Cool blue)
- Angry: 0 75% 55% (Red)
- Calm: 160 50% 55% (Serene teal)
- Energetic: 340 80% 60% (Vibrant pink)

### 3. Home Screen
**Layout Structure:**
- Persistent sidebar navigation (hidden on mobile, drawer)
- Top bar: Search, notifications, profile avatar
- Hero section: Current mood card with gradient background matching detected emotion
- Content grid: Recommended playlists (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)

**Music Cards:**
- Aspect ratio 1:1 for album art
- Hover: Lift effect (translate-y-1), scale-105, play button overlay
- Card content: Album art, track title, artist name
- Like/favorite heart icon (top-right)

### 4. User Preferences Panel
**Multi-step modal:**
- Step 1: Favorite artists (searchable chips)
- Step 2: Language selection (flag icons + names)
- Step 3: Genre preferences (visual tags)
- Progress indicator at top
- Glass-morphism background with backdrop blur

### 5. Music Player (Bottom Bar)
**Fixed bottom player:**
- Album art thumbnail (left)
- Track info + controls (center): Previous, Play/Pause, Next, Shuffle, Repeat
- Volume + queue controls (right)
- Progress bar spanning full width
- Gradient background matching current track mood

### 6. Search Interface
**Full-page overlay:**
- Large search input with auto-suggestions
- Filter chips: Songs, Artists, Albums, Playlists
- Grid results with album art thumbnails
- Recent searches section

### 7. User Profile
**Profile Layout:**
- Hero banner with gradient
- Avatar (center, overlapping banner)
- Stats row: Total songs, Favorites, Downloads
- Tabbed sections: Favorites, Playlists, Recently Played, Downloads
- Edit profile button
- Download history with file size indicators

### 8. Navigation
**Sidebar (Desktop):**
- Logo + app name at top
- Icon + label links: Home, Search, Your Library, Liked Songs
- Emotion History section
- Settings at bottom

**Mobile:**
- Bottom tab bar (Home, Search, Library, Profile)
- Hamburger menu for additional options

---

## Advanced Features

### Emotion History Dashboard
- Timeline visualization of mood patterns
- Charts showing music preferences by emotion
- Insights: "You listen to upbeat music when energetic"

### Smart Playlists
- Auto-generated based on time of day + emotion history
- Shareable mood playlists

### Offline Mode
- Download indicator badges on songs
- Offline-available filter toggle

### Social Features
- Share emotion-based playlists
- Friend activity feed (optional)

---

## Animations

**Minimal, purposeful animations:**
- Page transitions: Fade + slight slide (200ms)
- Emotion detection: Pulse/glow on camera border
- Music cards: Hover lift (150ms ease-out)
- Player controls: Scale on click
- Loading: Music wave animation

---

## Images

**Application Icon:**
- Design: Gradient circle (purple to pink) with abstract waveform + simple face emoji suggesting emotion
- Alternative: Heart shape with sound wave inside

**Hero Section (Welcome/Landing):**
- Background: Gradient mesh (purple, pink, blue) with subtle animated particles
- Foreground: 3D isometric illustration of person wearing headphones with emotion icons floating around

**Empty States:**
- Custom illustrations for: No favorites yet, No downloads, Camera permission needed
- Style: Minimalist line art with brand color accents

**Profile Banners:**
- Default gradient options users can choose
- Support for custom uploaded images

---

## Accessibility & Quality

- Dark mode throughout with high contrast text
- Form inputs with clear labels and focus states
- Keyboard navigation support
- ARIA labels for icon buttons
- Camera permission flow with clear explanations
- Error states with helpful messaging
- Loading skeletons for async content

**Icons:** Use Heroicons CDN for consistent, modern iconography throughout