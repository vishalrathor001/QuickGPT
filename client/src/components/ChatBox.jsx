
import React, { useEffect, useRef, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import Message from './Message'
import toast from 'react-hot-toast'

const ChatBox = () => {

  const containerRef = useRef(null)

  const { selectedChat, theme, user, axios, token, setUser } = useAppContext()

  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const [prompt, setPrompt] = useState('')
  const [mode, setMode] = useState('text')
  const [isPublished, setIsPublished] = useState(false)


  // Handle message submission
  const onSubmit = async (e) => {
    e.preventDefault()

    if (!user) {
      return toast.error("Login to send message")
    }

    if (!selectedChat?._id) {
      return toast.error("Please select a chat first")
    }

    if (!prompt.trim() || loading) return

    const submittedPrompt = prompt.trim()
    const currentMode = mode
    const optimisticId = `temp-${Date.now()}`

    // Create temporary user message
    const optimisticMessage = {
      localId: optimisticId,
      role: "user",
      content: submittedPrompt,
      timestamp: Date.now(),
      isImage: false,
    }

    setLoading(true)
    setPrompt("")

    // Immediately display user's message
    setMessages((prev) => [...prev, optimisticMessage])

    try {
      const { data } = await axios.post(
        `/api/message/${currentMode}`,
        {
          chatId: selectedChat._id,
          prompt: submittedPrompt,
          isPublished,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      )

      // Check API response
      if (!data.success || !data.reply) {
        const apiError = new Error("AI generation failed")
        apiError.isApiError = true
        throw apiError
      }

      // Add AI response
      setMessages((prev) => [...prev, data.reply])

      // Update credits after successful response
      const creditsUsed = currentMode === "image" ? 2 : 1

      setUser((prev) => ({
        ...prev,
        credits: Math.max(0, (prev.credits ?? 0) - creditsUsed),
      }))

    } catch (error) {

      console.error("Message submission error:", error)

      // Remove temporary message
      setMessages((prev) =>
        prev.filter((message) => message.localId !== optimisticId)
      )

      // Restore original prompt
      setPrompt(submittedPrompt)

      // User-friendly error messages
      let errorMessage = "Unable to generate a response. Please try again."

      if (error.isApiError) {
        errorMessage =
          "Our AI service couldn't process your request. Please try again."
      } else if (!error.response) {
        errorMessage =
          "Connection problem. Please check your internet."
      } else if (error.response.status === 429) {
        errorMessage =
          "Too many requests. Please try again shortly."
      } else if (
        error.response.status === 401 ||
        error.response.status === 403
      ) {
        errorMessage =
          "Your session may have expired. Please log in again."
      } else if (error.response.status >= 500) {
        errorMessage =
          "Our AI service is temporarily unavailable. Please try again."
      }

      toast.error(errorMessage)

    } finally {
      setLoading(false)
    }
  }


  // Load selected chat messages
  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages || [])
    } else {
      setMessages([])
    }
  }, [selectedChat])


  // Auto-scroll to latest message
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      })
    }
  }, [messages])


  return (
    <div className='flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40'>

      {/* Chat Messages */}
      <div
        ref={containerRef}
        className='flex-1 mb-5 overflow-y-scroll'
      >

        {messages.length === 0 && (
          <div className='h-full flex flex-col items-center justify-center gap-2 text-primary'>

            <img
              src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark}
              alt=""
              className='w-full max-w-56 sm:max-w-68'
            />

            <p className='mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white'>
              Ask me anything.
            </p>

          </div>
        )}

        {messages.map((message, index) => (
          <Message key={index} message={message} />
        ))}


        {/* Three Dots Loading */}
        {loading && (
          <div className='loader flex items-center gap-1.5'>

            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>

            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>

            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>

          </div>
        )}

      </div>


      {/* Image Publishing Option */}
      {mode === 'image' && (
        <label className='inline-flex items-center gap-2 mb-3 text-sm mx-auto'>

          <p className='text-xs'>
            Publish Generated Image to Community
          </p>

          <input
            type="checkbox"
            className='cursor-pointer'
            checked={isPublished}
            disabled={loading}
            onChange={(e) => setIsPublished(e.target.checked)}
          />

        </label>
      )}


      {/* Prompt Input Box */}
      <form
        onSubmit={onSubmit}
        className='bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-4 items-center'
      >

        {/* Mode Selector */}
        <select
          onChange={(e) => setMode(e.target.value)}
          value={mode}
          disabled={loading}
          className='text-sm pl-3 pr-2 outline-none disabled:opacity-50'
        >
          <option className='dark:bg-purple-900' value="text">
            Text
          </option>

          <option className='dark:bg-purple-900' value="image">
            Image
          </option>

        </select>


        {/* Prompt Input */}
        <input
          onChange={(e) => setPrompt(e.target.value)}
          value={prompt}
          type="text"
          placeholder="Type your prompt here..."
          disabled={loading}
          className='flex-1 w-full text-sm outline-none disabled:opacity-50'
          required
        />


        {/* Send Button */}
        <button
          type="submit"
          disabled={loading}
          className='disabled:opacity-50'
        >
          <img
            src={loading ? assets.stop_icon : assets.send_icon}
            className='w-8 cursor-pointer'
            alt={loading ? "Generating response" : "Send message"}
          />
        </button>

      </form>

    </div>
  )
}

export default ChatBox
