<template>
  <div
    ref="revealRef"
    :class="[
      'transition-all duration-1000 ease-out',
      isVisible
        ? 'opacity-100 translate-x-0 translate-y-0 scale-100'
        : initialClass,
    ]"
  >
    <slot />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';

// Parameter arah animasi (default: dari bawah)
const props = defineProps({
  direction: {
    type: String,
    default: 'up',
  },
});

const revealRef = ref(null);
const isVisible = ref(false); // Status apakah elemen sudah masuk layar

// Hitung class posisi awal berdasarkan parameter
const initialClass = computed(() => {
  if (props.direction === 'right') return 'opacity-0 translate-x-20';
  if (props.direction === 'left') return 'opacity-0 -translate-x-20';
  if (props.direction === 'zoom') return 'opacity-0 scale-90';
  return 'opacity-0 translate-y-10'; // Default: dari bawah
});

onMounted(() => {
  // onMounted memastikan script ini HANYA berjalan di browser Klien
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        isVisible.value = true; // Ubah status menjadi terlihat
        observer.disconnect(); // Matikan observer setelah animasi berjalan 1x
      }
    },
    {
      threshold: 0.2,
    },
  );

  if (revealRef.value) {
    observer.observe(revealRef.value);
  }
});
</script>
