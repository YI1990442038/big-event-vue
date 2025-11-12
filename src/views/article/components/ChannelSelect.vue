<template>
  <a-select :value="localValue" :style="{ width }" @change="onChange">
    <a-select-option v-for="c in channelList" :key="c.id" :value="c.id">{{ c.cate_name }}</a-select-option>
  </a-select>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { artGetChannelsService } from '@/api/article'

const props = defineProps<{ modelValue?: string | number; width?: string }>()
const emit = defineEmits(['update:modelValue'])

const localValue = ref<string | number | undefined>(props.modelValue)
watch(
  () => props.modelValue,
  (v) => {
    localValue.value = v
  },
)

const channelList = ref<Array<{ id: string | number; cate_name: string }>>([])
const getChannelList = async () => {
  const res = await artGetChannelsService()
  channelList.value = res.data.data
}
onMounted(getChannelList)

const onChange = (val: string | number) => {
  emit('update:modelValue', val)
}

const width = props.width || '200px'
</script>

<style scoped></style>
