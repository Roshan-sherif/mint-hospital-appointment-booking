import { createContext } from 'react'
import io from 'socket.io-client'

const socket = io(import.meta.env.VITE_SOCKET_URL)
export const SocketContext = createContext(socket)

export function SocketProvider({ children }) {
  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  )
}