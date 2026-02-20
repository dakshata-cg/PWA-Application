<script setup lang="ts">


</script>

<template>
  <ul class="nav-list">
    <li><router-link to="/">Index</router-link></li>
    <li><router-link to="/about">About</router-link></li>
  </ul>
  <router-view />
</template>

<style scoped>
.nav-list {
  display: flex;
  gap: 20px;
  list-style: none;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 8px;
}

/* Base Link Styling */
.nav-list a {
  text-decoration: none;
  color: #64748b;
  font-weight: 500;
  padding: 8px 12px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

/* Hover State */
.nav-list a:hover {
  background-color: #e2e8f0;
  color: #0f172a;
}

/* The "Active" link (Vue Router adds this automatically) */
.router-link-active {
  background-color: #0c4a6e !important;
  /* sky-900 */
  color: white !important;
}
</style>
