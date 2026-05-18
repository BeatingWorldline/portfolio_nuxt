import { defineEventHandler, readBody, getRequestIP } from 'h3'
import { messages, type Message } from '../../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const content = (body.content || '').trim()
  
  if (!content) {
    return {
      success: false,
      message: '留言内容不能为空'
    }
  }
  
  if (content.length > 50) {
    return {
      success: false,
      message: '留言内容不能超过50字'
    }
  }

  const ip = getRequestIP(event) || 'unknown'
  
  const newMessage: Message = {
    id: Date.now().toString(),
    content,
    createdAt: new Date().toISOString(),
    ip
  }
  
  messages.push(newMessage)
  
  return {
    success: true,
    data: newMessage
  }
})