import { createContext, useRef, useState } from 'react'

const NotificationContext = createContext()

export default NotificationContext

export const NotificationContextProvider = (props) => {
  const [notification, setNotification] = useState(null)
  const timer = useRef(null)

  const showNotification = (message) => {
    clearTimeout(timer.current)
    setNotification(message)
    timer.current = setTimeout(() => setNotification(null), 5000)
  }

  return (
    <NotificationContext.Provider value={{ notification, showNotification }}>
      {props.children}
    </NotificationContext.Provider>
  )
}
