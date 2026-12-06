<template>
  <div>
    Recipe: {{ $route.params.id }}
  </div>

  <nav>
    <ul>
      <li>
        <RouterLink :to="{ name: 'recipe', params: { id: 1 } }">Recipe 1</RouterLink>
      </li>
      <li>
        <RouterLink :to="{ name: 'recipe', params: { id: 3 } }">Recipe 3</RouterLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
  import { watch } from 'vue';
  import { RouterLink } from 'vue-router';
  import { useRoute } from 'vue-router';

  const route = useRoute();

  watch(() => route.params.id, () => console.log(route.params.id), { immediate: true });
</script>