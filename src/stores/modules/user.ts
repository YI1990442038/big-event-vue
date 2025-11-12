import { defineStore } from 'pinia'
import { ref } from 'vue'
import { userGetInfoService } from '@/api/user'

interface User {// TypeScript 无法确定 userStore.user 的类型，导致它无法安全地访问user内部属性，需要添加类型声明
  nickname?: string
  username?: string
  email?: string
  id?: string
  user_pic?: string
}


/**
 * 用户信息存储模块
 */
export const useUserStore = defineStore(
  'user',
  () => {
    // 定义一个响应式的 token 变量，初始值为空字符串
    const token = ref('')

    /**
     * 设置用户的 token
     */
    const setToken = (newToken: string) => {
      token.value = newToken
    }

    /**
     * 移除用户的 token
     */
    const removeToken = () => {
      token.value = ''
    }

    const user = ref<User>({}) // 使用 User 类型ts声明 user

    /**
     * 初始化用户信息
     */
    const getUser = async () => {
      const res = await userGetInfoService()
      user.value = res.data.data
    }

    /**
     * 更新用户信息
     */
    const setUser = (obj:User) => {
      user.value = obj
    }

    // 返回 token、setToken、removeToken、user 和 initUser，以便在组件中使用
    return {
      token,
      setToken,
      removeToken,
      user,
      getUser,
      setUser,
    }
  },
  {
    persist: true, // 状态持久化
  },

)




