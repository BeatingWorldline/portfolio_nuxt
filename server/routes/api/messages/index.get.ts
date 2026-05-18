import { defineEventHandler } from 'h3'
import { messages } from '../../../utils/db'

export default defineEventHandler(() => {
  return {
    success: true,
    data: messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }
})