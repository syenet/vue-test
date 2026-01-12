<script setup></script>

<template>
  <div>
    <h1>Router onBeforeRouteUpdate not trigger for KeepAlive Component Bug Demo</h1>
    <p>
      <router-link :to="{ name: 'a-list' }">/a</router-link> |
      <router-link :to="{ name: 'b-list' }">/b</router-link>
    </p>

    <router-view v-slot="{ Component }">
      <keep-alive include="CommonList">
        <component :is="Component" />
      </keep-alive>
    </router-view>
  </div>
</template>

<style scoped></style>
