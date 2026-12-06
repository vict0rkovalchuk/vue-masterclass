<template>
  <div>
    Add form
  </div>

  <form @submit.prevent="addRecipe">
    <button>Add</button>
  </form>
</template>

<script setup lang="ts">
  import { useRoute, useRouter } from 'vue-router';

  const router = useRouter();
  const route = useRoute();

  const addRecipe = () => {
    router.push({ name: 'recipe', params: { id: 1 } })
  }
</script>