import { Route, Routes } from 'react-router'
import { PeriodosProvider } from './hooks/usePeriodos'
import Footer from './components/Footer'
import Home from './pages/Home'
import Periodo from './pages/Periodo'

function App() {
  return (
    <PeriodosProvider>
      <div className="mx-auto flex min-h-screen w-full max-w-[390px] flex-col">
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/periodos/:id" element={<Periodo />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </PeriodosProvider>
  )
}

export default App
