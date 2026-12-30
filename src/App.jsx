import { useEffect, useState } from 'react'
import useBoardStore from './store/boardStore'
import { useBoard } from './hooks/useBoard'
import Toolbar from './components/Toolbar'
import Board from './components/Board'
import SettingsPanel from './components/SettingsPanel'
import UpdateBar from './components/UpdateBar'

export default function App() {
  const { loadFromDisk } = useBoardStore()
  const { activeBoard } = useBoard()
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    loadFromDisk()
  }, [loadFromDisk])

  return (
    <div className="app">
      <UpdateBar />
      <Toolbar
        onOpenSettings={() => setShowSettings(true)}
      />
      <Board board={activeBoard} />

      {showSettings && (
        <SettingsPanel
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}
