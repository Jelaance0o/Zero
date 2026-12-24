import {createSlice} from '@reduxjs/toolkit'


const chatSlice = createSlice({
    name:'chat',
    initialState:{
        chats:{},
        currentChatId:null,
        isLoading:false,
        isSending:false,
        error:null,
    },
    reducers:{
      setMessages:(state,action )=>{
         const{chatId , messages} = action.payload
         if (state.chats[chatId]) {
           state.chats[chatId].message = messages
         }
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
        const {chatId , content , role, id, animate } = action.payload
        if (state.chats[chatId]) {
          state.chats[chatId].message.push({content , role, id, animate})
        }
      },
      removeMessage:(state, action)=>{
        const {chatId, messageId} = action.payload
        if (state.chats[chatId]) {
          state.chats[chatId].message = state.chats[chatId].message.filter(
            (message) => message.id !== messageId,
          )
        }
      },
      removeChat:(state, action)=>{
        delete state.chats[action.payload]
      },
      replaceChatId:(state, action)=>{
        const {oldChatId, newChatId, title} = action.payload
        const chat = state.chats[oldChatId]
        if (!chat) return

        state.chats[newChatId] = {
          ...chat,
          id:newChatId,
          title,
        }
        delete state.chats[oldChatId]
        state.currentChatId = newChatId
      },
        setChats:(state , action)=>{
            const optimisticChats = Object.fromEntries(
              Object.entries(state.chats).filter(([chatId]) =>
                chatId.startsWith("chat-"),
              ),
            )
            state.chats = {
              ...action.payload,
              ...optimisticChats,
            }
        },
        setCurrentChatId:(state,action)=>{
            state.currentChatId = action.payload
        },
        setLoading:(state, action)=>{
            state.isLoading = action.payload
        },
        setSending:(state, action)=>{
            state.isSending = action.payload
        },
        setError:(state, action)=>{
            state.error = action.payload
        }
    }
})

export const {
  setChats,
  setCurrentChatId,
  setLoading,
  setSending,
  setError,
  createNewChat,
  addNewMessage,
  removeMessage,
  removeChat,
  replaceChatId,
  setMessages,
} = chatSlice.actions
export default chatSlice.reducer
