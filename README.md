# 🔐 Hacker Surveillance Demo

An interactive frontend demonstration showcasing a security breach scenario with OAuth authentication and simulated zkLogin wallet generation.

## 🎯 Overview

This project creates an immersive story-driven experience where users:

1. **Witness a security breach** - Interactive hacker scene with surveillance camera
2. **Trigger security protocols** - Click the hacker to activate surveillance
3. **Authenticate securely** - OAuth login with Google, GitHub, or Facebook
4. **Access secure dashboard** - View simulated zkLogin wallet and session info

## 🚀 Features

- **Interactive Story**: Click-based narrative progression
- **Realistic Animations**: Framer Motion powered transitions
- **OAuth Integration**: Google OAuth + mock GitHub/Facebook
- **Session Management**: JWT token handling with expiration
- **Responsive Design**: Tailwind CSS styling
- **TypeScript**: Full type safety

## 🛠 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Navigation
- **JWT Decode** - Token parsing

## 📦 Installation

```bash
cd hacker-surveillance-demo
npm install
```

## 🎮 Usage

### Development
```bash
npm run dev
```
Open http://localhost:3001

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## 🎬 User Flow

1. **Landing Page**: Matrix-style background with hacker character
2. **Interaction**: Click hacker → camera activates → blockchain locks
3. **Authentication**: OAuth login modal appears
4. **Dashboard**: Shows session info and simulated wallet

## 🔧 Configuration

### Google OAuth
Update the Google Client ID in `src/main.tsx`:
```typescript
const GOOGLE_CLIENT_ID = "your-google-client-id.apps.googleusercontent.com"
```

## 📁 Project Structure

```
src/
├── components/
│   ├── HackerScene.tsx          # Interactive hacker character
│   ├── SurveillanceCamera.tsx   # Animated security camera
│   └── LoginInterface.tsx       # OAuth login modal
├── contexts/
│   └── AuthContext.tsx          # Authentication state management
├── pages/
│   ├── Landing.tsx              # Main story page
│   └── Dashboard.tsx            # Post-authentication dashboard
├── App.tsx                      # Main app with routing
└── main.tsx                     # Entry point
```

## 🎨 Customization

### Colors
Modify Tailwind config in `tailwind.config.js` for custom color schemes.

### Animations
Adjust Framer Motion animations in component files for different effects.

### Story Elements
Update `HackerScene.tsx` to modify the visual narrative.

## 🔒 Security Notes

- This is a **demonstration only**
- No real blockchain transactions
- Mock authentication for GitHub/Facebook
- JWT tokens are simulated for demo purposes

## 📝 License

MIT License - Feel free to use for educational and demonstration purposes. 