<template>
  <div class="hidden min-h-screen flex flex-col items-center justify-center px-4 py-12 pt-20">
    <!-- Total Gold Display -->
    <div class="text-center mb-8">
      <div class="mb-4 text-[var(--color-text-muted)]">你的富贵指数</div>
      <div class="gold-glow gold-pulse rounded-full px-8 py-6 inline-block bg-[rgba(201,168,76,0.1)] border border-[var(--color-gold-primary)]">
        <span class="font-playfair text-5xl md:text-7xl font-bold gold-text">{{ displayGold }}</span>
        <span class="text-2xl md:text-3xl gold-text ml-2">万金</span>
      </div>
    </div>
    
    <!-- Luxury/Frugal Stats -->
    <div class="flex gap-6 mb-6">
      <div class="bg-[rgba(74,222,128,0.1)] rounded-xl px-6 py-3 border border-[rgba(74,222,128,0.3)]">
        <span class="text-2xl font-playfair text-[var(--color-accent-yes)]">{{ gameStore.yesCount }}</span>
        <span class="text-sm text-[var(--color-text-muted)] ml-1">次奢侈</span>
      </div>
      <div class="bg-[rgba(248,113,113,0.1)] rounded-xl px-6 py-3 border border-[rgba(248,113,113,0.3)]">
        <span class="text-2xl font-playfair text-[var(--color-accent-no)]">{{ gameStore.noCount }}</span>
        <span class="text-sm text-[var(--color-text-muted)] ml-1">次节俭</span>
      </div>
    </div>
    
    <!-- Rank Section -->
    <div class="text-center mb-8 max-w-md" v-if="gameStore.resultData">
      <div class="font-cinzel text-2xl md:text-3xl mb-3 gold-text">{{ rankTitle }}</div>
      <p class="text-[var(--color-text-muted)] leading-relaxed">{{ rankDesc }}</p>
    </div>
    
    <!-- Percentile -->
    <div class="bg-[var(--color-bg-card)] rounded-2xl p-6 border border-[var(--color-border-subtle)] mb-8 w-full max-w-md text-center" v-if="gameStore.resultData">
      <div class="text-3xl font-playfair gold-text mb-2">超过 <span>{{ gameStore.resultData.percentile }}</span>% 的用户</div>
      <div class="text-sm text-[var(--color-text-muted)]">和你一样追求生活品质</div>
    </div>
    
    <!-- Custom Answers -->
    <div class="w-full max-w-lg mb-8" v-if="customList.length > 0">
      <h3 class="font-cinzel text-xl gold-text mb-4 text-center">我的独家体验</h3>
      <div class="space-y-3">
        <div 
          v-for="item in customList" 
          :key="item.title"
          class="bg-[var(--color-bg-card)] rounded-xl p-4 border border-[var(--color-border-subtle)]"
        >
          <div class="text-sm gold-text mb-1">{{ item.title }}</div>
          <div class="text-sm text-[var(--color-text-muted)]">{{ item.custom }}</div>
        </div>
      </div>
    </div>
    
    <!-- Action Buttons -->
    <div class="flex gap-4">
      <button @click="retry" class="px-8 py-3 rounded-full font-semibold border border-[var(--color-gold-primary)] gold-text hover:bg-[rgba(201,168,76,0.1)] transition-colors">
        重新测试
      </button>
      <button @click="share" class="btn-gold px-8 py-3 rounded-full font-semibold text-[#0D0D12]">
        分享结果
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import { useToast } from '../../composables/useToast'

const gameStore = useGameStore()
const { showToast } = useToast()

const displayGold = ref(0)

const customList = computed(() => {
  return gameStore.questions
    .filter(q => gameStore.answers[q.id]?.custom)
    .map(q => ({
      title: q.main_title,
      custom: gameStore.answers[q.id].custom
    }))
})

const rankData = computed(() => {
  const gold = displayGold.value
  if (gold === 0) return { title: '穷但快乐着', desc: '没关系，富贵生活的大门永远为你敞开！' }
  if (gold <= 60) return { title: '小资玩家', desc: '你已经入门了富贵生活体验，继续保持！' }
  if (gold <= 140) return { title: '豪门体验家', desc: '你对生活品质有着独到的追求，佩服！' }
  return { title: '人上人', desc: '你是真正的富贵生活体验大师！' }
})

const rankTitle = computed(() => rankData.value.title)
const rankDesc = computed(() => rankData.value.desc)

function animateNumber() {
  if (!gameStore.resultData) return
  const target = gameStore.resultData.total_gold / 10000
  const duration = 1500
  const start = performance.now()
  
  function update(now) {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    displayGold.value = Math.round(target * eased)
    if (progress < 1) requestAnimationFrame(update)
  }
  requestAnimationFrame(update)
}

function retry() {
  gameStore.reset()
}

function share() {
  if (!gameStore.resultData) return
  const text = `我在「富贵生活体验指南」获得了 ${displayGold.value} 万金，超过 ${gameStore.resultData.percentile}% 的用户！`
  if (navigator.share) {
    navigator.share({ title: '富贵生活体验指南', text })
  } else {
    navigator.clipboard.writeText(text)
    showToast('已复制到剪贴板')
  }
}

onMounted(() => {
  if (gameStore.resultData) {
    animateNumber()
  }
})
</script>