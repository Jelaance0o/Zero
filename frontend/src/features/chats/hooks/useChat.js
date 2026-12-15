import { initializeSocketConnection } from "../service/chat.socket";
import { sendMessage, getChats, getMessages, deleteChat, } from "../service/chat.api";
import {useDispatch} from "react-redux";
import { setLoading, setError, setChats, setCurrentChatId, createNewChat, addNewMessage, } from "../chat.slice";

export function useChat() {
  const dispatch = useDispatch();

  async function handleSendMessage({ message, chatId }) {
  
    dispatch(setLoading(true));
  
    const data = await sendMessage({ message, chatId });
  
    const { chat, aimessage: aiMessage } = data;
    dispatch(createNewChat({
        chatId:chat._id,
        title:chat.title
    }))
    dispatch(addNewMessage({
        chatId: chat._id,
        content:message,
        role:"user"
    }))
    dispatch(addNewMessage({
        chatId: chat._id,
        content:aiMessage.content,
        role:aiMessage.role
    }))
    dispatch(setCurrentChatId(chat._id));
  }

  return {
    initializeSocketConnection,handleSendMessage
  };
}
