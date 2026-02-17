import './App.css'
import Hero from './component/Page/Hero'
import Barre from './component/Barre'
import Profile from './component/Profile'

function App() {
  return (
    <div className="flex ">
       <Profile/>
       <Barre className=""/>
       <div className="p-4 mx-3 hero">
           <Hero />
       </div>
       
    </div>
  )
}

export default App
