# J.I. Emerhana Foundation Website

A modern, responsive website for the J.I. Emerhana Foundation built with Next.js 15, TypeScript, and Tailwind CSS.

## 🎯 Mission

Cultivating ethical leadership from the heart of Delta State, Nigeria, through educational support and community development.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Deployment:** Vercel (recommended)

## 📦 Project Structure

```
├── app/
│   ├── globals.css      # Global styles with Tailwind
│   ├── layout.tsx       # Root layout with SEO metadata
│   ├── page.tsx         # Home page component
│   ├── donate/
│   │   └── page.tsx     # Donation page with payment info
│   └── gallery/
│       └── page.tsx     # Gallery page with image grid
├── components/
│   ├── Header.tsx       # Navigation header with mobile menu
│   ├── Hero.tsx         # Hero section with background image
│   ├── EmevorConnection.tsx  # Regional focus section
│   ├── EducationalSupport.tsx # Education tiers grid
│   ├── SuccessStories.tsx    # Testimonial cards
│   ├── AboutFounder.tsx      # Founder biography
│   ├── ContactForm.tsx       # Functional contact form
│   └── Footer.tsx      # Site footer with navigation
├── public/
│   └── images/          # Image assets (emerhana.jpg, etc.)
├── tailwind.config.ts   # Custom theme configuration
└── package.json        # Dependencies
```

## 🎨 Design System

### Colors
- **Primary (Teal):** `#00A8B5` - Headers, navigation, branding
- **Secondary (Gold):** `#F78E05` - Buttons, badges, accents, highlights
- **Neutrals:**
  - White: `#FFFFFF` - Backgrounds
  - Dark Gray: `#333333` - Body text
  - Light Gray: `#F4F4F4` - Section backgrounds

### Typography
- **Headings:** Montserrat
- **Body:** Open Sans

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📱 Features

- ✅ Fully responsive design (mobile-first)
- ✅ Interactive navigation with mobile hamburger menu
- ✅ Hero section with background image and gold accents
- ✅ Regional focus section with animated map pin
- ✅ Educational support tiers with gold borders
- ✅ Success stories with gold-accented cards
- ✅ About the founder with gold frame
- ✅ Dedicated Donate page with payment options
- ✅ Gallery page ready for your photos
- ✅ Contact form with gold submit button
- ✅ Enhanced gold color throughout site
- ✅ SEO-optimized with meta tags
- ✅ Accessible and semantic HTML
- ✅ Fast static generation

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to a Git repository (GitHub, GitLab, BitBucket)
2. Import the project in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy
4. Your site will be live at `your-project.vercel.app`

### Environment Variables

No environment variables required for this static site.

## 📝 Customization

### Updating Content

All content is in the component files under `/components` and `/app`. Edit the text directly in:
- `app/page.tsx` - Home page sections assembly
- `Hero.tsx` - Main headline, CTAs, background image
- `EmevorConnection.tsx` - Regional description
- `EducationalSupport.tsx` - Education tier descriptions
- `SuccessStories.tsx` - Testimonial data
- `AboutFounder.tsx` - Founder biography
- `ContactForm.tsx` - Form configuration
- `Footer.tsx` - Contact information and links
- `app/donate/page.tsx` - Donation amounts and bank details
- `app/gallery/page.tsx` - Gallery items and images

### Adding Real Images

The website includes placeholder images in `public/images/`. To add your own:

1. Place your images in the `public/images/` folder
2. Update image references in components:
   - Hero background: Change `/images/emerhana.jpg` in `Hero.tsx`
   - Gallery: Update `app/gallery/page.tsx` with your image files using `next/image`
   - Other placeholders: Replace SVG icons with `<Image>` components

Example for gallery:
```tsx
import Image from 'next/image';
// In gallery/page.tsx, replace placeholder with:
<Image src="/images/gallery/your-photo.jpg" alt="Description" width={400} height={300} className="w-full h-full object-cover" />
```

### Customizing Colors

The gold color (`#FFD700`) is now prominently featured. Adjust in `tailwind.config.ts`:
```ts
secondary: {
  DEFAULT: '#FFD700',
  light: '#FFE033',
  dark: '#E6C200',
}
```

### Connecting a Backend

The contact form currently simulates submission. To connect a real backend:

1. Create an API route in `app/api/contact/route.ts`
2. Update `ContactForm.tsx` to send data to your API
3. Add email service (SendGrid, Resend, etc.) or database storage

## 📄 License

All rights reserved © J.I. Emerhana Foundation

---

Built with ❤️ for the community of Emevor, Delta State, Nigeria.