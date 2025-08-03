import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { jwtDecode } from 'jwt-decode'

interface DecodedToken {
  exp: number
  name?: string
  email?: string
}

const Dashboard: React.FC = () => {
  const { state, logout } = useAuth()
  const navigate = useNavigate()
  const [timeLeft, setTimeLeft] = useState<string>('')
  const [decodedToken, setDecodedToken] = useState<DecodedToken | null>(null)

  useEffect(() => {
    if (!state.token) {
      navigate('/')
      return
    }

    try {
      const decoded = jwtDecode<DecodedToken>(state.token)
      setDecodedToken(decoded)
    } catch (error) {
      console.log('Mock token, no expiration')
    }
  }, [state.token, navigate])

  useEffect(() => {
    if (!decodedToken?.exp) return

    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000)
      const timeRemaining = decodedToken.exp - now

      if (timeRemaining <= 0) {
        logout()
        navigate('/')
        return
      }

      const minutes = Math.floor(timeRemaining / 60)
      const seconds = timeRemaining % 60
      setTimeLeft(`${minutes}:${seconds.toString().padStart(2, '0')}`)
    }, 1000)

    return () => clearInterval(interval)
  }, [decodedToken, logout, navigate])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleReplay = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-white mb-2">🔐 Security Dashboard</h1>
          <p className="text-gray-400">Authentication successful. Welcome to the secure system.</p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Authentication Info */}
          <motion.div
            className="bg-gray-800 border border-gray-700 rounded-lg p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xl font-semibold text-white mb-4">🔑 Authentication Status</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Provider:</span>
                <span className="text-white font-medium">{state.provider}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Status:</span>
                <span className="text-green-400 font-medium flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  Active
                </span>
              </div>
              
              {timeLeft && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Session expires:</span>
                  <span className="text-yellow-400 font-mono">{timeLeft}</span>
                </div>
              )}
              
              {decodedToken?.name && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">User:</span>
                  <span className="text-white">{decodedToken.name}</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Wallet Info */}
          <motion.div
            className="bg-gray-800 border border-gray-700 rounded-lg p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-xl font-semibold text-white mb-4">💼 Secure Wallet</h2>
            
            <div className="space-y-4">
              <div>
                <span className="text-gray-400 block mb-2">zkLogin Address:</span>
                <div className="bg-gray-900 border border-gray-600 rounded p-3">
                  <code className="text-green-400 font-mono text-sm break-all">
                    {state.zkAddress}
                  </code>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-900 rounded p-3 text-center">
                  <div className="text-2xl font-bold text-blue-400">0.00</div>
                  <div className="text-xs text-gray-400">Balance</div>
                </div>
                <div className="bg-gray-900 rounded p-3 text-center">
                  <div className="text-2xl font-bold text-purple-400">0</div>
                  <div className="text-xs text-gray-400">Transactions</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          className="flex justify-center space-x-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            🚪 Logout
          </button>
          
          <button
            onClick={handleReplay}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            🔄 Replay Demo
          </button>
        </motion.div>

        {/* Security Notice */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-gray-500">
            🔒 This is a demonstration of secure authentication flow. 
            No real blockchain transactions are performed.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard 