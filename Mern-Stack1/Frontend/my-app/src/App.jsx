import'./App.css'
import {Routes , Route} from 'react-router-dom'
import UserSignup from './Pages/UserSignup.jsx'


function App(){

  return (
     <>
      <Routes paths='/' element={<Home/>}></Routes>
      <Route path='/about' element={<About/>}></Route>
      <Route path='UserSignup' element={<UserSignup/>}></Route>
     
      </> 

  )
}

export default App
