<template>
  <a-card title="基本资料" class="page-container">
    <a-form :model="formModel" :rules="rules" ref="formRef">
      <!-- 用户名 -->
      <a-form-item label="用户名" name="username">
        <a-input v-model:value="formModel.username" disabled></a-input>
      </a-form-item>

      <!-- 用户昵称 -->
      <a-form-item label="用户昵称" name="nickname">
        <a-input v-model:value="formModel.nickname" placeholder="请输入用户昵称"></a-input>
      </a-form-item>

      <!-- 用户邮箱 -->
      <a-form-item label="用户邮箱" name="email">
        <a-input v-model:value="formModel.email" placeholder="请输入用户邮箱"></a-input>
      </a-form-item>

      <!-- 提交按钮 -->
      <a-form-item>
        <a-button type="primary" @click="onSubmit">提交修改</a-button>
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { type FormInstance, message } from 'ant-design-vue';
import { useUserStore } from '@/stores';
import { userUpdateInfoService } from '@/api/user';

// 表单数据模型
interface FormModel {
  username: string;
  nickname: string;
  email: string;
  id: string;
}

// 表单引用
const formRef = ref<FormInstance | null>(null);

// 表单数据
const formModel = ref<FormModel>({
  username: '',
  nickname: '',
  email: '',
  id: '',
});

// 校验规则
const rules = {
  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    { min: 2, max: 10, message: '昵称长度必须在2到10个字符之间', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入用户邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' },
  ],
};

const userStore = useUserStore();

// 在组件加载时获取用户数据并赋值给表单数据模型
onMounted(() => {
  formModel.value = {
    username: userStore.user.username ?? '',
    nickname: userStore.user.nickname ?? '',
    email: userStore.user.email ?? '',
    id: userStore.user.id ?? '',
  };
});

// 提交表单
const onSubmit = async () => {
  try {
    // 校验表单数据
    await formRef.value?.validate();
    // 提交表单数据
    await userUpdateInfoService(formModel.value);
    // 通知userStore更新用户信息
    userStore.getUser();
    message.success('提交成功');
  } catch (error) {
    console.error('表单校验失败', error);
  }
};
</script>

<style lang="scss" scoped>
.page-container {
  margin: 20px;
  min-height: 100%;
  box-sizing: border-box;
}
</style>
