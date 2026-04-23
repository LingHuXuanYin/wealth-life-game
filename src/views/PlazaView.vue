<template>
  <div class="min-h-screen pt-20 px-4 md:px-8 py-8">
    <div class="max-w-4xl mx-auto">
      <h2 class="font-cinzel text-2xl gold-text mb-6">致富广场</h2>
      
      <!-- Post Comment -->
      <div class="bg-[var(--color-bg-card)] rounded-2xl p-6 border border-[var(--color-border-subtle)] mb-8">
        <h3 class="font-semibold mb-4">分享你的富贵体验</h3>
        <div class="flex gap-3 mb-3">
          <input 
            v-model="nickname" 
            type="text" 
            placeholder="昵称（可选）" 
            class="custom-input w-32 rounded-lg px-3 py-2 text-sm" 
            maxlength="20"
          >
          <input 
            v-model="content" 
            type="text" 
            placeholder="说说你的富贵生活体验..." 
            class="custom-input flex-1 rounded-lg px-3 py-2 text-sm" 
            maxlength="200"
            @input="updateCharCount"
          >
        </div>
        <div class="flex justify-between items-center">
          <span class="text-xs text-[var(--color-text-muted)]">{{ charCount }}/200</span>
          <button @click="postComment" class="btn-gold px-4 py-2 rounded-lg font-semibold text-sm text-[#0D0D12]">
            发表
          </button>
        </div>
      </div>

      <!-- Comments Masonry -->
      <div class="masonry">
        <div v-for="comment in comments" :key="comment.id" class="masonry-item">
          <div 
            class="sticky-note rounded-xl p-4 shadow-lg"
            :class="'gradient-bg-' + comment.gradient_bg"
          >
            <div class="flex justify-between items-start mb-2">
              <span class="font-semibold text-sm">{{ comment.nickname || '匿名富豪' }}</span>
              <button @click="deleteComment(comment.id)" class="text-red-500 hover:text-red-700 text-xs">删除</button>
            </div>
            <p class="text-sm mb-3 whitespace-pre-wrap">{{ comment.content }}</p>
            <div class="flex items-center justify-between text-xs text-gray-600">
              <span>{{ formatDate(comment.created_at) }}</span>
              <button @click="likeComment(comment.id)" class="flex items-center gap-1 hover:text-red-600 transition-colors">
                ♥ {{ comment.likes }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from '../composables/useToast'

const { showToast } = useToast()

const comments = ref([])
const nickname = ref('')
const content = ref('')
const charCount = ref(0)

function updateCharCount() {
  charCount.value = content.value.length
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString()
}

async function loadComments() {
  const res = await fetch('/api/comments')
  const data = await res.json()
  comments.value = data.comments
}

async function postComment() {
  if (!content.value.trim()) {
    showToast('请输入内容', 'error')
    return
  }
  // 随机 1-8 的渐变配色
  const gradientBg = Math.floor(Math.random() * 8) + 1
  await fetch('/api/comments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nickname: nickname.value.trim() || '匿名富豪',
      content: content.value.trim(),
      gradient_bg: gradientBg
    })
  })
  content.value = ''
  charCount.value = 0
  showToast('发表成功')
  await loadComments()
}

async function likeComment(id) {
  await fetch(`/api/comments/${id}/like`, { method: 'POST' })
  await loadComments()
}

async function deleteComment(id) {
  if (!confirm('确定删除？')) return
  await fetch(`/api/comments/${id}`, { method: 'DELETE' })
  showToast('已删除')
  await loadComments()
}

onMounted(() => {
  loadComments()
})
</script>

<style scoped>
.masonry {
  column-count: 3;
  column-gap: 16px;
}

@media (max-width: 1024px) {
  .masonry {
    column-count: 2;
  }
}

@media (max-width: 640px) {
  .masonry {
    column-count: 1;
  }
}

.masonry-item {
  break-inside: avoid;
  margin-bottom: 16px;
}
</style>