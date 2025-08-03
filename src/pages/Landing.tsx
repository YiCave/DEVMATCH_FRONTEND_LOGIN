import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HackerScene from '../components/HackerScene'
import SurveillanceCamera from '../components/SurveillanceCamera'
import LoginInterface from '../components/LoginInterface'

const Landing: React.FC = () => {
  const [isLocked, setIsLocked] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0 })

  const handleHackerClick = () => {
    setIsLocked(true)
    // Position the hacker target more accurately
    setTargetPosition({ x: window.innerWidth * 0.25, y: window.innerHeight * 0.5 })
    
    // Show login interface after 2 seconds
    setTimeout(() => {
      setShowLogin(true)
    }, 2000)
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Surveillance Camera */}
      <SurveillanceCamera 
        alert={isLocked} 
        targetPosition={targetPosition}
      />

      {/* Main Scene */}
      <HackerScene 
        onHackerClick={handleHackerClick}
        isLocked={isLocked}
      />

      {/* Login Interface */}
      <AnimatePresence>
        {showLogin && <LoginInterface />}
      </AnimatePresence>

      {/* Security Status Overlay - Bigger */}
      {isLocked && (
        <motion.div
          className="fixed top-8 left-8 bg-red-900 border-2 border-red-500 rounded-xl p-6 text-white z-40 shadow-2xl"
          initial={{ opacity: 0, x: -100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
            <span className="font-mono text-lg font-bold">SECURITY ALERT</span>
          </div>
          <p className="text-sm text-red-300 mt-2 font-medium">System compromised - Authentication required</p>
        </motion.div>
      )}
    </div>
  )
}

export default Landing 