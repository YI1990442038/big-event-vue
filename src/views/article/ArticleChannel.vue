<template>
  <a-card title="文章分类" class="page-container">
    <template #extra>
      <a-button type="primary" @click="onAddChannel">添加分类</a-button>
    </template>

    <!-- 添加文章对话框 -->
    <a-modal v-model:open="openAddModal" title="添加分类" @ok="onSubmit">
      <template #okText>确定</template>
      <template #cancelText>取消</template>
      <a-form :model="addFormModel" :rules="ruels" ref="addForm">
        <a-form-item label="分类名称" name="cate_name" prop="cate_name">
          <a-input v-model:value="addFormModel.cate_name" placeholder="请输入分类名称"></a-input>
        </a-form-item>
        <a-form-item label="分类别名" name="cate_alias" prop="cate_alias">
          <a-input v-model:value="addFormModel.cate_alias" placeholder="请输入分类别名"></a-input>
        </a-form-item>
      </a-form>
    </a-modal>

    <!-- 编辑文章对话框 -->
    <a-modal v-model:open="openEditModal" title="编辑分类" @ok="onSubmit">
      <template #okText>确定</template>
      <template #cancelText>取消</template>
      <a-form :model="editFormModel" :rules="ruels" ref="editForm">
        <a-form-item label="分类名称" name="cate_name" prop="cate_name">
          <a-input v-model:value="editFormModel.cate_name" placeholder="请输入分类名称"></a-input>
        </a-form-item>
        <a-form-item label="分类别名" name="cate_alias" prop="cate_alias">
          <a-input v-model:value="editFormModel.cate_alias" placeholder="请输入分类别名"></a-input>
        </a-form-item>
      </a-form>
    </a-modal>

    <a-spin :spinning="isLoading">
      <a-table :data-source="channelList" style="width: 100%">

        <!-- 序号 -->
        <a-table-column key="index" title="序号" width="30px">
          <template #default="{ index }">
            {{ index + 1 }}
          </template>
        </a-table-column>

        <!-- 分类名称 -->
        <a-table-column key="cate_name" title="分类名称" data-index="cate_name" width="200px"></a-table-column>
        <!-- 分类别名 -->
        <a-table-column key="cate_alias" title="分类别名" data-index="cate_alias" width="200px"></a-table-column>
        <!-- 操作 -->
        <a-table-column key="action" title="操作" width="30px">
          <template #default="{ record }">
            <!-- record为channelList的每一项，index为下标 -->
            <a-button @click="onEditChannel(record)" type="primary" class="button">
              <EditOutlined />
              编辑
            </a-button>
            <a-button @click="onDelChannel(record)" type="primary" class="button" danger>
              <DeleteOutlined />
              删除
            </a-button>
          </template>
        </a-table-column>

        <!-- 空数据 -->
        <template #empty>
          <a-empty />
        </template>

      </a-table>
    </a-spin>
  </a-card>
</template>

<script setup lang="ts">
import { EditOutlined, DeleteOutlined } from '@ant-design/icons-vue';
import { artEditChannelService, artGetChannelsService, artAddChannelService, artDelChannelService } from '@/api/article';
import { ref } from 'vue';
import { message, Modal, type FormInstance } from 'ant-design-vue';

const isLoading = ref(true); // 添加 loading 状态

// 获取分类列表
const channelList = ref([]);
const getChannelList = async () => {
  try {
    const res = await artGetChannelsService();
    channelList.value = res.data.data;
  } catch (error) {
    console.error('获取分类列表失败', error);
  } finally {
    isLoading.value = false;
  }
};
// 直接渲染页面
getChannelList();

// 分类数据类型
interface Channel {
  id: string;
  cate_name: string;
  cate_alias: string;
}

const addForm = ref<FormInstance | null>(null);
const editForm = ref<FormInstance | null>(null);

// 添加分类表单数据
const addFormModel = ref({
  cate_name: '',
  cate_alias: '',
  id: '',
});

// 编辑分类表单数据
const editFormModel = ref({
  cate_name: '',
  cate_alias: '',
  id: '',
});

// 校验规则
const ruels = ref({
  cate_name: [
    {
      required: true,
      message: '请输入分类名称',
      trigger: 'change',
    },
  ],
  cate_alias: [
    {
      required: true,
      message: '请输入分类别名',
      trigger: 'change',
    },
  ]
})

// 编辑分类
const onEditChannel = (record: Channel) => {
  openEditModal.value = true;
  editFormModel.value = { ...record }; // 将当前分类的数据回显到编辑表单中
};

// 删除分类
const onDelChannel = async (record: Channel) => {
  Modal.confirm({
    content: `确定要删除分类 "${record.cate_name}" 吗？`,
    onOk: async () => {
      await artDelChannelService(record.id);
      message.success('删除分类成功');
      getChannelList(); // 渲染更新页面
    },
    onCancel: () => {
      console.log('取消删除');
    },
  });
};

// 添加分类
const onAddChannel = () => {
  openAddModal.value = true;
}

const openAddModal = ref<boolean>(false);// 对话框是否打开
const openEditModal = ref<boolean>(false);// 对话框是否打开

// 提交表单并更新数据
const onSubmit = async () => {
  await addForm.value?.validate();
  await editForm.value?.validate();
  const isEdit = editFormModel.value.id;// 如果id存在，则为编辑，否则为添加
  if (isEdit) {
    await artEditChannelService(editFormModel.value);
    openEditModal.value = false;
    message.success('编辑分类成功');
    getChannelList();// 渲染更新页面
  } else {
    await artAddChannelService(addFormModel.value);
    openAddModal.value = false;
    message.success('添加分类成功');
    getChannelList();// 渲染更新页面
  }
}


</script>

<style lang="scss" scoped>
.page-container {
  margin: 20px;
  min-height: 100%;
  box-sizing: border-box;
}

.button {
  margin-right: 5px;
}
</style>
