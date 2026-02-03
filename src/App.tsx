import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Search from './components/Search'
import { AgendaList } from './components/AgendaList'
import { AgendaChat } from './components/AgendaChat'

function App() {
  const [value, setValue] = useState('')

  function handleSearch(value: string) {
    setValue(value)
  }

  return (
    <>
      <div className='flex'>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <div>
        <AgendaChat />
      </div>
      <div className="w-full max-w-4xl mx-auto">
        <div className="flex align-left p-6">
          <Search placeholder='Search agenda...' onSearch={handleSearch} />
        </div>

        <div className="flex items-center p-6">
          <AgendaList />
        </div>
      </div >
    </>
  )
}

export default App
