import { create } from 'zustand'

let timeoutId

const useNotificationStore = create(set => ({
  notification: '',

  notify: message => {
    clearTimeout(timeoutId)

    set({ notification: message })

    timeoutId = setTimeout(() => {
      set({ notification: '' })
    }, 5000)
  }
}))

export const useNotification = () =>
  useNotificationStore(state => state.notification)

export const notify = message =>
  useNotificationStore.getState().notify(message)
