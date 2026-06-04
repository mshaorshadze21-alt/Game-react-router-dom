import { Routes, Route } from "react-router-dom"
import Game from "./components/Game"
import Library from "./components/Library"
import Gameover from "./components/Gameover"
import Laboratory from "./components/Laboratory"
import Archive from "./components/Archive"




function App() {
  

  return (
    <div>
      <Routes>
        <Route path="/" element={<Game/>}/>
        <Route path="/Library" element={<Library/>}/>
        <Route path="/Library/laboratory" element={<Laboratory/>}/>
        <Route path="/Library/gameover" element={<Gameover/>}/>
        <Route path="Library/Laboratory/archive" element={<Archive/>}/>
      </Routes>
    </div>
  )
}

export default App
