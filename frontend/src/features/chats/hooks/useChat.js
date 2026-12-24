import { initializeSocketConnection } from "../service/chat.socket";
import {
  sendMessage,
  getChats,
  getMessages,
  deleteChat,
} from "../service/chat.api";
import {useDispatch, useSelector} from "react-redux";
import { useCallback, useMemo } from "react";
import {
  setLoading,
  setSending,
  setError,
  setChats,
  setCurrentChatId,
  createNewChat,
  addNewMessage,
  removeMessage,
  removeChat,
  replaceChatId,
  setMessages,
} from "../chat.slice";

export function useChat() {
  const dispatch = useDispatch();
  const currentChatId = useSelector((state) => state.chat.currentChatId);

  const handleSendMessage = useCallback(async ({ message, chatId }) => {
    dispatch(setSending(true));
    dispatch(setError(null));

    const optimisticMessageId = `message-${crypto.randomUUID()}`;
    const optimisticChatId = chatId || `chat-${crypto.randomUUID()}`;

    if (!chatId) {
      dispatch(createNewChat({
        chatId: optimisticChatId,
        title: "New Chat",
      }));
      dispatch(setCurrentChatId(optimisticChatId));
    }

    dispatch(addNewMessage({
      chatId: optimisticChatId,
      content: message,
      role: "user",
      id: optimisticMessageId,
    }));

    try {
      const data = await sendMessage({ message, chatId });
      const { chat, aimessage: aiMessage } = data;
      const resolvedChatId = chatId || chat._id;

      if (!chatId) {
        dispatch(replaceChatId({
          oldChatId: optimisticChatId,
          newChatId: resolvedChatId,
          title: chat.title,
        }));
      }

      dispatch(addNewMessage({
        chatId: resolvedChatId,
        content: aiMessage.content,
        role: aiMessage.role,
        animate: true,
      }));
      dispatch(setCurrentChatId(resolvedChatId));
    } catch (error) {
      dispatch(setError(error.response?.data?.message || error.message || "Failed to send message"));
      dispatch(removeMessage({
        chatId: optimisticChatId,
        messageId: optimisticMessageId,
      }));

      if (!chatId) {
        dispatch(removeChat(optimisticChatId));
        dispatch(setCurrentChatId(null));
      }

      throw error;
    } finally {
      dispatch(setSending(false));
    }
  }, [dispatch]);

  const handleDeleteChat = useCallback(async (chatId) => {
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      await deleteChat(chatId);
      dispatch(removeChat(chatId));
      if (currentChatId === chatId) {
        dispatch(setCurrentChatId(null));
      }
    } catch (error) {
      dispatch(setError(error.response?.data?.message || error.message || "Failed to delete chat"));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, currentChatId]);

  const handleGetChats = useCallback(async () => {
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      const data = await getChats();
      const { chats } = data;

      dispatch(setChats(chats.reduce((acc, chat) => {
        acc[chat._id] = {
            id:chat._id,
            title:chat.title,
            message:[],
            lastUpdated: chat.updatedAt
        }
        return acc
      }, {})));
    } catch (error) {
      dispatch(setError(error.response?.data?.message || error.message || "Failed to load chats"));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  const handleOpenChat = useCallback(async (chatId) => {
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      const data = await getMessages(chatId);
      const { messages } = data;

      dispatch(setMessages({
        chatId,
        messages: messages.map((message) => ({
          content: message.content,
          role: message.role,
        })),
      }));
      dispatch(setCurrentChatId(chatId));
    } catch (error) {
      dispatch(setError(error.response?.data?.message || error.message || "Failed to load chat"));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  return useMemo(() => ({
    initializeSocketConnection,
    handleSendMessage,
    handleGetChats,
    handleOpenChat,
    handleDeleteChat,
  }), [handleSendMessage, handleGetChats, handleOpenChat, handleDeleteChat]);
}
