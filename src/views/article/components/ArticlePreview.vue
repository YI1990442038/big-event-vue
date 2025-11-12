<template>
  <a-modal v-model:open="open" :title="article?.title || '查看文章'" width="800px" :footer="null">
    <div class="meta">
      <span>{{ article?.cate_name }}</span>
      <span>{{ article?.state }}</span>
      <span>{{ article?.pub_date }}</span>
    </div>
    <div v-if="article?.cover_url" class="cover">
      <img :src="article?.cover_url" />
    </div>
    <div class="content" v-html="article?.content"></div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { artGetDetailService } from '@/api/article'
import { baseURL } from '@/utils/request'

const open = ref(false)
const article = ref<any>(null)

const show = async (id: number | string) => {
  const res = await artGetDetailService(id)
  const data = res.data.data
  article.value = {
    ...data,
    cover_url: data?.cover_img ? baseURL + data.cover_img : '',
  }
  open.value = true
}

const exposeOpen = (arg: any) => {
  const id = typeof arg === 'object' ? arg.id : arg
  show(id)
}

defineExpose({ open: exposeOpen })
</script>

<style scoped>
.meta { margin-bottom: 12px; color: #666; display: flex; gap: 12px }
.cover img { width: 100%; max-height: 360px; object-fit: cover; border-radius: 4px; margin-bottom: 12px }
.content { line-height: 1.8 }
</style>
