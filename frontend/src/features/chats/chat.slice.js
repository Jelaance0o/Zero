import {createSlice} from '@reduxjs/toolkit'


const chatSlice = createSlice({
    name:'chat',
    initialState:{
        chats:{},
        currentChatId:null,
        isLoading:false,
        error:null,
    },
    reducers:{
      setMessages:(state,action )=>{
         const{chatId , messages} = action.payload
         state.chats[chatId].message = messages
      },
      createNewChat:(state, action)=>{
        const {chatId, title }  = action.payload
        state.chats[chatId] = {
          id:chatId,
          title,
          message:[],
          lastUpdated: new Date().toISOString()
        }
        state.currentChatId = chatId
      },
      addNewMessage:(state, action )=>{
        const {chatId , content , role } = action.payload
        state.chats[chatId].message.push({content , role})
      },
        setChats:(state , action)=>{
            state.chats = action.payload
        },
        setCurrentChatId:(state,action)=>{
            state.currentChatId = action.payload
        },
        setLoading:(state, action)=>{
            state.isLoading = action.payload
        },
        setError:(state, action)=>{
            state.error = action.payload
        }
    }
})

export const {setChats , setCurrentChatId , setLoading , setError ,createNewChat , addNewMessage ,setMessages} = chatSlice.actions
export default chatSlice.reducer
