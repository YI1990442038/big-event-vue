<template>
  <!-- 结构 -->
  <!-- row表示一行，分成24份 -->
  <!-- col表示一列，span表示占几份 -->
  <!-- offset表示偏移多少份 -->
  <!-- form为整个表单组件 -->
  <!-- form-item为表单组件中的每一项 -->

  <!-- 校验 -->
  <!-- :model="ruleForm" 绑定整个form的数据对象 -->
  <!-- :rules="rules" 绑定整个rules规则对象 -->
  <!-- v-model="ruleForm.xxx" 给表单元素，绑定form的子属性 -->
  <!-- name配置生效的是哪个校验规则 -->
  <a-row class="login-page">
    <a-col :span="12" class="background"></a-col>
    <a-col :span="6" :offset="3" class="form">

      <!-- 登录 -->
      <a-form :model="formModel" :rules="rules" ref="loginForm" size="large" autocomplete="off" class="login-form"
        v-if="isLogin">

        <a-form-item>
          <h1>登录</h1>
        </a-form-item>

        <!-- 用户名 -->
        <a-form-item name="username" prop="username">
          <a-input v-model:value="formModel.username" placeholder="请输入用户名">
            <template #prefix>
              <UserOutlined class="site-form-item-icon" />
            </template>
          </a-input>
        </a-form-item>

        <!-- 密码 -->
        <a-form-item name="password" prop="password">
          <a-input-password v-model:value="formModel.password" placeholder="请输入密码">
            <template #prefix>
              <LockOutlined class="site-form-item-icon" />
            </template>
          </a-input-password>
        </a-form-item>


        <a-form-item>
          <a-button class="login-form-button" type="primary" auto-insert-space @click="handleLogin">
            登录
          </a-button>
        </a-form-item>

        <a-form-item class="flex">
          <a-link type="info" :underline="false" @click="isLogin = false">
            注册 →
          </a-link>
          <a-button type="link" :underline="false" @click="handleForgotPassword">忘记密码？</a-button>

        </a-form-item>
      </a-form>

      <!-- 注册 -->
      <a-form :model="formModel" :rules="rules" ref="registerForm" size="large" autocomplete="off" class="login-form"
        v-else>
        <!-- 注册表单的 ref 绑定为 registerForm，需要在提交时调用校验方法（如 validate） -->
        <a-form-item>
          <h1>注册</h1>
        </a-form-item>

        <!-- 用户名 -->
        <a-form-item name="username" prop="username"> <!-- prop 必须与 formModel 中的字段名一致，否则校验规则无法生效 -->
          <a-input v-model:value="formModel.username" placeholder="请输入用户名"> <!-- Ant Design Vue 推荐使用 v-model:value语法 -->
            <template #prefix>
              <UserOutlined class="site-form-item-icon" />
            </template>
          </a-input>
        </a-form-item>

        <!-- 密码 -->
        <a-form-item name="password" prop="password">
          <a-input-password v-model:value="formModel.password" placeholder="请输入密码">
            <template #prefix>
              <LockOutlined class="site-form-item-icon" />
            </template>
          </a-input-password>
        </a-form-item>

        <!-- 确认密码 -->
        <a-form-item name="repassword" prop="repassword">
          <a-input-password v-model:value="formModel.repassword" placeholder="请再次输入密码">
            <template #prefix>
              <LockOutlined class="site-form-item-icon" />
            </template>
          </a-input-password>
        </a-form-item>

        <!-- 注册按钮 -->
        <a-form-item>
          <a-button class="login-form-button" type="primary" auto-insert-space @click="handleRegister">
            注册
          </a-button>
        </a-form-item>

        <!-- 返回登录 -->
        <a-form-item class="flex">
          <a-link type="info" :underline="false" @click="isLogin = true">
            ← 返回
          </a-link>
        </a-form-item>
      </a-form>


    </a-col>
  </a-row>
</template>

<script setup lang="ts">
import { UserOutlined, LockOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import type { FormInstance } from 'ant-design-vue'; // 引入 FormInstance 类型
import { ref, watch } from 'vue';
import { userRegisterService, userLoginService } from '@/api/user'
import { useUserStore } from '@/stores/modules/user'
import { useRouter } from 'vue-router'

const isLogin = ref(true);

// 整个用于提交的form数据
const formModel = ref({
  username: '',
  password: '',
  repassword: '',
  remember: false,

});

// 自定义密码二次验证函数
const validatePasswordMatch = (_rule: object, value: string) => {
  return new Promise<void>((resolve, reject) => {
    if (value === formModel.value.password) {
      resolve();
    } else {
      reject('两次输入的密码不一致！');
    }
  });
};

// 校验规则
const rules = ref({// rules需要是一个响应式的对象
  username: [
    { required: true, message: '请输入用户名!', trigger: 'change' },
    { min: 4, max: 16, message: '用户名长度为4-16位!', trigger: 'change' }
  ],
  password: [
    { required: true, message: '请输入密码!', trigger: 'change' },
    { min: 6, max: 16, message: '密码长度为6-16位!', trigger: 'change' },
    { pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/, message: '密码必须包含字母和数字!', trigger: 'change' }
    /*  ^：表示字符串的开始。
        (?=.* [A - Za - z])：这是一个正向预查（positive lookahead），表示在字符串的任意位置必须包含至少一个字母（大写或小写）。
        (?=.*\d)：这也是一个正向预查，表示在字符串的任意位置必须包含至少一个数字。
        [A-Za - z\d]{ 6,}：表示字符串必须由字母（大写或小写）和数字组成，并且长度至少为6个字符。
        $：表示字符串的结束。 */
  ],
  repassword: [
    { required: true, message: '请再次输入密码!', trigger: 'change' },
    { validator: validatePasswordMatch, trigger: 'change' }
  ]
});


const loginForm = ref<FormInstance | null>(null);
const registerForm = ref<FormInstance | null>(null);

// 注册提交
const handleRegister = async () => {
  try {
    await registerForm.value?.validate();// 预校验表单
    console.log('注册表单数据:', formModel.value);

    await userRegisterService(formModel.value)
    message.success('注册成功')
    isLogin.value = true
  } catch (error) {
    console.log('表单校验失败:', error);
  }
};

// 登录提交
const userStore = useUserStore()
const router = useRouter()
const handleLogin = async () => {
  try {
    await loginForm.value?.validate();// 预校验表单
    console.log('登录表单数据:', formModel.value);

    const res = await userLoginService(formModel.value);
    userStore.setToken(res.data.token);
    message.success('登录成功')
    router.push('/article/channel')
  } catch (error) {
    console.log('表单校验失败:', error);
  }
}

// 忘记密码
const handleForgotPassword = () => {
  message.info('请联系管理员重置密码');
}

// 切换时重置表单
watch(isLogin, () => {
  formModel.value = {
    username: '',
    password: '',
    repassword: '',
    remember: false,
  };
});
</script>

<style lang="scss" scoped>
.login-page {
  height: 100vh;
  background-color: #fff;

  .background {
    background: url('@/assets/logo2.png') no-repeat 60% center / 240px auto,
      url('@/assets/login_bg.jpg') no-repeat center / cover;
    border-radius: 0 20px 20px 0;
  }

  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;

    .login-form {
      max-width: 300px;
      width: 100%;
      margin: 0 auto;

      &-forgot {
        float: right;
      }

      &-button {
        width: 100%;
      }
    }

    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    h1 {
      margin-bottom: 1em;
      width: 100%;
      text-align: center;
    }
  }
}

.site-form-item-icon {
  color: rgba(0, 0, 0, 0.25);
}
</style>
