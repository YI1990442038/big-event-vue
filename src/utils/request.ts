import axios from 'axios' // axios发送HTTP请求
import { useUserStore } from '@/stores' // 获取用户状态
import router from '@/router'
import { message } from 'ant-design-vue'

const baseURL = 'http://big-event-vue-api-t.itheima.net'

const instance = axios.create({
  // 1. 基础地址，超时时间
  baseURL,
  timeout: 10000,
})

// 请求拦截器
instance.interceptors.request.use(
  // 在发送请求之前执行的拦截器
  (config) => {
    // config：请求配置对象
    // 2. 携带token
    const useStore = useUserStore()
    if (useStore.token) {
      // useStore：获取用户状态
      config.headers.Authorization = useStore.token // 在请求头中添加 Authorization 字段，用于携带用户的 token
    }
    return config
  },
  (err) => Promise.reject(err),
)

// 响应拦截器
instance.interceptors.response.use(
  (res) => {
    // 4. 摘取核心响应数据
    if (res.data.code === 0) {
      return res
    }
    // 3. 处理业务失败
    // 处理业务失败, 给错误提示，抛出错误
    message.error(res.data.message || '服务异常')
    return Promise.reject(res.data)
  },
  (err) => {
    // 5. 处理401错误
    // 错误的特殊情况 => 401 权限不足 或 token 过期 => 拦截到登录
    if (err.response?.status === 401) {
      router.push('/login')
    }

    // 错误的默认情况 => 只要给提示
    message.error(err.response.data.message || '服务异常')
    return Promise.reject(err)
  },
)

export default instance // 默认导出请求工具
export { baseURL } // 按需导出基准地址
