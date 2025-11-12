import request from '@/utils/request'

// 获取文章分类
export const artGetChannelsService = () => {
  return request.get('/my/cate/list')
}

// 添加文章分类
export const artAddChannelService = (data: object) => {
  return request.post('/my/cate/add', data)
}

// 编辑文章分类
export const artEditChannelService = (data: object) => {
  return request.put('/my/cate/info', data)
}

// 删除文章分类
export const artDelChannelService = (id: string) => {
  return request.delete('/my/cate/del', {
    params: { id },
  })
}

// 获取文章列表
export const artGetListService = (params: {
  pagenum: number
  pagesize: number
  cate_id?: string | number
  state?: string
}) => {
  return request.get('/my/article/list', { params })
}

// 获取文章详情
export const artGetDetailService = (id: string | number) => {
  return request.get('/my/article/info', { params: { id } })
}

// 发布文章
export const artPublishService = (data: FormData) => {
  return request.post('/my/article/add', data)
}

// 编辑文章
export const artEditService = (data: FormData) => {
  return request.put('/my/article/info', data)
}

// 删除文章
export const artDelService = (id: string | number) => {
  return request.delete('/my/article/info', { params: { id } })
}
