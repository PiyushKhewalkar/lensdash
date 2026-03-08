import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Orders from './pages/Orders'
import NewOrder from './pages/NewOrder'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/new" element={<NewOrder />} />
        <Route path="*" element={<Navigate to="/orders" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
