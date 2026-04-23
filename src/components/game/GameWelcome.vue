<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4 py-12 pt-20">
    <div class="text-center max-w-2xl">
      <div class="mb-6">
        <span class="inline-block px-4 py-1.5 rounded-full text-xs tracking-widest gold-text border border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.05)]">生活体验测试</span>
      </div>
      <h1 class="font-cinzel text-4xl md:text-6xl font-bold mb-4 gold-text tracking-wide">富贵生活体验指南</h1>
      <p class="text-xl md:text-2xl text-[var(--color-text-muted)] mb-8 font-light">你，体验过多少次豪门生活？</p>
      <div class="flex items-center justify-center gap-4 mb-8">
        <div class="w-16 h-px bg-gradient-to-r from-transparent to-[var(--color-gold-primary)]"></div>
        <div class="w-2 h-2 rounded-full bg-[var(--color-gold-primary)]"></div>
        <div class="w-16 h-px bg-gradient-to-l from-transparent to-[var(--color-gold-primary)]"></div>
      </div>
      <p class="text-[var(--color-text-muted)] leading-relaxed mb-12 max-w-lg mx-auto">
        普通人如何假装很有钱？<br>
        我们买不起豪车别墅，但可以用<span class="gold-text">巧妙的方式</span>获得短暂的豪华体验。
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 w-full max-w-4xl">
      <div class="bg-[var(--color-bg-card)] rounded-2xl p-5 border border-[var(--color-border-subtle)]">
        <div class="text-2xl mb-2">🚄</div>
        <div class="font-semibold mb-1">高铁商务座</div>
        <div class="text-sm text-[var(--color-text-muted)]">积分换座+商务餐</div>
      </div>
      <div class="bg-[var(--color-bg-card)] rounded-2xl p-5 border border-[var(--color-border-subtle)]">
        <div class="text-2xl mb-2">✈️</div>
        <div class="font-semibold mb-1">头等舱体验</div>
        <div class="text-sm text-[var(--color-text-muted)]">里程升舱躺平飞</div>
      </div>
      <div class="bg-[var(--color-bg-card)] rounded-2xl p-5 border border-[var(--color-border-subtle)]">
        <div class="text-2xl mb-2">🏎️</div>
        <div class="font-semibold mb-1">跑车试驾</div>
        <div class="text-sm text-[var(--color-text-muted)]">4S店免费体验</div>
      </div>
    </div>
    <button @click="startGame" class="btn-gold px-10 py-4 rounded-full font-semibold text-lg text-[#0D0D12] gold-glow">
      开始测试
    </button>
    <p class="mt-6 text-sm text-[var(--color-text-muted)]">
      共 <span class="gold-text">{{ gameStore.questions.length }}</span> 道题 · 每题可自定义得分
    </p>
  </div>
</template>

<script setup>
import { useGameStore } from '../../stores/gameStore'

const gameStore = useGameStore()

function startGame() {
  gameStore.setStep('quiz')
}
</script>