<template>
  <div class="min-h-screen pt-20 px-4 md:px-8 py-8">
    <div class="max-w-5xl mx-auto">
      <div class="flex items-center justify-between mb-6">
        <h2 class="font-cinzel text-2xl gold-text">题库管理</h2>
        <button @click="openModal()" class="btn-gold px-4 py-2 rounded-lg font-semibold text-sm text-[#0D0D12]">
          + 新增题目
        </button>
      </div>
      <div class="space-y-3">
        <div 
          v-for="(question, index) in questions" 
          :key="question.id"
          class="bg-[var(--color-bg-card)] rounded-xl p-4 border border-[var(--color-border-subtle)] flex items-center gap-4"
        >
          <span class="text-sm text-[var(--color-text-muted)] w-8">{{ index + 1 }}</span>
          <div class="flex-1">
            <div class="font-semibold">{{ question.main_title }}</div>
            <div class="text-sm text-[var(--color-text-muted)]">{{ question.sub_title }}</div>
          </div>
          <span class="gold-text font-semibold">{{ question.score }}万</span>
          <button @click="openModal(question.id)" class="p-2 hover:bg-[var(--color-bg-card-hover)] rounded-lg transition-colors">
            ✏️
          </button>
          <button @click="deleteQuestion(question.id)" class="p-2 hover:bg-[rgba(248,113,113,0.1)] rounded-lg transition-colors text-[var(--color-accent-no)]">
            🗑️
          </button>
        </div>
      </div>
    </div>
    
    <QuestionModal 
      :show="showModal" 
      :question="editingQuestion" 
      @close="showModal = false" 
      @save="saveQuestion" 
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useGameStore } from '../stores/gameStore'
import { useToast } from '../composables/useToast'
import QuestionModal from '../components/admin/QuestionModal.vue'

const gameStore = useGameStore()
const { showToast } = useToast()

const questions = ref([])
const showModal = ref(false)
const editingQuestion = ref(null)

async function loadQuestions() {
  const res = await fetch('/api/admin/questions')
  const data = await res.json()
  questions.value = data.questions
}

function openModal(id = null) {
  if (id) {
    editingQuestion.value = questions.value.find(q => q.id === id)
  } else {
    editingQuestion.value = null
  }
  showModal.value = true
}

async function saveQuestion() {
  await loadQuestions()
  showModal.value = false
}

async function deleteQuestion(id) {
  if (!confirm('确定删除？')) return
  await fetch(`/api/admin/questions/${id}`, { method: 'DELETE' })
  showToast('已删除')
  await loadQuestions()
}

onMounted(() => {
  loadQuestions()
})
</script>