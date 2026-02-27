<template>
  <div>
    <nav class="bg-slate-800 text-white shadow-md">
      <div class="max-w-6xl mx-auto px-4">
        <div class="flex justify-between items-center h-16">
          <div class="text-lg font-semibold">LOGO</div>
          <div class="hidden md:flex space-x-6">
            <RouterLink to="/" class="hover:text-emerald-400 transition"
              >Inicio</RouterLink
            >
            <RouterLink to="/blog" class="hover:text-emerald-400 transition"
              >Blog</RouterLink
            >
            <RouterLink to="/login" class="hover:text-emerald-400 transition"
              >Ingresar</RouterLink
            >
          </div>
          <div class="md:hidden">
            <button>Menu</button>
          </div>
        </div>
      </div>
    </nav>

    <RouterView />
  </div>
</template>
