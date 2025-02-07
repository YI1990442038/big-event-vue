import request from '@/utils/request'

// 注册接口
export const userRegisterService = ({
  username,
  password,
  repassword,
}: {
  // 解构后需要进行类型声明
  username: string
  password: string
  repassword: string
}) => {
  return request.post('/api/reg', { username, password, repassword })
}

// 登录接口
export const userLoginService = ({
  username,
  password,
}: {
  // 解构后需要进行类型声明
  username: string
  password: string
}) => {
  return request.post('/api/login', { username, password })
}

// 获取用户信息
export const userGetInfoService = () => {
  return request.get('/my/userinfo')
}

// 修改用户信息
export const userUpdateInfoService = (data:object) => {
  return request.put('/my/userinfo', data)
}

// 修改用户头像
export const userUpdateAvatarService = (avatar:string) => {
  return request.patch('/my/update/avatar', { avatar })
}

// 修改用户密码
export const userUpdatePasswordService = (old_pwd:string, new_pwd:string, re_pwd:string) => {
  return request.patch('/my/updatepwd', { old_pwd, new_pwd, re_pwd })
}
