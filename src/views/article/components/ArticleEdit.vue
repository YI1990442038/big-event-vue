<template>
  <a-drawer v-model:open="open" :title="formModel.id ? '编辑文章' : '添加文章'" placement="right" width="680">
    <a-form :model="formModel" ref="formRef" :label-col="{ span: 4 }" :wrapper-col="{ span: 20 }">
      <a-form-item label="文章标题" name="title" :rules="[{ required: true, message: '请输入标题' }]">
        <a-input v-model:value="formModel.title" placeholder="请输入标题"></a-input>
      </a-form-item>
      <a-form-item label="文章分类" name="cate_id" :rules="[{ required: true, message: '请选择分类' }]">
        <ChannelSelect v-model="formModel.cate_id" width="100%" />
      </a-form-item>
      <a-form-item label="文章封面" name="cover_img" :rules="coverRules">
        <a-upload :show-upload-list="false" :before-upload="beforeUpload">
          <img v-if="imgUrl" :src="imgUrl" style="width: 180px; height: 120px; object-fit: cover" />
          <a-button v-else type="dashed">选择图片</a-button>
        </a-upload>
      </a-form-item>
      <a-form-item label="文章内容" name="content" :rules="[{ required: true, message: '请输入内容' }]">
        <a-textarea v-model:value="formModel.content" :rows="6" placeholder="请输入内容"></a-textarea>
      </a-form-item>
      <a-form-item :wrapper-col="{ span: 20, offset: 4 }">
        <a-button type="primary" class="button" @click="onPublish('已发布')">发布</a-button>
        <a-button class="button" @click="onPublish('草稿')">草稿</a-button>
      </a-form-item>
    </a-form>
  </a-drawer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { message } from 'ant-design-vue'
import ChannelSelect from './ChannelSelect.vue'
import { artPublishService, artEditService, artGetDetailService } from '@/api/article'
import { baseURL } from '@/utils/request'
import axios from 'axios'

type ArticleForm = {
  id?: number | string
  title: string
  cate_id: number | string | ''
  cover_img: File | ''
  content: string
  state: string
}

const defaultForm: ArticleForm = {
  title: '',
  cate_id: '',
  cover_img: '',
  content: '',
  state: '',
}

const formModel = ref<ArticleForm>({ ...defaultForm })
const formRef = ref()
const open = ref(false)
const imgUrl = ref('')
const coverRules = computed(() => (formModel.value.id ? [] : [{ required: true, message: '请上传封面' }]))

const beforeUpload = (file: File) => {
  imgUrl.value = URL.createObjectURL(file)
  formModel.value.cover_img = file
  return false
}

const onPublish = async (state: string) => {
  formModel.value.state = state
  await formRef.value?.validate()
  const fd = new FormData()
  Object.entries(formModel.value).forEach(([k, v]) => {
    if (k === 'cover_img') {
      if (v && v instanceof File) fd.append(k, v)
    } else if (v !== '' && v !== undefined && v !== null) {
      fd.append(k, v as any)
    }
  })
  if (formModel.value.id) {
    await artEditService(fd)
    message.success('编辑成功')
    open.value = false
    emit('success', 'edit')
  } else {
    await artPublishService(fd)
    message.success('添加成功')
    open.value = false
    emit('success', 'add')
  }
}

const emit = defineEmits<{ (e: 'success', type: 'add' | 'edit'): void }>()

const exposeOpen = async (row: any) => {
  open.value = true
  if (row?.id) {
    const res = await artGetDetailService(row.id)
    const data = res.data.data
    formModel.value = {
      id: data.id,
      title: data.title,
      cate_id: data.cate_id,
      cover_img: '',
      content: data.content || '',
      state: data.state || '',
    }
    imgUrl.value = data.cover_img ? baseURL + data.cover_img : ''
    if (imgUrl.value) {
      try {
        const response = await axios.get(imgUrl.value, { responseType: 'arraybuffer' })
        const blob = new Blob([response.data], { type: response.headers['content-type'] || 'image/jpeg' })
        const file = new File([blob], (data.cover_img || 'cover.jpg').split('/').pop() || 'cover.jpg', { type: blob.type })
        formModel.value.cover_img = file
      } catch (e) {}
    }
  } else {
    formModel.value = { ...defaultForm }
    imgUrl.value = ''
  }
}

defineExpose({ open: exposeOpen })
</script>

<style scoped>
.button { margin-right: 8px }
</style>
