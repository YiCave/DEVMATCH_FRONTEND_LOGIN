import { createContext, useContext, useReducer, ReactNode } from 'react'

interface AuthState {
  token: string | null
  provider: string | null
  zkAddress: string | null
}

type AuthAction = 
  | { type: 'LOGIN'; payload: { token: string; provider: string } }
  | { type: 'LOGOUT' }

const AuthContext = createContext<{
  state: AuthState
  login: (token: string, provider: string) => void
  logout: () => void
} | null>(null)

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN':
      // Generate a mock zkLogin address from the token
      const mockZkAddress = "0x" + btoa(action.payload.token).slice(0, 40)
      return {
        token: action.payload.token,
        provider: action.payload.provider,
        zkAddress: mockZkAddress
      }
    case 'LOGOUT':
      return { token: null, provider: null, zkAddress: null }
    default:
      return state
  }
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, {
    token: null,
    provider: null,
    zkAddress: null
  })

  const login = (token: string, provider: string) => {
    dispatch({ type: 'LOGIN', payload: { token, provider } })
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
  }

  return (
    <AuthContext.Provider value={{ state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
} 