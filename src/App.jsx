import { useState } from 'react'
import ProposalScreen from './components/ProposalScreen'
import CelebrationScreen from './components/CelebrationScreen'

function App() {
  const [accepted, setAccepted] = useState(false)

  return (
    <div className="min-h-screen w-full overflow-hidden flex items-center justify-center bg-linear-to-br from-pink-300 via-rose-300 to-purple-300 selection:bg-rose-100">
      {accepted ? (
        <CelebrationScreen />
      ) : (
        <ProposalScreen onYes={() => setAccepted(true)} />
      )}
    </div>
  )
}

export default App
