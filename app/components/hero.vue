<script setup>
// Mendefinisikan 'parameter' yang akan diterima dari luar
const props = defineProps({
  sectionId: String,
  title: String,
  highlightText: String,
  description: String,
  buttonText: String,
  imageUrl: String,
  isImageLeft: {
    type: String,
    default: 'false',
  },
});
const splitTitle = computed(() => {
  if (props.title) {
    return props.title.split(' ');
  }
  return [];
});
</script>
<template>
  <section
    :id="sectionId"
    class="relative min-h-screen pt-28 pb-16 overflow-hidden"
  >
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center"
    >
      <!-- Teks Kiri -->
      <ScrollReveal
        :direction="isImageLeft === 'true' ? 'right' : 'left'"
        :class="isImageLeft === 'true' ? 'lg:order-2' : 'lg:order-1'"
        class="order-1 space-y-6 text-center lg:text-left"
      >
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-widest text-brand-light"
        >
          {{ splitTitle[0] }}
          <span class="text-brand-light tracking-wider space-y-3">{{
            splitTitle[1]
          }}</span>
        </h1>
        <p class="text-lg text-brand-light max-w-2xl mx-auto lg:mx-0">
          {{ description }}
        </p>
        <div
          class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
        >
          <a
            href="#contact"
            class="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-3xl text-white bg-gradient-to-r from-[#9640fc] to-[#ff3c5f] hover:from-[#8a3ae0] hover:to-[#e5395f] transition duration-150 shadow-md"
          >
            {{ buttonText }}
          </a>
          <!-- <a
            href="#services"
            class="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-3xl text-white bg-brand-secondary hover:bg-brand-primary transition duration-150"
          >
            Pelajari Lebih Lanjut
          </a> -->
        </div>
      </ScrollReveal>

      <!-- Gambar Kanan (Aset dari Canva) -->
      <div
        :class="isImageLeft === 'true' ? 'lg:order-1' : 'lg:order-2'"
        class="order-2 relative mx-auto lg:mx-0 max-w-md lg:max-w-none flex justify-center"
      >
        <div class="relative w-5/6">
          <div
            class="absolute inset-0 bg-gradient-to-r from-[#471ac2] to-purple-500 rounded-full blur-3xl opacity-100"
          ></div>

          <img
            class="relative w-full h-auto object-cover rounded-2xl shadow-xl"
            :src="imageUrl"
            alt="Hero Illustration"
          />
        </div>
      </div>
    </div>
  </section>
</template>
