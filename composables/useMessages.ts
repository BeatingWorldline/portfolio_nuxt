export interface Message {
  id: string
  content: string
  createdAt: string
  ip: string
}

export function useMessages() {
  const messages = ref<Message[]>([])
  const loading = ref(false)
  const error = ref('')

  const fetchMessages = async () => {
    loading.value = true
    error.value = ''
    try {
      const response = await fetch('/api/messages')
      const data = await response.json()
      if (data.success) {
        messages.value = data.data
      } else {
        error.value = data.message || '获取留言失败'
      }
    } catch (err) {
      error.value = '网络错误'
    } finally {
      loading.value = false
    }
  }

  const addMessage = async (content: string): Promise<{ success: boolean; message?: string }> => {
    if (!content.trim()) {
      return { success: false, message: '留言内容不能为空' }
    }
    if (content.length > 50) {
      return { success: false, message: '留言内容不能超过50字' }
    }

    loading.value = true
    error.value = ''
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ content })
      })
      const data = await response.json()
      if (data.success) {
        await fetchMessages()
        return { success: true }
      } else {
        return { success: false, message: data.message || '提交失败' }
      }
    } catch (err) {
      return { success: false, message: '网络错误' }
    } finally {
      loading.value = false
    }
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    return `${year}-${month}-${day} ${hours}:${minutes}`
  }

  return {
    messages,
    loading,
    error,
    fetchMessages,
    addMessage,
    formatDate
  }
}