<template>
  <div class="max-w-6xl mx-auto py-10 px-4">
    <h1>Blog</h1>
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <div
        class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl"
        v-for="publicacion in publicaciones"
      >
        <img
          :src="publicacion.cover_image"
          v-if="publicacion.cover_image"
          alt=""
          class="h-48 w-full object-cover"
        />
        <div class="p-5">
          <h2 class="text-xl font-semibold">{{ publicacion.title }}</h2>
          <p class="text-gray-600 mb-4 text-sm">
            {{ publicacion.description }}
          </p>
          <RouterLink class="inline-block bg-emerald-500 text-white px-4 py-2 rounded hover:bg-emerald-600">Ver mas</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const publicaciones = ref([]);
function obtenerPublicaciones() {
  fetch("https://dev.to/api/articles")
    .then((response) => response.json())
    .then((json) => {
      publicaciones.value = json;
    });
}
obtenerPublicaciones();
</script>
