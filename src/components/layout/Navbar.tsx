// src/components/layout/Navbar.tsx
import { useContext, useCallback } from "react"
import { ThemeContext } from "../../context/ThemeContext"
import Button from "../ui/Button"

export default function Navbar() {
  const { dark, setDark } = useContext(ThemeContext)

  const toggleTheme = useCallback(() => {
    setDark(!dark)
  }, [dark])

  return (
    <div className="flex justify-between p-4 border">
      <h1 className="font-bold">Job Finder</h1>
      <Button onClick={toggleTheme}>
        {dark ? "Light" : "Dark"}
      </Button>
    </div>
  )
}