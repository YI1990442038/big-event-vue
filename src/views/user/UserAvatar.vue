<template>
  <a-card title="更改头像" class="page-container">
    <a-upload name="avatar" list-type="picture-card" class="avatar-uploader" :show-upload-list="false"
      :before-upload="beforeUpload" :custom-request="customRequest">
      <img v-if="imageUrl" :src="imageUrl" alt="avatar" />
      <div v-else>
        <loading-outlined v-if="loading" />
        <plus-outlined v-else />
        <div class="ant-upload-text">上传头像</div>
      </div>
      <div class="avatar-uploader-tip">仅支持 JPG/PNG 格式，大小不超过 2MB</div>
    </a-upload>
    <hr>
    <a-button type="primary" @click="handleUpload" class="button">修改头像</a-button>
  </a-card>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { message } from 'ant-design-vue';
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons-vue';
import { useUserStore } from '@/stores';
import { userUpdateAvatarService } from '@/api/user'; // 导入更新头像的 API
import type { UploadRequestOption } from 'ant-design-vue/es/vc-upload/interface';

export default defineComponent({
  name: 'UpdateAvatar',
  components: {
    LoadingOutlined,
    PlusOutlined,
  },
  setup() {
    const userStore = useUserStore();
    const loading = ref(false);
    const imageUrl = ref(userStore.user.user_pic || ''); // 初始化头像 URL

    // 上传前的校验
    const beforeUpload = (file: File) => {
      const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
      if (!isJpgOrPng) {
        message.error('只能上传 JPG/PNG 文件!');
        return false; // 添加返回值
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error('图片大小不能超过 2MB!');
        return false; // 添加返回值
      }
      return true; // 添加返回值
    };

    // 自定义上传逻辑
    const customRequest = async (options: UploadRequestOption) => {
      const { file } = options;
      loading.value = true;

      try {
        // 将文件转换为 Base64
        const reader = new FileReader();
        reader.readAsDataURL(file as Blob);
        reader.onload = async () => {
          const base64 = reader.result as string;

          // 调用 API 更新头像
          const res = await userUpdateAvatarService(base64);
          if (res.data.code === 0) {
            message.success('头像更新成功');
            imageUrl.value = base64; // 更新本地头像显示
            userStore.getUser(); // 重新获取用户信息
          } else {
            message.error('头像更新失败');
          }
        };
      } catch (error) {
        message.error('头像更新失败');
        console.error(error);
      } finally {
        loading.value = false;
      }
    };

    // 处理上传按钮点击事件
    const handleUpload = () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/jpeg, image/png';
      input.onchange = (e: Event) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) {
          const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
          const isLt2M = file.size / 1024 / 1024 < 2;
          if (isJpgOrPng && isLt2M) {
            // 修改部分：传递完整的 UploadRequestOption 对象
            customRequest({
              file: file as File,
              action: '', // 可以为空字符串
              method: 'post', // 默认使用 post 方法
              headers: {},
              data: {},
              onSuccess: () => { },
              onError: () => { },
              onProgress: () => { }
            });
          } else {
            message.error('请上传 JPG/PNG 格式且大小不超过 2MB 的图片');
          }
        }
      };
      input.click();
    };

    return {
      loading,
      imageUrl,
      beforeUpload,
      customRequest,
      handleUpload,
    };
  },
});
</script>

<style scoped>
.page-container {
  margin: 20px;
  min-height: 100%;
  box-sizing: border-box;

}

.avatar-uploader {
  display: flex;
  flex-direction: column;
  /* align-items: center; */
}


.avatar-uploader>>>.ant-upload img {
  height: 100%;
}

.avatar-uploader-tip {
  margin-top: 8px;
  color: #999;
  font-size: 12px;
  text-align: center;
}
</style>
