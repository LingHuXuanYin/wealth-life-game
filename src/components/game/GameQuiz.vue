<template>
  <div class="hidden min-h-screen pt-20 pb-24 px-4 md:px-8">
    <!-- Progress Bar -->
    <div class="fixed top-14 left-0 right-0 h-1 bg-[rgba(201,168,76,0.1)] z-30">
      <div 
        class="h-full bg-gradient-to-r from-[var(--color-gold-primary)] to-[var(--color-gold-light)] transition-all duration-300" 
        :style="{ width: `${progress}%` }"
      ></div>
    </div>
    
    <div class="max-w-5xl mx-auto pt-4">
      <div class="text-center mb-8">
        <h2 class="font-cinzel text-2xl md:text-3xl gold-text mb-2">选择你体验过的项目</h2>
        <p class="text-[var(--color-text-muted)]">已完成 <span class="gold-text font-semibold">{{ gameStore.answeredCount }}</span> / {{ gameStore.questions.length }} 题</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <QuestionCard 
          v-for="(question, index) in gameStore.questions"
          :key="question.id"
          :question="question"
          :index="index"
        />
      </div>
    </div>
    
    <!-- Submit Button -->
    <div class="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[var(--color-bg-deep)] via-[var(--color-bg-deep)] to-transparent">
      <div class="max-w-md mx-auto">
        <button 
          @click="submitAnswers" 
          :disabled="!gameStore.canSubmit() || gameStore.loading"
          class="btn-gold w-full py-4 rounded-full font-semibold text-lg text-[#0D0D12)]"
        >
          {{ gameStore.loading ? '提交中...' : '查看结果' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGameStore } from '../../stores/gameStore'
import QuestionCard from './QuestionCard.vue'

const gameStore = useGameStore()

const progress = computed(() => {
  if (!gameStore.questions.length) return 0
  return (gameStore.answeredCount / gameStore.questions.length) * 100
})

async function submitAnswers() {
  await gameStore.submitAnswers()
}
</script>