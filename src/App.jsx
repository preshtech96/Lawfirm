import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Homepage from "./pages/Homepage"
import Thefirm from "./pages/Thefirm"
import Practisarea from "./pages/Practisarea"
import Faq from "./pages/Faq"
import About from './pages/About'
import Contact from "./pages/Contact"
import Consultpage from "./pages/Consultpage"


function App() {

  return (
    <Router>
        <Routes>
          <Route path='/' element={< Homepage />} />
          <Route path='/thefirm' element={< Thefirm />} />
          <Route path='/practisarea' element={< Practisarea />} />
          <Route path='/faq' element={< Faq />} />
          <Route path='/about' element={< About />} />
          <Route path='/contact' element={< Contact />} />
          <Route path='/consultpage' element={< Consultpage />} />
        </Routes>
      </Router>
  )
}

export default App
