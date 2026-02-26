import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./layout/header";
import Footer from "./layout/footer";
import  'bootstrap/dist/css/bootstrap.min.css'
import  'bootstrap/dist/js/bootstrap.min.js'
import './layout/style.css'
import './layout/timetable.css'
import './layout/speakers.css'
import './layout/About.css'




import Home from './pages/Home'

const App = () => {

  return (
    <BrowserRouter>
      <Header/>
      <Routes >
        <Route path="/" element={<Home/>}></Route>
      </Routes>
      <Footer></Footer>
    </BrowserRouter>
  )
}
export default App