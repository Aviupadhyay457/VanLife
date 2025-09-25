import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Vans from './Pages/Vans.jsx'
import {Header} from './Components/Header/index.jsx'
import {BrowserRouter, Routes, Route} from "react-router-dom"


export default function App() {
  return (
    <BrowserRouter>
      <Header>
        <Header.Title>#VANLIFE</Header.Title>
        <Header.Navigation/>
      </Header>
      <Routes className="navigations">
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/vans" element={<Vans/>}/>
      </Routes>
    </BrowserRouter>
  )
}