<template>
  <a-card title="修改密码" class="page-container">
    <a-form :model="pwdForm" :rules="rules" ref="pwdFormRef">
      <a-form-item label="原密码" name="old_pwd">
        <a-input v-model:value="pwdForm.old_pwd" placeholder="请输入原密码" type="password"></a-input>
      </a-form-item>
      <a-form-item label="新密码" name="new_pwd">
        <a-input v-model:value="pwdForm.new_pwd" placeholder="请输入新密码" type="password"></a-input>
      </a-form-item>
      <a-form-item label="确认密码" name="re_pwd">
        <a-input v-model:value="pwdForm.re_pwd" placeholder="请再次输入新密码" type="password"></a-input>
      </a-form-item>
      <a-form-item>
        <a-button type="primary" @click="onSubmit" class="button" >修改密码</a-button>
        <a-button @click="onReset" class="button" >重置</a-button>
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { message, type FormInstance } from 'ant-design-vue';
import { userUpdatePasswordService } from '@/api/user';
import { useUserStore } from '@/stores';
import { useRouter } from 'vue-router';

// 表单数据
const pwdForm = ref({
  old_pwd: '',
  new_pwd: '',
  re_pwd: ''
});

// 表单实例
const pwdFormRef = ref<FormInstance | null>(null);

// 校验规则
const rules = {
  old_pwd: [
    {
      required: true,
      message: '请输入原密码',
      trigger: 'change'
    },
    {
      min: 6,
      max: 15,
      message: '原密码长度需在 6-15 位之间',
      trigger: 'change'
    }
  ],
  new_pwd: [
    {
      required: true,
      message: '请输入新密码',
      trigger: 'change'
    },
    {
      min: 6,
      max: 15,
      message: '新密码长度需在 6-15 位之间',
      trigger: 'change'
    },
    {
      validator: (value:string) => {
        if (value === pwdForm.value.old_pwd) {
          return Promise.reject(new Error('原密码和新密码不能一样'));
        }
        return Promise.resolve();
      },
      trigger: 'change'
    }
  ],
  re_pwd: [
    {
      required: true,
      message: '请输入确认密码',
      trigger: 'change'
    },
    {
      min: 6,
      max: 15,
      message: '确认密码长度需在 6-15 位之间',
      trigger: 'change'
    },
    {
      validator: (value:string) => {
        if (value === pwdForm.value.new_pwd) {
          return Promise.reject(new Error('新密码和确认密码必须一样'));
        }
        return Promise.resolve();
      },
      trigger: 'change'
    }
  ]
};

const userStore = useUserStore();
const router = useRouter();

// 提交表单
const onSubmit = async () => {
  try {
    await pwdFormRef.value?.validate();
    await userUpdatePasswordService(pwdForm.value.old_pwd, pwdForm.value.new_pwd, pwdForm.value.re_pwd);
    message.success('修改密码成功');
    // 1.清空本地存储的token
    userStore.setToken('');
    userStore.setUser({});
    // 2.跳转到登录页
    router.push('/login');

  } catch (error) {
    message.error('表单验证失败，请检查输入');
    console.error(error);
  }
};

// 重置表单
const onReset = () => {
  pwdForm.value = {
    old_pwd: '',
    new_pwd: '',
    re_pwd: ''
  };
  pwdFormRef.value?.resetFields();
};
</script>

<style lang="scss" scoped>
.page-container {
  margin: 20px;
  min-height: 100%;
  box-sizing: border-box;
}
.button {
  margin-left: 20px;
  margin-top: 20px;
}
</style>
