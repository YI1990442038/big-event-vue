<template>
  <a-card title="文章管理" class="page-container">
    <template #extra>
      <a-button type="primary" @click="onAdd">添加文章</a-button>
    </template>
    <a-form layout="inline">
      <a-form-item label="文章分类">
        <ChannelSelect v-model="params.cate_id" />
      </a-form-item>
      <a-form-item label="发布状态">
        <a-select v-model:value="params.state" style="width: 200px">
          <a-select-option label="已发布" value="已发布"></a-select-option>
          <a-select-option label="草稿" value="草稿"></a-select-option>
        </a-select>
      </a-form-item>
      <a-form-item>
        <a-button type="primary" @click="onSearch">查询</a-button>
        <a-button @click="onReset">重置</a-button>
      </a-form-item>
    </a-form>
    <a-spin :spinning="isLoading">
      <a-table :data-source="articleList" row-key="id">
        <a-table-column title="文章标题">
          <template #default="{ record }">
            <a @click="onPreview(record)" style="color: #1890ff; text-decoration: none; cursor: pointer;">{{ record.title }}</a>
          </template>
        </a-table-column>
        <a-table-column title="分类" data-index="cate_name"></a-table-column>
        <a-table-column title="发表时间" data-index="pub_date"></a-table-column>
        <a-table-column title="状态" data-index="state"></a-table-column>
        <a-table-column title="操作">
          <template #default="{ record }">
            <a-button type="primary" class="button" @click="onEdit(record)">编辑</a-button>
            <a-button type="primary" class="button" danger @click="onDelete(record)">删除</a-button>
          </template>
        </a-table-column>
      </a-table>
      <div class="pagination">
        <a-pagination :current="params.pagenum" :pageSize="params.pagesize" :total="total" :show-size-changer="true" @change="onPageChange" @showSizeChange="onSizeChange" />
      </div>
    </a-spin>
    <ArticleEdit ref="editRef" @success="onSuccess" />
    <ArticlePreview ref="previewRef" />
  </a-card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Modal, message } from 'ant-design-vue'
import ChannelSelect from './components/ChannelSelect.vue'
import ArticleEdit from './components/ArticleEdit.vue'
import ArticlePreview from './components/ArticlePreview.vue'
import { artGetListService, artDelService } from '@/api/article'

const params = ref({ pagenum: 1, pagesize: 5, cate_id: '', state: '' })
const isLoading = ref(false)
const articleList = ref<any[]>([])
const total = ref(0)

const getList = async () => {
  isLoading.value = true
  try {
    const res = await artGetListService(params.value as any)
    articleList.value = res.data.data
    total.value = res.data.total
  } finally {
    isLoading.value = false
  }
}

onMounted(getList)

const onSearch = () => {
  params.value.pagenum = 1
  getList()
}

const onReset = () => {
  params.value.pagenum = 1
  params.value.cate_id = ''
  params.value.state = ''
  getList()
}

const editRef = ref()
const onAdd = () => {
  editRef.value.open({})
}
const onEdit = (row: any) => {
  editRef.value.open(row)
}
const previewRef = ref()
const onPreview = (row: any) => {
  previewRef.value.open(row)
}
const onDelete = (row: any) => {
  Modal.confirm({
    title: '温馨提示',
    content: '确认删除该文章吗？',
    okText: '确定',
    cancelText: '取消',
    onOk: async () => {
      await artDelService(row.id)
      message.success('删除成功')
      getList()
    },
  })
}

const onPageChange = (page: number, pageSize: number) => {
  params.value.pagenum = page
  params.value.pagesize = pageSize
  getList()
}
const onSizeChange = (_page: number, pageSize: number) => {
  params.value.pagesize = pageSize
  params.value.pagenum = 1
  getList()
}

const onSuccess = (type: 'add' | 'edit') => {
  if (type === 'add') {
    const last = Math.ceil((total.value + 1) / params.value.pagesize)
    params.value.pagenum = last
  }
  getList()
}
</script>

<style lang="scss" scoped>
.page-container {
  margin: 20px;
  min-height: 100%;
  box-sizing: border-box;
}
.button { margin-right: 5px }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end }
</style>
