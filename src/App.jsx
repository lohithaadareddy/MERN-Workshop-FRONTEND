import { BrowserRouter, Routes,Route} from "react-router-dom"
import Users from "./components/users,jsx"
import Home from "./components/home,jsx" 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/users" element={<Home />} />
        <Route path="/users" element={<Users />} />
         }
      </Routes>
    
    </BrowserRouter>
  )
}

export default App
