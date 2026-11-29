import React, { useEffect } from "react"
import Home from "./pages/Home"
import { useAppContext } from "./context/AppContext"
import { useDispatch } from "react-redux"
import { setUserData } from "./redux/userSlice"


const App = () => {

  const {getCurrentUser} = useAppContext()
  const dispatch = useDispatch()

  useEffect(()=>{
    const getUser = async()=>{
     const data =  await getCurrentUser()
      dispatch(setUserData(data))
    }
    getUser()
  
  }, [])

  return (
    <div>
     <Home/>
    </div>
  )
}

export default App