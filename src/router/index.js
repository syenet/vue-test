import { createRouter, createWebHistory } from 'vue-router'

import CommonList from '@/pages/CommonList.vue'
import CommonDetail from '@/pages/CommonDetail.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/a', name: 'a-list', component: CommonList, props: { model: 'a' } },
    { path: '/a/:pk', name: 'a-detail', component: CommonDetail, props: route => ({ pk: route.params.pk, model: 'a' }) },

    { path: '/b', name: 'b-list', component: CommonList, props: { model: 'b' } },
  ],
})

export default router
