import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className='wrapper'>
      <div className={ isDarkMode ? 'dark-text-container text-container' : 'light-text-container text-container'}>
        <p className={ isDarkMode ? 'dark-text text' : 'light-text text'}>This page is an example for the Dark Mode</p>
        <button className={isDarkMode ? "dark-btn btn" : "light-btn btn"} onClick={() => (setIsDarkMode(!isDarkMode))}>{isDarkMode ? "Light Mode" : "Dark Mode"}</button>
      </div>
    </div>
  )
}

export default App
