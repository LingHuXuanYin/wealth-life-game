<template>
  <div v-if="show" class="fixed inset-0 z-50">
    <div class="modal-overlay absolute inset-0" @click="$emit('close')"></div>
    <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md">
      <div class="bg-[var(--color-bg-card)] rounded-2xl p-6 border border-[var(--color-border-subtle)] mx-4">
        <h3 class="font-cinzel text-xl gold-text mb-4">{{ isEdit ? '编辑题目' : '新增题目' }}</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-1">主标题</label>
            <input 
              v-model="form.main_title" 
              type="text" 
              class="custom-input w-full rounded-lg px-3 py-2 text-sm" 
              placeholder="如：高铁豪华商务座"
              maxlength="50"
            >
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">副标题</label>
            <textarea 
              v-model="form.sub_title" 
              class="custom-input w-full rounded-lg px-3 py-2 text-sm resize-none" 
              rows="2"
              placeholder="如：用12306积分坐了15分钟的高铁..."
              maxlength="100"
            ></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">得分（万金）</label>
            <input 
              v-model.number="form.score" 
              type="number" 
              class="custom-input w-full rounded-lg px-3 py-2 text-sm" 
              value="20"
              min="1"
              max="100"
            >
          </div>
        </div>
        <div class="flex gap-3 mt-6">
          <button 
            @click="$emit('close')" 
            class="flex-1 py-2 rounded-lg border border-[var(--color-border-subtle)] text-sm hover:bg-[var(--color-bg-card-hover)] transition-colors"
          >
            取消
          </button>
          <button 
            @click="save" 
            class="btn-gold flex-1 py-2 rounded-lg font-semibold text-sm text-[#0D0D12]"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  show: { type: Boolean, required: true },
  question: { type: Object, default: null }
})

const emit = defineEmits(['close', 'save'])

const form = ref({
  main_title: '',
  sub_title: '',
  score: 20
})

const isEdit = computed(() => !!props.question)

watch(() => props.show, (val) => {
  if (val) {
    if (props.question) {
      form.value = {
        main_title: props.question.main_title,
        sub_title: props.question.sub_title,
        score: props.question.score
      }
    } else {
      form.value = { main_title: '', sub_title: '', score: 20 }
    }
  }
})

async function save() {
  if (!form.value.main_title || !form.value.sub_title) return
  const method = isEdit.value ? 'PUT' : 'POST'
  const url = isEdit.value 
    ? `/api/admin/questions/${props.question.id}` 
    : '/api/admin/questions'
  
  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form.value)
  })
  emit('save')
}
</script>