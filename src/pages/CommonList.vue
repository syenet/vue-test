<script setup>
import { watch, onActivated } from 'vue'
import { onBeforeRouteUpdate, useRoute } from 'vue-router'

const route = useRoute()

const props = defineProps({
  model: { type: String, required: true },
})

watch(
  () => [props.model, props.pk],
  () => loadData(),
  { immediate: true }
)

onActivated(() => {
  console.log('CommonList onActivated')
})

onBeforeRouteUpdate((to, from, next) => {
  console.log('CommonList onBeforeRouteUpdate', { to, from })
  next()
})

async function loadData() {
  console.log('CommonList loadData')
}
</script>

<template>
  <div>
    <h2>List {{ model }}</h2>
    <p>Current query: {{ route.query }}</p>
    <router-link :to="{ name: $route.name, query: { page: 2 } }">page=2</router-link>
    <br />
    <router-link :to="{ name: 'a-detail', params: { pk: 123 } }">Go to /a/123</router-link>
  </div>
</template>
