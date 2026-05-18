import { defineEventHandler, readBody } from 'h3'

interface Message {
  id: string
  content: string
  createdAt: string
  ip: string
}

let messages: Message[] = []

export default defineEventHandler(() => {
  return {
    success: true,
    data: messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }
})