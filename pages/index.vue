<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown, ExternalLink, QrCode, ArrowRight } from 'lucide-vue-next'
import { usePortfolio } from '~/composables/usePortfolio'
import MessageDialog from '~/components/MessageDialog.vue'
import MessageList from '~/components/MessageList.vue'

const { portfolioData } = usePortfolio()
const expandedGroups = ref<Set<number>>(new Set([0, 1, 2]))
const messageDialogRef = ref<InstanceType<typeof MessageDialog> | null>(null)

const toggleGroup = (index: number) => {
  if (expandedGroups.value.has(index)) {
    expandedGroups.value.delete(index)
  } else {
    expandedGroups.value.add(index)
  }
}

const isExpanded = (index: number) => expandedGroups.value.has(index)

const isMiniProgram = (tags: string[]) => tags.includes('微信小程序')

const showModal = (image: string, tip: string) => {
  alert(`图片预览: ${image}\n提示: ${tip}`)
}

const showTip = (tip: string) => {
  alert(tip)
}
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <header class="bg-gradient-to-b from-white to-gray-50 border-b border-gray-200 py-16 px-4 relative overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600"></div>
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
          前端开发作品集
        </h1>
        <p class="text-lg text-gray-500 max-w-xl mx-auto">
          深耕前端技术领域，专注于构建高质量的 Web 应用。
        </p>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-4 py-8">
      <div class="space-y-6">
        <section
          v-for="(group, groupIndex) in portfolioData"
          :key="groupIndex"
          class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
        >
          <button
            @click="toggleGroup(groupIndex)"
            class="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
          >
            <div class="flex items-center gap-4">
              <div
                class="w-1 h-8 bg-blue-500 rounded-r-full transition-opacity duration-300"
                :class="isExpanded(groupIndex) ? 'opacity-100' : 'opacity-0'"
              ></div>
              <div>
                <h2 class="text-lg font-semibold text-gray-800">{{ group.groupTitle }}</h2>
                <p v-if="group.groupDesc" class="text-sm text-gray-500 mt-1">{{ group.groupDesc }}</p>
              </div>
            </div>
            <ChevronDown
              class="w-5 h-5 text-gray-400 transition-transform duration-300"
              :class="isExpanded(groupIndex) ? 'rotate-180' : ''"
            />
          </button>

          <Transition name="expand">
            <div v-if="isExpanded(groupIndex)" class="px-6 pb-6">
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pt-4">
                <a
                  v-for="card in group.cards"
                  :key="card.title"
                  :href="card.link || 'javascript:void(0)'"
                  :target="card.link?.startsWith('http') ? '_blank' : '_self'"
                  :rel="card.link?.startsWith('http') ? 'noopener noreferrer' : ''"
                  @click.prevent="isMiniProgram(card.tags) ? showModal(card.image, card.tip || '请使用微信扫码体验') : (card.link ? '' : showTip(card.tip || '暂无链接'))"
                  class="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-blue-200 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div
                    class="relative overflow-hidden bg-gray-100"
                    :style="card.aspectRatio ? `aspect-ratio: ${card.aspectRatio}` : 'aspect-video'"
                  >
                    <img
                      :src="card.image"
                      :alt="card.title"
                      class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span class="px-4 py-2 bg-white rounded-full text-sm font-medium flex items-center gap-2 shadow-lg">
                        {{ isMiniProgram(card.tags) ? '扫码体验' : (card.link ? '访问网站' : '查看详情') }}
                        <QrCode v-if="isMiniProgram(card.tags)" class="w-4 h-4" />
                        <ExternalLink v-else class="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                  <div class="p-4">
                    <div class="flex items-start justify-between mb-2">
                      <h3 class="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">{{ card.title }}</h3>
                      <ArrowRight class="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p class="text-sm text-gray-500 mb-3 line-clamp-2">{{ card.desc }}</p>
                    <div class="flex flex-wrap gap-2">
                      <span
                        v-for="tag in card.tags"
                        :key="tag"
                        class="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors"
                      >
                        {{ tag }}
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </Transition>
        </section>

        <MessageList />
      </div>
    </main>

    <MessageDialog ref="messageDialogRef" />
  </div>
</template>

<style>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>