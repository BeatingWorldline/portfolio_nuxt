import { defineEventHandler } from 'h3'

export default defineEventHandler(async () => {
  const messages: any = await useStorage('db').getItem('messages') || []

  return {
    success: true,
    data: messages.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }
})