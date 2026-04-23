<template>
  <div class="min-h-screen pt-20 px-4 md:px-8 py-8">
    <div class="max-w-2xl mx-auto">
      <h2 class="font-cinzel text-2xl gold-text mb-6">游戏配置</h2>
      <div class="bg-[var(--color-bg-card)] rounded-2xl p-6 border border-[var(--color-border-subtle)]">
        <div class="mb-6">
          <label class="block text-sm font-medium mb-2">未作答题目处理方式</label>
          <select 
            v-model="config.unanswered_default" 
            class="w-full bg-[rgba(0,0,0,0.3)] border border-[var(--color-border-subtle)] rounded-lg p-3 text-sm focus:border-[var(--color-gold-primary)] focus:outline-none"
          >
            <option value="not_completed">视为未完成（必须全部作答才能提交）</option>
            <option value="default_no">默认为"否"（允许跳过题目）</option>
          </select>
          <p class="mt-2 text-xs text-[var(--color-text-muted)]">
            选择"视为未完成"时，玩家必须回答所有题目才能提交结果
          </p>
        </div>
        <button @click="saveConfig" class="btn-gold px-6 py-2 rounded-lg font-semibold text-sm text-[#0D0D12]">
          保存配置
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useGameStore } from '../stores/gameStore'
import { useToast } from '../composables/useToast'

const gameStore = useGameStore()
const { showToast } = useToast()

const config = ref({
  unanswered_default: 'not_completed'
})

async function loadConfig() {
  const res = await fetch('/api/config')
  config.value = await res.json()
}

async function saveConfig() {
  await fetch('/api/config', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(config.value)
  })
  showToast('配置已保存')
}

onMounted(() => {
  loadConfig()
})
</script>