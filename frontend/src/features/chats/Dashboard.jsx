import React, { useEffect } from 'react'
import { useChat } from "./hooks/useChat";
import {useSelector} from "react-redux"

export const Dashboard = () => {
   
  const chat = useChat()

  const { user } = useSelector(state=>state.auth)

    console.log(user)
    useEffect(()=>{
      chat.initializeSocketConnection()
    },[])

  return <h1>
    Dashboard
  </h1>
  
}

export default Dashboard
