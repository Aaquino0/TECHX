import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext'

export function useTema() {
  return useContext(ThemeContext)
}
