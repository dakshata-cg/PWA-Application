<template>
    <h2>About Page</h2>
    <p @click="nextFun" style="cursor: pointer; color: blue;">Next</p>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const nextFun = () => {
    router.push('/contact')
}
</script>