"use client"
import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Send, MoreVertical, ArrowLeft, MessageCircle, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getConversations, getMessages, sendMessage, getProductById, getUserById, markMessagesAsRead, getUnreadCountPerConversation } from '@/app/actions/messages';

export default function ChatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();
  
  const [isLoading, setIsLoading] = useState(true);
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const productId = searchParams.get('productId');
  const sellerId = searchParams.get('sellerId');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      loadConversations();
      const convInterval = setInterval(loadConversations, 10000);
      return () => clearInterval(convInterval);
    }
  }, [status, router]);

  useEffect(() => {
    if (activeChat) {
      loadMessages();
      const interval = setInterval(loadMessages, 3000);
      return () => clearInterval(interval);
    }
  }, [activeChat]);

  // useEffect(() => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  // }, [messages]);

  async function loadConversations() {
    try {
      const [convs, unread] = await Promise.all([
        getConversations(),
        getUnreadCountPerConversation()
      ]);
      
      setConversations(convs as any[]);
      setUnreadCounts(unread);
      
      if (productId && sellerId) {
        const existingConv = convs.find((c: any) => c.productId === productId);
        if (existingConv) {
          setActiveChat(existingConv);
          setIsChatOpen(true);
        } else {
          const product = await getProductById(productId);
          setActiveChat({
            productId,
            otherUserId: sellerId,
            isNew: true,
            product
          });
          setIsChatOpen(true);
        }
      } else if (sellerId && !productId) {
        // General chat without specific product - find existing or create new
        const existingConv = convs.find((c: any) => 
          c.productId === null && c.otherUserId === sellerId
        );
        if (existingConv) {
          setActiveChat(existingConv);
          setIsChatOpen(true);
        } else {
          const user = await getUserById(sellerId);
          setActiveChat({
            productId: null,
            otherUserId: sellerId,
            isNew: true,
            product: null,
            otherUser: user
          });
          setIsChatOpen(true);
        }
      }
    } catch (error) {
      console.error('Failed to load conversations:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function loadMessages() {
    if (!activeChat) return;
    try {
      const msgs = await getMessages(activeChat.productId, activeChat.otherUserId);
      setMessages(msgs as any[]);
      
      // Mark messages as read when opening conversation
      if (activeChat.otherUserId) {
        await markMessagesAsRead(activeChat.productId, activeChat.otherUserId);
      }
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  }

  async function handleSendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!newMessage.trim() || !activeChat || isSending) return;

    setIsSending(true);
    try {
      const result = await sendMessage(activeChat.productId, activeChat.otherUserId, newMessage);
      if (result.success) {
        setNewMessage('');
        loadMessages();
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsSending(false);
    }
  }

  function selectConversation(conv: any) {
    setActiveChat(conv);
    setIsChatOpen(true);
  }

  function getOtherUser(conv: any) {
    if (conv.otherUser) return conv.otherUser;
    if (conv.product?.seller) return conv.product.seller;
    return { name: 'Usuario', id: conv.otherUserId };
  }

  function getChatTitle(conv: any) {
    if (conv.product?.title) return conv.product.title;
    if (conv.otherUser?.name) return conv.otherUser.name;
    return 'Chat General';
  }

  if (isLoading || status === 'loading') {
    return (
      <div className="max-w-400 mx-auto sm:px-6 sm:py-8 lg:py-12 flex items-center justify-center h-[calc(100dvh-72px)]">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="max-w-400 mx-auto sm:px-6 sm:py-8 lg:py-12">
      <div className="flex h-[calc(100dvh-72px)] sm:h-[75vh] min-h-[500px] bg-white sm:border-2 md:border-[3px] sm:border-black sm:rounded-xl sm:shadow-[6px_6px_0px_black] overflow-hidden">
        
        {/* Sidebar: Lista de conversaciones */}
        <aside className={`${isChatOpen ? 'hidden' : 'flex'} md:flex w-full md:w-1/3 md:min-w-[300px] border-r-0 md:border-r-[3px] border-black flex-col bg-white`}>
          <div className="p-5 md:p-6 border-b-2 border-black bg-gray-50 shrink-0">
            <h2 className="font-black uppercase italic text-lg md:text-xl">Mensajes</h2>
          </div>
          <div className="flex-1 overflow-y-auto no-scrollbar">
            {conversations.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-xs font-bold uppercase">No hay conversaciones</p>
                <p className="text-[10px] mt-1">Chatea con un vendedor desde su producto</p>
              </div>
            ) : (
              conversations.map((conv: any, i: number) => {
                const otherUser = getOtherUser(conv);
                const convKey = `${conv.productId || 'general'}-${conv.otherUserId}`;
                const unread = unreadCounts[convKey] || 0;
                return (
                  <div 
                    key={conv.productId + '-' + otherUser.id}
                    onClick={() => selectConversation(conv)}
                    className={`p-4 md:p-5 border-b-2 border-black/5 cursor-pointer hover:bg-brand/10 transition-colors ${activeChat?.productId === conv.productId ? 'bg-brand/20' : ''}`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-black uppercase text-xs truncate pr-2">{otherUser.name || 'Usuario'}</p>
                      <div className="flex items-center gap-1">
                        {unread > 0 && (
                          <span className="bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full">
                            {unread > 9 ? '9+' : unread}
                          </span>
                        )}
                        <span className="text-[9px] font-bold text-gray-500 shrink-0">
                          {conv.lastMessage?.createdAt ? formatTime(conv.lastMessage.createdAt) : ''}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] font-bold text-gray-600 uppercase truncate leading-none mt-1">
                      {conv.lastMessage?.content || 'Sin mensajes'}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Ventana de Chat */}
        <main className={`${isChatOpen ? 'flex' : 'hidden'} md:flex flex-1 flex-col bg-gray-50/30 w-full relative`}>
          
          {activeChat ? (
            <>
              {/* Header fijo */}
              <header className="p-3 sm:p-4 border-b-2 border-black bg-white flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <button 
                    onClick={() => { setIsChatOpen(false); setActiveChat(null); }} 
                    className="md:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg active:scale-95 transition-transform" 
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand border-2 border-black flex items-center justify-center font-black shadow-[2px_2px_0px_black] shrink-0">
                    {(getOtherUser(activeChat).name || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-black uppercase text-xs sm:text-sm truncate">{getOtherUser(activeChat).name || 'Usuario'}</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg"><MoreVertical size={18}/></button>
              </header>

              {/* Product Banner - Only show if there's a real product */}
              {activeChat.productId && activeChat.product && (
                <div className="p-2 sm:p-3 bg-white border-b-2 border-black flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0 pr-2">
                    <Link 
                      href={`/product/${activeChat.productId}`}
                      className="w-10 h-10 border-2 border-black rounded-md overflow-hidden bg-gray-200 shrink-0 hover:opacity-80 transition-opacity"
                    >
                      <img 
                        src={activeChat.product?.images?.[0] || "https://picsum.photos/100"} 
                        className="w-full h-full object-cover" 
                        alt="Item" 
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link href={`/product/${activeChat.productId}`} className="hover:text-brand transition-colors">
                        <p className="text-[10px] sm:text-xs font-black uppercase truncate">
                          {activeChat.product?.title || 'Producto'}
                        </p>
                        <p className="text-xs sm:text-sm font-black italic">
                          €{activeChat.product?.price?.toFixed(2) || '0.00'}
                        </p>
                      </Link>
                    </div>
                    <Link 
                      href={`/product/${activeChat.productId}`}
                      className="p-2 hover:bg-gray-100 rounded-lg border-2 border-black shrink-0"
                    >
                      <ExternalLink size={16} />
                    </Link>
                  </div>
                </div>
              )}

              {/* General Chat Banner */}
              {activeChat.productId === null && (
                <div className="p-2 sm:p-3 bg-brand/10 border-b-2 border-black flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0 pr-2">
                    <div className="w-10 h-10 border-2 border-black rounded-md bg-brand flex items-center justify-center shrink-0">
                      <MessageCircle size={20} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-xs font-black uppercase truncate">
                        Chat General
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-gray-600">
                        Conversación sin producto específico
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ÁREA DE MENSAJES */}
              <div className="flex-1 p-4 sm:p-6 space-y-4 overflow-y-auto flex flex-col bg-[#f8f9fa]">
                {messages.map((msg: any, i: number) => {
                  const isMe = msg.senderId === session?.user?.id;
                  const senderName = msg.sender?.name || (isMe ? "Tú" : "Usuario");
                  const isRead = msg.readAt !== null;
                  return (
                    <div 
                      key={msg.id || i} 
                      className={`max-w-[85%] ${isMe ? 'bg-black text-white self-end' : 'bg-white self-start'} p-3 rounded-2xl ${isMe ? 'rounded-bl-none' : 'rounded-br-none'} border-2 border-black shadow-[3px_3px_0px_black]`}
                    >
                      {!isMe && (
                        <p className="font-black text-[9px] uppercase tracking-wider mb-1 text-brand">
                          {senderName}
                        </p>
                      )}
                      <p className="font-bold text-[11px] uppercase tracking-tight">{msg.content}</p>
                      {isMe && (
                        <p className="text-[8px] mt-1 opacity-60 text-right">
                          {isRead ? 'visto ✓✓' : 'enviado'}
                        </p>
                      )}
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* FOOTER */}
              <footer className="p-2 sm:p-4 bg-white border-t-2 border-black shrink-0">
                <form onSubmit={handleSendMessage} className="flex gap-2 max-w-4xl mx-auto">
                  <Input 
                    placeholder="Escribe..." 
                    className="shadow-none focus-visible:shadow-none bg-gray-50 h-10 md:h-12"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <Button type="submit" disabled={isSending || !newMessage.trim()} className="px-4 sm:px-8 h-10 md:h-12 shrink-0">
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Button>
                </form>
              </footer>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="font-bold uppercase text-sm">Selecciona una conversación</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
