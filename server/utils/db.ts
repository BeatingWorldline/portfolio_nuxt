export interface Message {
  id: string
  content: string
  createdAt: string
  ip: string
}

export const messages: Message[] = []
