import './App.css'
import Dashboard from './components/Dashboard'
import { Toaster, toast } from "react-hot-toast";
import Topbar from './components/Topbar'

function App() {

  return (
    
    <div className="app">
      <Dashboard/>
      <Toaster/>

    </div>
    
  )
}

export default App
