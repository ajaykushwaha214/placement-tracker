import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import BoardPage from './pages/BoardPage'
import LoginPage from './pages/LoginPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<BoardPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>
    </Routes>
  )
}

export default App
