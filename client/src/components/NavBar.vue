<script setup>
import { computed } from 'vue'
// router based on login?

const links = computed(() => linksForRole(user.value?.role))
</script>

<template>
  <nav>
    <span class="brand">Plant Repair Services Portal</span>
    <ul>
        <li><a href=""></a>USER_NAME</li>
        <span class="spacer"></span>
        <li><a href=""></a>Logout</li>
    </ul>
  </nav>
</template>