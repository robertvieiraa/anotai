import { Route, Routes } from 'react-router'
import { PeriodosProvider } from './hooks/usePeriodos'
import Home from './pages/Home'
import Periodo from './pages/Periodo'

function App() {
  return (
    <PeriodosProvider>
      <div className="mx-auto min-h-screen w-full max-w-[390px] sm:max-w-[1200px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/periodos/:id" element={<Periodo />} />
        </Routes>
      </div>
    </PeriodosProvider>
  )
}

export default App
