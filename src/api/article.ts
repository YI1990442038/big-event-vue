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
  return request.put('/my/cate/info/', data)
}

// 删除文章分类
export const artDelChannelService = (id: string) => {
  return request.delete('/my/cate/del', {
    params: { id },
  })
}


