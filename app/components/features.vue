<script setup>
import { ref } from 'vue';

const carouselRef = ref(null);
// Tambahkan variabel 'lock' untuk mencegah error saat user spam klik berulang-ulang
let isAnimating = false;

const slideCarousel = (direction) => {
  if (!carouselRef.value || isAnimating) return;

  isAnimating = true; // Kunci animasi
  const container = carouselRef.value;

  // Matikan CSS Snap sementara
  container.style.scrollSnapType = 'none';

  const scrollAmount = 374; // Lebar card (350px) + Gap (24px)

  // TRIK INFINITE (KIRI):
  // Jika geser kiri, kita pindahkan DOM terakhir ke paling depan SEBELUM animasi dimulai,
  // lalu majukan posisi scroll secara diam-diam agar visualnya tidak melompat.
  if (direction === 'left') {
    const lastCard = container.lastElementChild;
    container.prepend(lastCard);
    container.scrollLeft += scrollAmount;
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
    const easeT = easeOutCubic(t);

    container.scrollLeft =
      startPosition + (targetPosition - startPosition) * easeT;

    if (progressTime < duration) {
      window.requestAnimationFrame(animationStep);
    } else {
      // ANIMASI SELESAI

      // TRIK INFINITE (KANAN):
      // Jika geser kanan, pindahkan DOM pertama ke paling belakang SETELAH animasi selesai,
      // lalu mundurkan scroll secara diam-diam.
      if (direction === 'right') {
        const firstCard = container.firstElementChild;
        container.appendChild(firstCard);
        container.scrollLeft -= scrollAmount;
      }

      // Nyalakan kembali CSS Snap & buka kunci animasi
      setTimeout(() => {
        container.style.scrollSnapType = 'x mandatory';
        isAnimating = false;
      }, 50);
    }
  };

  window.requestAnimationFrame(animationStep);
};
</script>

<template>
  <section class="py-16 bg-gradient-to-br to-brand-primary">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
</template>

<!-- <template>
  <section class="py-16 min-h-fit">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h1
          class="text-4xl md:text-6xl text-white font-extrabold pb-4 tracking-wider"
        >
          <span class="text-[#9340ff]">KINEKTRIK</span>
          adalah startup yang ingin mengubah cara orang-orang terhubung.
        </h1>
        <p
          class="text-xl md:text-2xl font-bold text-brand-light my-4 max-w-3xl mx-auto"
        >
          Aplikasi kami dibuat untuk temukan, ciptakan, dan mengembangkan
          koneksi antara Anda, kenalan Anda, dan orang-orang yang ingin Anda
          kenal. Berpengalaman menangani banyak bisnis startup, tim Kinektrik
          berupaya hadirkan aplikasi sosial yang Anda perlukan.
        </p>
      </div>
    </div>
  </section>
  <section class="py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="text-3xl font-extrabold text-brand-secondary sm:text-4xl">
          Our Features
        </h2>
        <p class="mt-4 text-lg text-slate-600 font-bold">
          Discover the powerful features that make our solution stand out.
        </p>
      </div>

      <div
        class="mt-12 flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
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
    </div>
  </section>
</template> -->
