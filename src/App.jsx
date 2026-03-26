import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './comp/Home'
import UserDetail from './comp/UserDetail'

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
    </Router>
  )
}

export default App
