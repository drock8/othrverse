# OthrVerse

**Enter the Othr | Verse — meet the you that could have been.**

A Next.js App Router + TypeScript + Tailwind + Framer Motion application that generates AI-powered alternate personas based on your selfie and voice. Built with Supabase-ready architecture for post-hackathon scaling.

## 🚀 Features

- **3-Step Studio Wizard**: Selfie capture → Voice recording → Persona generation
- **AI Persona Generation**: Creates 4 unique alternate selves (Historic, Career, Sci-Fi, + Wildcard)
- **Voice Cloning**: Records and clones your voice for persona interactions
- **Portrait Generation**: Creates styled portraits for each persona
- **Cinematic Reveal**: Full-screen Framer Motion reveal sequence
- **Dark Theme**: Cyan-violet gradient branding with particle effects
- **Supabase-Ready**: Abstracted data and media layers for easy production deployment

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animation**: Framer Motion
- **State Management**: Zustand
- **Validation**: Zod
- **Database**: In-memory (Supabase-ready)
- **Media Storage**: In-memory (Supabase Storage-ready)

## 🏗️ Architecture

### Data Layer Abstraction
- `lib/data.ts` - In-memory implementation for hackathon
- `lib/data.supabase.ts` - Supabase implementation (stubbed)
- `lib/data.index.ts` - Environment-based switching

### Media Layer Abstraction  
- `lib/media.ts` - In-memory media handling
- `lib/media.supabase.ts` - Supabase Storage implementation (stubbed)
- `lib/media.index.ts` - Environment-based switching

### API Routes (Stubbed)
- `/api/personas` - Generate persona data
- `/api/portrait` - Create styled portraits (TODO: Replicate InstantID)
- `/api/voice/clone` - Clone voice (TODO: OpenAI/ElevenLabs)
- `/api/voice/speak` - Text-to-speech (TODO: OpenAI/ElevenLabs)

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:3000` to see the application.

## 📱 Usage

1. **Landing Page**: Click "Launch Studio" to begin
2. **Step 1 - Selfie**: Capture your photo using webcam
3. **Step 2 - Voice**: Record 5-10 seconds of your voice
4. **Step 3 - Generate**: Provide consent and optionally select wildcard style
5. **Reveal**: Watch the cinematic persona reveal sequence
6. **Results**: Interact with your 4 generated personas

## 🎭 Persona Types

1. **Renaissance Scholar** - Historic alternate self
2. **Tech Entrepreneur** - Divergent career path  
3. **Space Explorer** - Sci-fi future self
4. **Wildcard** - Randomized or user-selected style (10 options available)

## 🔧 Configuration

### Environment Variables
```bash
# Enable Supabase (when ready)
NEXT_PUBLIC_USE_SUPABASE=true

# Add when implementing real APIs
OPENAI_API_KEY=your_key
ELEVENLABS_API_KEY=your_key  
REPLICATE_API_KEY=your_key
SUPABASE_URL=your_url
SUPABASE_ANON_KEY=your_key
```

### Wildcard Styles
Configure in `lib/wildcards.ts`:
- Pixar, LEGO, Cyberpunk, Underwater, Steampunk
- Medieval, Retro TV Host, Space Pirate, Anthropomorphic, Post-Apocalyptic

## 🚀 Production Deployment

### Supabase Setup
1. Set `NEXT_PUBLIC_USE_SUPABASE=true`
2. Implement Supabase client in data/media layers
3. Run SQL schema from `lib/data.supabase.ts`
4. Configure Storage buckets: `portraits`, `audio`

### AI Services Integration
- **Portraits**: Replace `/api/portrait` with Replicate InstantID
- **Voice Cloning**: Replace `/api/voice/clone` with OpenAI/ElevenLabs
- **TTS**: Replace `/api/voice/speak` with voice synthesis
- **Personas**: Replace `lib/personas.ts` with GPT-5 integration

## 📁 Project Structure

```
othrverse/
├── app/                    # Next.js App Router
│   ├── api/               # API routes (stubbed)
│   ├── studio/            # Studio wizard page
│   ├── globals.css        # Global styles
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── Logo.tsx           # Branded logo component
│   ├── SelfieCapture.tsx  # Webcam capture
│   ├── VoiceCapture.tsx   # Audio recording
│   ├── WildcardToggle.tsx # Style selector
│   ├── PersonaCard.tsx    # Individual persona
│   ├── PersonaGrid.tsx    # Persona gallery
│   └── Reveal.tsx         # Cinematic reveal
├── lib/                   # Core logic
│   ├── types.ts           # TypeScript definitions
│   ├── wildcards.ts       # Style configurations
│   ├── personas.ts        # Persona generation
│   ├── validators.ts      # Zod schemas
│   ├── uiStore.ts         # Zustand store
│   ├── data.*.ts          # Data layer abstraction
│   └── media.*.ts         # Media layer abstraction
└── public/                # Static assets
```

## 🎨 Design System

- **Colors**: Black background, cyan-violet gradients
- **Typography**: System fonts with gradient text effects
- **Animation**: Framer Motion for reveals and transitions
- **Particles**: Floating cyan dots for ambient effect
- **Components**: Consistent dark theme with hover states

## 🤝 Contributing

This is a hackathon project designed for rapid iteration and post-event scaling. The architecture prioritizes:

1. **Immediate functionality** with stubbed external services
2. **Clean abstractions** for easy production migration  
3. **Type safety** throughout the application
4. **Responsive design** for all device sizes

## 📄 License

MIT License - feel free to use this for your own projects!

---

**Built with ❤️ for exploring alternate realities**
