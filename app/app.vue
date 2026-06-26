<template>
  <div class="min-h-screen bg-brand-dark text-slate-900 font-sans antialiased">
    <!-- Navbar -->
    <Navbar />

    <!-- Main Content -->
    <main>
      <Hero
        sectionId="hero1"
        title="Terhubung Setiap Saat"
        description="Kami membantu Anda tetap terhubung dengan tim dan klien Anda kapan saja, di mana saja."
        buttonText="Mulai Konsultasi"
        imageUrl="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80"
      />
      <Features />
      <Hero
        sectionId="hero2"
        title="Inovasi yang Menginspirasi"
        description="Kami berkomitmen untuk memberikan solusi inovatif yang mengubah cara Anda bekerja."
        buttonText="Lihat Lebih Banyak"
        imageUrl="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
        isImageLeft="true"
      />
      <Hero
        sectionId="hero3"
        title="Solusi Terdepan"
        description="Dengan teknologi terkini, kami menyediakan solusi yang tepat untuk kebutuhan bisnis Anda."
        buttonText="Hubungi Kami"
        imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
      />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<style>
/* assets/css/fonts.css */

html {
  /* Memaksa browser melakukan scroll mulus di seluruh halaman */
  scroll-behavior: smooth !important;

  /* Memberikan offset 96px (setara scroll-pt-24) agar tidak tertutup Navbar */
  scroll-padding-top: 6rem !important;
}

/* ... (kode @font-face Codec Pro kamu tetap biarkan di bawahnya) ... */
</style>
