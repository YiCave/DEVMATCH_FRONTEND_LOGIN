zkLogin Frontend-Only Implementation Plan
Goal
To build a frontend application that:

Visualizes a real-world intrusion scenario triggered by user interaction.

Presents OAuth login via Google, GitHub, and Facebook.

Simulates a secure zkLogin flow after login.

Demonstrates secure session handling fully on the client side.

Step 1: Initialize the Project
Use Vite to create a React + TypeScript project:

sql
Copy
Edit
npm create vite@latest zklogin-frontend --template react-ts
cd zklogin-frontend
npm install
Install dependencies:

nginx
Copy
Edit
npm install react-router-dom tailwindcss framer-motion jwt-decode
npm install @react-oauth/google
Set up TailwindCSS:

csharp
Copy
Edit
npx tailwindcss init -p
Update tailwind.config.js to enable content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'].

Configure Tailwind in index.css.

Step 2: Define Folder Structure
Create the following structure under src/:

css
Copy
Edit
src/
├── assets/                 # Images, animations (e.g., Lottie JSON)
├── components/
│   ├── HackerScene.tsx
│   ├── SurveillanceCamera.tsx
│   ├── LoginInterface.tsx
│   ├── SocialLoginButtons.tsx
│   └── WalletDisplay.tsx
├── contexts/
│   └── AuthContext.tsx
├── pages/
│   ├── Landing.tsx
│   └── Dashboard.tsx
├── App.tsx
├── main.tsx
Step 3: Create Interactive Landing Page
File: Landing.tsx

Render a full-screen scene with a visual "hacker" element (image or SVG).

Render a surveillance camera in idle state (looking away).

Add text: "Tap the intruder to trigger surveillance."

On user click:

Trigger camera to rotate and point at hacker.

Change camera status from idle to alert (red color).

Lock the "blockchain" (you may animate block icons locking).

After 2 seconds, render <LoginInterface /> with transition (e.g., framer-motion).

This interaction is critical and must be done using controlled useState and useEffect.

Step 4: Build Surveillance Camera Component
File: SurveillanceCamera.tsx

Accept props:

alert: boolean

targetPosition: { x: number; y: number }

Render the camera as a rotating SVG or styled <div>.

If alert is true:

Apply red glow using Tailwind CSS.

Display laser or beam animation aimed at hacker.

Step 5: Implement Login Interface
File: LoginInterface.tsx

Use framer-motion to animate entrance with a scale or rotate transition.

Render buttons: "Login with Google", "Login with GitHub", "Login with Facebook".

Google Login:

Use @react-oauth/google

Wrap in GoogleOAuthProvider in main.tsx.

On success, store JWT in React Context.

GitHub and Facebook Login:

For frontend-only simulation, redirect to ?provider=github or ?provider=facebook and store mock JWT.

Step 6: Create Auth Context
File: AuthContext.tsx

Use React.createContext() and useReducer to manage:

token: string | null

provider: string | null

zkAddress: string | null (mock)

On login success:

Store token and provider in memory only.

Simulate wallet generation by using:

ts
Copy
Edit
const mockZkAddress = "0x" + sha256(token).slice(0, 40);
Add logout() method to clear all values.

Step 7: Build Dashboard Page
File: Dashboard.tsx

Read values from AuthContext.

If token is missing, redirect to landing.

Display:

User provider name

Simulated zk address

Session status: "Active"

"Logout" button

Use jwt-decode to parse the token and get exp claim.

Use useEffect to set a timer to auto-logout at expiration.

Step 8: Setup Routing and App Entry
File: App.tsx

Import BrowserRouter, Routes, Route from react-router-dom.

Define routes:

tsx
Copy
Edit
<Routes>
  <Route path="/" element={<Landing />} />
  <Route path="/dashboard" element={<Dashboard />} />
</Routes>
Wrap everything in AuthProvider (from AuthContext.tsx).

Step 9: Finalize Interaction Flow
Landing.tsx handles animation and user click to reveal login.

LoginInterface.tsx handles OAuth or simulated login.

On login success, navigate to /dashboard.

Dashboard.tsx shows session and simulated wallet.

Step 10: Prepare for Demo
Add Lottie or SVG animations to assets/.

Preload assets in Landing.tsx using useEffect.

Add fallback UI if animation fails to load.

Add mock session replay button in Dashboard.tsx.

Summary of Deliverables
Fully interactive landing scene with visual narrative.

OAuth login buttons functional with frontend-only logic.

Simulated zkLogin generation and display of zk address.

In-memory session handling using context.

Session timeout using token expiration.

All routing and transitions handled client-side.

No backend dependencies assumed.

If any step or component fails or causes confusion, isolate the component and render it with mock props. If animation fails, replace it with static placeholder and continue building the interaction logic.