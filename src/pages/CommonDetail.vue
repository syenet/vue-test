<script setup>
import { watch } from 'vue'

const props = defineProps({
  model: { type: String, required: true },
  pk: { type: String, required: true },
})

watch(
  () => [props.model],
  () => loadData(),
  { immediate: true }
)

async function loadData() {
  console.log('CommonDetail loadData')
}
</script>

<template>
  <div>
    <h2>Detail {{ model }} {{ pk }}</h2>
  </div>
</template>
