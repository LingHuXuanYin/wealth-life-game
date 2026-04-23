import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useGameStore = defineStore('game', () => {
  const questions = ref([])
  const answers = ref({})
  const resultData = ref(null)
  const config = ref({})
  const currentStep = ref('welcome') // welcome | quiz | result
  const loading = ref(false)

  const answeredCount = computed(() => Object.keys(answers.value).length)
  const totalGold = computed(() => {
    return Object.values(answers.value).reduce((sum, a) => sum + (a.answer === 'yes' ? a.score : 0), 0)
  })
  const yesCount = computed(() => {
    return Object.values(answers.value).filter(a => a.answer === 'yes').length
  })
  const noCount = computed(() => {
    return Object.values(answers.value).filter(a => a.answer === 'no').length
  })

  async function fetchQuestions() {
    loading.value = true
    try {
      const res = await fetch('/api/questions')
      const data = await res.json()
      questions.value = data.questions
    } finally {
      loading.value = false
    }
  }

  async function loadConfig() {
    const res = await fetch('/api/config')
    config.value = await res.json()
  }

  function selectAnswer(questionId, answer, score) {
    answers.value[questionId] = {
      ...answers.value[questionId],
      answer,
      score,
      custom: answers.value[questionId]?.custom || ''
    }
  }

  function setCustomAnswer(questionId, custom) {
    if (answers.value[questionId]) {
      answers.value[questionId].custom = custom
    }
  }

  function canSubmit() {
    const allowSkip = config.value.unanswered_default === 'default_no'
    return allowSkip || answeredCount.value >= questions.value.length
  }

  async function submitAnswers() {
    loading.value = true
    try {
      const payload = {
        answers: questions.value.map(q => ({
          question_id: q.id,
          answer: answers.value[q.id]?.answer || 'no',
          custom: answers.value[q.id]?.custom || ''
        }))
      }
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      resultData.value = await res.json()
      currentStep.value = 'result'
    } finally {
      loading.value = false
    }
  }

  function reset() {
    answers.value = {}
    resultData.value = null
    currentStep.value = 'welcome'
  }

  function setStep(step) {
    currentStep.value = step
  }

  return {
    questions,
    answers,
    resultData,
    config,
    currentStep,
    loading,
    answeredCount,
    totalGold,
    yesCount,
    noCount,
    fetchQuestions,
    loadConfig,
    selectAnswer,
    setCustomAnswer,
    canSubmit,
    submitAnswers,
    reset,
    setStep
  }
})