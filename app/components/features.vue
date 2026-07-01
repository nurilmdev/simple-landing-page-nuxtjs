<script setup>
import { ref, onMounted } from 'vue';

const carouselRef = ref(null);
let isAnimating = false;

// [FUNGSI BARU] Deteksi Card di Tengah
const updateCenterCard = () => {
  if (!carouselRef.value) return;
  const container = carouselRef.value;

  // Cari titik tengah dari container carousel di layar
  const containerRect = container.getBoundingClientRect();
  const containerCenter = containerRect.left + containerRect.width / 2;

  const cards = Array.from(container.children);
  let closestCard = null;
  let minDistance = Infinity;

  // Kalkulasi jarak setiap card terhadap titik tengah container
  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    const cardCenter = rect.left + rect.width / 2;
    const distance = Math.abs(containerCenter - cardCenter);

    // Simpan card yang jaraknya paling dekat dengan tengah
    if (distance < minDistance) {
      minDistance = distance;
      closestCard = card;
    }
  });

  // Terapkan class Tailwind untuk visual Dominan vs Redup
  cards.forEach((card) => {
    if (card === closestCard) {
      // CARD DOMINAN (Tengah)
      card.classList.add('scale-100', 'opacity-100', 'shadow-2xl', 'z-10');
      card.classList.remove('scale-90', 'opacity-50', 'z-0');
    } else {
      // CARD SAMPING (Redup & Mengecil)
      card.classList.add('scale-90', 'opacity-50', 'z-0');
      card.classList.remove('scale-100', 'opacity-100', 'shadow-2xl', 'z-10');
    }
  });
};

// Panggil sekali saat web pertama kali dimuat
onMounted(() => {
  setTimeout(() => updateCenterCard(), 100);
});

// [FUNGSI LAMA] Infinite Scroll milikmu (Saya tambahkan pemanggilan updateCenterCard)
const slideCarousel = (direction) => {
  if (!carouselRef.value || isAnimating) return;
  isAnimating = true;
  const container = carouselRef.value;
  container.style.scrollSnapType = 'none';
  const scrollAmount = 374;

  if (direction === 'left') {
    container.prepend(container.lastElementChild);
    container.scrollLeft += scrollAmount;
    updateCenterCard(); // Update visual instan saat DOM dicabut
  }

  const startPosition = container.scrollLeft;
  const targetPosition =
    direction === 'left'
      ? startPosition - scrollAmount
      : startPosition + scrollAmount;
  const duration = 1200;
  let startTime = null;
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 4);

  const animationStep = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progressTime = timestamp - startTime;
    let t = Math.min(progressTime / duration, 1);

    container.scrollLeft =
      startPosition + (targetPosition - startPosition) * easeOutCubic(t);

    if (progressTime < duration) {
      window.requestAnimationFrame(animationStep);
    } else {
      if (direction === 'right') {
        container.appendChild(container.firstElementChild);
        container.scrollLeft -= scrollAmount;
      }
      setTimeout(() => {
        container.style.scrollSnapType = 'x mandatory';
        updateCenterCard(); // Update visual setelah animasi selesai
        isAnimating = false;
      }, 50);
    }
  };

  window.requestAnimationFrame(animationStep);
};
</script>

