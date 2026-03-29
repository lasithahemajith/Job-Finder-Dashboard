// src/context/ThemeContext.tsx
import { createContext, useState } from "react"

export const ThemeContext = createContext<any>(null)

export const ThemeProvider = ({ children }: any) => {
  const [dark, setDark] = useState(false)

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <div className={dark ? "bg-black text-white min-h-screen" : ""}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}