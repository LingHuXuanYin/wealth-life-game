<template>
  <div :class="['page', 'active']">
    <GameWelcome v-if="gameStore.currentStep === 'welcome'" />
    <GameQuiz v-else-if="gameStore.currentStep === 'quiz'" />
    <GameResult v-else-if="gameStore.currentStep === 'result'" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useGameStore } from '../stores/gameStore'
import GameWelcome from '../components/game/GameWelcome.vue'
import GameQuiz from '../components/game/GameQuiz.vue'
import GameResult from '../components/game/GameResult.vue'

const gameStore = useGameStore()

onMounted(async () => {
  await gameStore.loadConfig()
  await gameStore.fetchQuestions()
})
</script>