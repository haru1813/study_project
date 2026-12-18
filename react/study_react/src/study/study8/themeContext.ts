import { createContext } from 'react'

// Context 만들기: 안에 담을 값의 모양 + 조상이 안 감쌌을 때 쓸 기본값 (inject의 기본값)
export const ThemeContext = createContext({
  theme: 'light',
  changeTheme: () => {},
})
