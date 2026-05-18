<script setup lang="ts">
import { onMounted } from 'vue'
import { MessageSquare, Clock, Globe } from 'lucide-vue-next'
import { useMessages } from '~/composables/useMessages'

const { messages, loading, fetchMessages, formatDate } = useMessages()

onMounted(() => {
  fetchMessages()
})
</script>

<template>
  <section class="mt-12 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
    <div class="px-6 py-4 border-b border-gray-100">
      <h2 class="text-xl font-semibold text-gray-800 flex items-center gap-2">
        <MessageSquare class="w-5 h-5 text-blue-500" />
        留言板
      </h2>
    </div>
    
    <div class="p-6">
      <div v-if="loading" class="flex justify-center py-8">
        <div class="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
      
      <div v-else-if="messages.length === 0" class="text-center py-12 text-gray-400">
        <MessageSquare class="w-16 h-16 mx-auto mb-4 opacity-50" />
        <p>暂无留言，快来留下第一条吧！</p>
      </div>
      
      <div v-else class="space-y-4">
        <div
          v-for="msg in messages"
          :key="msg.id"
          class="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <p class="text-gray-800 mb-2">{{ msg.content }}</p>
          <div class="flex items-center gap-4 text-sm text-gray-400">
            <span class="flex items-center gap-1">
              <Clock class="w-3.5 h-3.5" />
              {{ formatDate(msg.createdAt) }}
            </span>
            <span class="flex items-center gap-1">
              <Globe class="w-3.5 h-3.5" />
              {{ msg.ip }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>