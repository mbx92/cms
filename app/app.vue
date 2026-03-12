<template>
  <div class="min-h-screen bg-base-200">
    <NuxtRouteAnnouncer />

    <main class="mx-auto max-w-3xl px-4 py-12">
      <div class="card border border-base-300 bg-base-100 shadow-xl">
        <div class="card-body gap-6">
          <div>
            <span class="badge badge-primary">Nuxt 4 Starter</span>
            <h1 class="mt-3 text-3xl font-bold">Nuxt + Tailwind + daisyUI + Prisma</h1>
            <p class="mt-2 text-base-content/70">
              Stack kamu sudah siap. Tombol di bawah akan memanggil API server Nuxt yang terkoneksi ke Prisma.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <button
              class="btn btn-primary"
              :disabled="pending"
              @click="refresh()"
            >
              {{ pending ? 'Memuat...' : 'Cek Koneksi Prisma' }}
            </button>
            <span class="text-sm text-base-content/70">{{ statusText }}</span>
          </div>

          <pre class="rounded-box bg-base-200 p-4 text-xs">{{ prettyData }}</pre>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const { data, pending, refresh } = await useFetch('/api/health', {
  server: false,
  immediate: false
})

const statusText = computed(() => {
  if (pending.value) return 'Sedang mengecek database...'
  if (!data.value) return 'Belum ada request.'
  return data.value.ok ? 'Koneksi Prisma tersedia.' : 'Koneksi database belum siap.'
})

const prettyData = computed(() => {
  if (!data.value) return 'Klik tombol untuk menguji API dan koneksi Prisma.'
  return JSON.stringify(data.value, null, 2)
})
</script>
