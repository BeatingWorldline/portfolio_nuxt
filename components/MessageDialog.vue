<script setup lang="ts">
import { ref } from 'vue'
import { X, Send, MessageCircle } from 'lucide-vue-next'
import { useMessages } from '~/composables/useMessages'

const { addMessage } = useMessages()

const isOpen = ref(false)
const message = ref('')
const sending = ref(false)
const showSuccess = ref(false)

const openDialog = () => {
  isOpen.value = true
}

const closeDialog = () => {
  isOpen.value = false
  message.value = ''
  showSuccess.value = false
}

const handleSend = async () => {
  if (!message.value.trim()) return
  
  sending.value = true
  const result = await addMessage(message.value)
  sending.value = false
  
  if (result.success) {
    showSuccess.value = true
    message.value = ''
    setTimeout(() => {
      showSuccess.value = false
      closeDialog()
    }, 1500)
  } else {
    alert(result.message)
  }
}

defineExpose({
  openDialog
})
</script>

<template>
  <div>
    <button
      @click="openDialog"
      class="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center z-50"
      title="留言"
    >
      <MessageCircle class="w-7 h-7" />
    </button>

    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-50"
        @click.self="closeDialog"
      >
        <div class="w-full sm:w-[400px] sm:rounded-2xl bg-white shadow-2xl overflow-hidden transform transition-all">
          <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 class="text-lg font-semibold text-gray-800">留下您的留言</h3>
            <button
              @click="closeDialog"
              class="p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X class="w-5 h-5 text-gray-500" />
            </button>
          </div>
          
          <div class="p-6">
            <div v-if="showSuccess" class="text-center py-4">
              <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p class="text-green-600 font-medium">留言成功！</p>
            </div>
            
            <textarea
              v-model="message"
              :disabled="showSuccess"
              placeholder="请输入留言（不超过50字）"
              maxlength="50"
              class="w-full h-28 px-4 py-3 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              @keydown.enter.exact.prevent="handleSend"
            />
            
            <div class="flex justify-between items-center mt-4">
              <span class="text-sm text-gray-400">{{ message.length }}/50</span>
              <button
                @click="handleSend"
                :disabled="!message.trim() || sending || showSuccess"
                class="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
              >
                <Send class="w-4 h-4" />
                {{ sending ? '发送中...' : '发送' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 0.3s ease;
}

.modal-enter-from > div,
.modal-leave-to > div {
  transform: translateY(100%);
}

@media (min-width: 640px) {
  .modal-enter-from > div,
  .modal-leave-to > div {
    transform: scale(0.9);
  }
}
</style>