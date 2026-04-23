<template>
  <div 
    class="question-card rounded-2xl p-5 card-enter"
    :class="{ 'answered-yes': currentAnswer === 'yes', 'answered-no': currentAnswer === 'no' }"
    :style="{ animationDelay: `${index * 0.05}s` }"
  >
    <div class="flex items-start justify-between mb-3">
      <span class="text-xs gold-text opacity-70">第 {{ index + 1 }} 题 · {{ question.score }}万金</span>
      <span v-if="currentAnswer === 'yes'" class="gold-badge hidden font-playfair text-sm gold-text">💰+{{ question.score }}万</span>
    </div>
    <h3 class="font-semibold text-lg mb-2">{{ question.main_title }}</h3>
    <p class="text-sm text-[var(--color-text-muted)] mb-4">{{ question.sub_title }}</p>
    
    <div class="flex gap-3 mb-3">
      <button 
        @click="selectAnswer('yes')"
        class="choice-btn yes-btn flex-1 py-2.5 rounded-lg text-sm font-medium"
        :class="{ selected: currentAnswer === 'yes' }"
      >
        ✓ 是
      </button>
      <button 
        @click="selectAnswer('no')"
        class="choice-btn no-btn flex-1 py-2.5 rounded-lg text-sm font-medium"
        :class="{ selected: currentAnswer === 'no' }"
      >
        ✗ 否
      </button>
    </div>
    
    <div v-if="currentAnswer === 'yes'" class="custom-section mt-3">
      <button 
        @click="showCustom = !showCustom"
        class="expand-custom text-xs text-[var(--color-text-muted)] hover:text-[var(--color-gold-primary)] transition-colors mb-2"
      >
        {{ showCustom ? '▼' : '+' }} 补充我的体验方式
      </button>
      <div v-if="showCustom" class="custom-input-wrapper">
        <textarea 
          v-model="customAnswer"
          class="custom-input w-full rounded-lg p-3 text-sm resize-none" 
          rows="2" 
          placeholder="说说你是怎么体验的..."
          maxlength="200"
        ></textarea>
        <div class="text-right text-xs text-[var(--color-text-muted)] mt-1">{{ customAnswer.length }}/200</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useGameStore } from '../../stores/gameStore'

const props = defineProps({
  question: { type: Object, required: true },
  index: { type: Number, required: true }
})

const gameStore = useGameStore()
const showCustom = ref(false)

const currentAnswer = computed(() => gameStore.answers[props.question.id]?.answer)
const customAnswer = ref(gameStore.answers[props.question.id]?.custom || '')

function selectAnswer(answer) {
  gameStore.selectAnswer(props.question.id, answer, props.question.score)
}

watch(customAnswer, (val) => {
  gameStore.setCustomAnswer(props.question.id, val)
})
</script>

<style scoped>
.gold-badge:not(.hidden) {
  display: block;
}
</style>