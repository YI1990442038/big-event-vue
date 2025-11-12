<template>
  <a-layout class="layout-container">

    <!-- 侧边栏 -->
    <a-layout-sider width="200px" theme="dark">
      <div class="logo"></div>
      <a-menu theme="dark" :default-selected-keys="[$route.path]" mode="inline" :selected-keys="[$route.path]"
        @select="handleMenuSelect">
        <!-- :default-selected-keys="[$route.path]": 用于设置默认选中的菜单项高亮-->
        <!-- mode="inline": 设置菜单的模式为内联模式，即菜单项会垂直排列在侧边栏中。 -->
        <!-- :selected-keys="[$route.path]": 用于设置当前选中的菜单项。与 default-selected-keys 不同的是，selected-keys 会在路由变化时动态更新，确保当前路由对应的菜单项始终被选中 -->

        <!-- 文章分类 -->
        <a-menu-item key="/article/channel">
          <template #icon>
            <AppstoreOutlined />
          </template>
          <span>文章分类</span>
        </a-menu-item>

        <!-- 文章管理 -->
        <a-menu-item key="/article/manage">
          <template #icon>
            <FileTextOutlined />
          </template>
          <span>文章管理</span>
        </a-menu-item>

        <!-- 个人中心 -->
        <a-sub-menu key="/user">
          <template #icon>
            <UserOutlined />
          </template>
          <template #title>
            <span>个人中心</span>
          </template>

          <!-- 基本资料 -->
          <a-menu-item key="/user/profile">
            <template #icon>
              <ProfileOutlined />
            </template>
            <span>基本资料</span>
          </a-menu-item>

          <!-- 更换头像 -->
          <a-menu-item key="/user/avatar">
            <template #icon>
              <EditOutlined />
            </template>
            <span>更换头像</span>
          </a-menu-item>

          <!-- 重置密码 -->
          <a-menu-item key="/user/password">
            <template #icon>
              <LockOutlined />
            </template>
            <span>重置密码</span>
          </a-menu-item>
        </a-sub-menu>
      </a-menu>
    </a-layout-sider>

    <a-layout>
      <!-- 顶部栏 -->
      <a-layout-header class="header">
        <div>
          用户名：
          <strong v-if="userStore.user">
            {{ userStore.user.nickname || userStore.user.username }}
          </strong>
          <strong v-else>
            未登录
          </strong>

        </div>

        <!-- 顶部下拉菜单 -->
        <a-dropdown placement="bottomRight">
          <!-- 头像 -->
          <span class="dropdown-trigger">
            <a-avatar :src="userStore.user.user_pic || avatar" />
            <CaretDownOutlined class="dropdown-icon" />
          </span>

          <!-- 头像框状态栏 -->
          <template #overlay>

            <a-menu :default-selected-keys="[$route.path]" mode="inline" :selected-keys="[$route.path]"
              @select="handleMenuSelect">

              <a-menu-item key="/user/profile" @click="handleMenuSelect({ key: '/user/profile' })">
                <template #icon>
                  <ProfileOutlined />
                </template>
                基本资料
              </a-menu-item>

              <a-menu-item key="/user/avatar" @click="handleMenuSelect({ key: '/user/avatar' })">
                <template #icon>
                  <EditOutlined />
                </template>
                更换头像
              </a-menu-item>


              <a-menu-item key="/user/password" @click="handleMenuSelect({ key: '/user/password' })">
                <template #icon>
                  <LockOutlined />
                </template>
                重置密码
              </a-menu-item>

              <!-- 退出登录 -->
              <a-menu-item key=logout @click="handleMenuSelect({ key: 'logout' })">
                <template #icon>
                  <LogoutOutlined />
                </template>
                退出登录
              </a-menu-item>

            </a-menu>
          </template>
        </a-dropdown>
      </a-layout-header>

      <a-layout-content>
        <router-view></router-view>
      </a-layout-content>

      <a-layout-footer class="footer">
        大事件:2024 created by wzy
      </a-layout-footer>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import {
  UserOutlined,
  EditOutlined,
  LockOutlined,
  LogoutOutlined,
  CaretDownOutlined,
  AppstoreOutlined,
  FileTextOutlined,
  ProfileOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons-vue';
import { Modal } from 'ant-design-vue';
import avatar from '@/assets/default.png';
import { useRouter } from 'vue-router';
import { useUserStore } from "@/stores";
import { onMounted, createVNode } from 'vue';

const router = useRouter();

// handleMenuSelect 方法
const handleMenuSelect = async (event: { key: string }) => {
  if (event.key === 'logout') {// 退出登录
    try {// 异步等待用户确认
      const result = await new Promise<boolean>((resolve) => {
        Modal.confirm({
          title: '温馨提示',
          icon: createVNode(ExclamationCircleOutlined),
          content: '你确定要退出登录吗？',
          okText: '确定',
          cancelText: '取消',
          onOk: () => resolve(true),
          onCancel: () => resolve(false),
        });
      });
      if (result) {
        userStore.removeToken();
        userStore.setUser({});
        router.push('/login');
      }
    } catch (error) {
      console.log(error);
    }
    return;
  } else {// 直接跳转
    console.log('Selected key:', event.key);
    router.push(event.key);
  }
};
/* 根据 Ant Design Vue 的文档，@select 事件的回调参数是一个对象，包含以下属性：
key：被点击的菜单项的 key 值。
keyPath：被点击的菜单项的 key 值数组（对于嵌套菜单）。
item：被点击的菜单项的 DOM 元素。
domEvent：原生事件对象。
因此，handleMenuSelect 方法应该接收一个对象，并从中提取 key后才可实现路由跳转 */


const userStore = useUserStore();
onMounted(() => {
  userStore.getUser();
});

</script>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;

  .logo {
    height: 120px;
    background: url('@/assets/logo.png') no-repeat center / 120px auto;
  }

  .header {
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;

    .dropdown-trigger {
      display: flex;
      align-items: center;
      cursor: pointer;

      .dropdown-icon {
        color: #999;
        margin-left: 10px;
      }
    }
  }

  .footer {
    text-align: center;
    font-size: 14px;
    color: #666;
  }
}
</style>