<template>
  <section class="py-16 bg-gradient-to-br to-brand-primary">
    <div class="max-w-[1168px] mx-auto px-4 sm:px-6 lg:px-8 relative">
      <!-- Bagian Header -->
      <ScrollReveal class="text-center">
        <h2 class="text-3xl font-extrabold text-brand-secondary sm:text-4xl">
          Our Features
        </h2>
        <p class="mt-4 text-lg text-slate-600 font-bold">
          Discover the powerful features that make our solution stand out.
        </p>
      </ScrollReveal>

      <!-- Carousel Wrapper -->
      <div class="relative mt-12 group/slider">
        <!-- Tombol Kiri -->
        <button
          @click="slideCarousel('left')"
          class="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur items-center justify-center w-12 h-12 rounded-full shadow-lg border border-slate-200 text-slate-600 hover:text-brand-primary hover:scale-110 opacity-0 group-hover/slider:opacity-100 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            class="w-6 h-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>

        <!-- Container Card (Tambahkan @scroll="updateCenterCard") -->
        <div
          ref="carouselRef"
          @scroll="updateCenterCard"
          class="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 pt-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <!-- FEATURE 1 -->
          <!-- Perhatikan base class-nya menggunakan scale-90 opacity-50 z-0 -->
          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-500 cursor-pointer scale-90 opacity-50 z-0"
          >
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
              alt="Feature 1"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div class="bg-white/70 backdrop-blur-md p-6 h-full relative">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Real-Time Analytics
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Pantau pergerakan data dan performa sistem Anda secara langsung
                dengan dasbor interaktif.
              </p>
            </div>
          </div>

          <!-- FEATURE 2 -->
          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-500 cursor-pointer scale-90 opacity-50 z-0"
          >
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
              alt="Feature 2"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div class="bg-white/70 backdrop-blur-md p-6 h-full relative">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Cloud Integration
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Terhubung dengan berbagai layanan cloud terkemuka untuk
                skalabilitas tanpa batas.
              </p>
            </div>
          </div>

          <!-- FEATURE 3 -->
          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-500 cursor-pointer scale-90 opacity-50 z-0"
          >
            <img
              src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80"
              alt="Feature 3"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div class="bg-white/70 backdrop-blur-md p-6 h-full relative">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Secure by Design
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Keamanan tingkat enterprise yang diimplementasikan sejak dari
                tahap arsitektur awal.
              </p>
            </div>
          </div>

          <!-- FEATURE 4 (Copy of 1) -->
          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-500 cursor-pointer scale-90 opacity-50 z-0"
          >
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
              alt="Feature 1"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div class="bg-white/70 backdrop-blur-md p-6 h-full relative">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Real-Time Analytics
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Pantau pergerakan data dan performa sistem Anda secara langsung
                dengan dasbor interaktif.
              </p>
            </div>
          </div>

          <!-- FEATURE 5 (Copy of 3) -->
          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-500 cursor-pointer scale-90 opacity-50 z-0"
          >
            <img
              src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80"
              alt="Feature 3"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div class="bg-white/70 backdrop-blur-md p-6 h-full relative">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Secure by Design
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Keamanan tingkat enterprise yang diimplementasikan sejak dari
                tahap arsitektur awal.
              </p>
            </div>
          </div>
        </div>

        <!-- Tombol Kanan -->
        <button
          @click="slideCarousel('right')"
          class="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur items-center justify-center w-12 h-12 rounded-full shadow-lg border border-slate-200 text-slate-600 hover:text-brand-primary hover:scale-110 opacity-0 group-hover/slider:opacity-100 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            class="w-6 h-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>
<!-- <template>
  <section class="py-16 bg-gradient-to-br to-brand-primary">
    <div class="max-w-[1168px] mx-auto px-4 sm:px-6 lg:px-8 relative">
      <ScrollReveal class="text-center">
        <h2 class="text-3xl font-extrabold text-brand-secondary sm:text-4xl">
          Our Features
        </h2>
        <p class="mt-4 text-lg text-slate-600 font-bold">
          Discover the powerful features that make our solution stand out.
        </p>
      </ScrollReveal>

      <div class="relative mt-12 group/slider">
        <button
          @click="slideCarousel('left')"
          class="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur items-center justify-center w-12 h-12 rounded-full shadow-lg border border-slate-200 text-slate-600 hover:text-brand-primary hover:scale-110 opacity-0 group-hover/slider:opacity-100 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            class="w-6 h-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>

        <div
          ref="carouselRef"
          class="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
              alt="Feature 1"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />

            <div class="bg-white/70 backdrop-blur-md p-6 h-full">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Real-Time Analytics
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Pantau pergerakan data dan performa sistem Anda secara langsung
                dengan dasbor interaktif.
              </p>
            </div>
          </div>

          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
              alt="Feature 2"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div class="bg-white/70 backdrop-blur-md p-6 h-full">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Cloud Integration
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Terhubung dengan berbagai layanan cloud terkemuka untuk
                skalabilitas tanpa batas.
              </p>
            </div>
          </div>

          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80"
              alt="Feature 3"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div class="bg-white/70 backdrop-blur-md p-6 h-full">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Secure by Design
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Keamanan tingkat enterprise yang diimplementasikan sejak dari
                tahap arsitektur awal.
              </p>
            </div>
          </div>

          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
              alt="Feature 1"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />

            <div class="bg-white/70 backdrop-blur-md p-6 h-full">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Real-Time Analytics
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Pantau pergerakan data dan performa sistem Anda secara langsung
                dengan dasbor interaktif.
              </p>
            </div>
          </div>

          <div
            class="group snap-center shrink-0 w-[85vw] sm:w-[350px] rounded-2xl overflow-hidden shadow-lg border border-white/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80"
              alt="Feature 3"
              class="w-full h-52 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div class="bg-white/70 backdrop-blur-md p-6 h-full">
              <h3
                class="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors duration-300"
              >
                Secure by Design
              </h3>
              <p class="mt-2 text-slate-700 font-medium leading-relaxed">
                Keamanan tingkat enterprise yang diimplementasikan sejak dari
                tahap arsitektur awal.
              </p>
            </div>
          </div>
        </div>

        <button
          @click="slideCarousel('right')"
          class="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur items-center justify-center w-12 h-12 rounded-full shadow-lg border border-slate-200 text-slate-600 hover:text-brand-primary hover:scale-110 opacity-0 group-hover/slider:opacity-100 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            class="w-6 h-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template> -->
