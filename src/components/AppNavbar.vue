<template>
  <nav class="fixed top-0 left-0 right-0 z-40 bg-[rgba(13,13,18,0.95)] border-b border-[var(--color-border-subtle)]">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <router-link to="/game" class="flex items-center gap-2 no-underline">
        <span class="text-2xl">💰</span>
        <span class="font-cinzel text-lg gold-text font-semibold">富贵生活</span>
      </router-link>
      <div class="flex items-center gap-6">
        <router-link 
          v-for="link in navLinks" 
          :key="link.path"
          :to="link.path"
          class="nav-link text-sm no-underline"
          :class="{ active: $route.path === link.path }"
        >
          {{ link.label }}
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
const navLinks = [
  { path: '/game', label: '开始游戏' },
  { path: '/admin', label: '题库管理' },
  { path: '/config', label: '游戏配置' },
  { path: '/plaza', label: '致富广场' }
]
</script>