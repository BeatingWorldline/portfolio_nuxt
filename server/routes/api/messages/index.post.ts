import { defineEventHandler, readBody, getRequestIP } from 'h3'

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
  
  const newMessage = {
    id: Date.now().toString(),
    content,
    createdAt: new Date().toISOString(),
    ip
  }
  
  const storage = useStorage('db')
  const messages: any = await storage.getItem('messages') || []
  
  messages.push(newMessage)
  
  await storage.setItem('messages', messages)
  
  return {
    success: true,
    data: newMessage
  }
})