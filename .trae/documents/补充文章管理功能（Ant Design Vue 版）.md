## 项目概览
- 框架与依赖：`vue@3.x`、`vue-router@4.x`、`pinia@3.x`、`ant-design-vue@4.x`、`axios@1.x`、`vite@7`
- 状态管理：`pinia` 持久化启用，统一导出与注册，持久插件在 `src/stores/index.ts:1-8`
- 路由与守卫：嵌套路由，登录页独立，其余页面走布局容器；登录拦截在 `src/router/index.ts:57-66`
- 请求封装：`src/utils/request.ts` 封装 `axios`，基地址为 `http://big-event-vue-api-t.itheima.net`（`src/utils/request.ts:6`），请求头自动注入 `Authorization`（`src/utils/request.ts:20-24`），统一业务码校验与 401 处理（`src/utils/request.ts:31-51`）

## 现状评估
- 文章分类：`views/article/ArticleChannel.vue` 已完成分类的列表、添加/编辑（对话框）、删除、loading 与校验，服务在 `src/api/article.ts:3-23`
- 文章管理：`views/article/ArticleManege.vue` 仅有静态表格与占位筛选，缺少接口对接、筛选联动、分页、发布/编辑抽屉、封面上传、富文本内容、删除、loading 等
- 接口缺口：`src/api/article.ts` 未封装文章列表、详情、发布、编辑、删除相关接口

## 功能目标
- 列表与筛选：按分类、状态查询文章列表，支持分页与 loading；标题支持可点击查看或编辑
- 发布与编辑：统一抽屉组件，支持添加与编辑模式，含标题、分类、封面上传、内容编辑、发布状态（已发布/草稿）
- 删除文章：带确认提示，删除后按当前页重载；新增后跳转并展示最后一页
- 交互与反馈：统一使用 Ant Design Vue 的反馈组件（`message`、`Modal`、`Spin`、`Drawer`、`Upload`、`Form`、`Select`、`Table`、`Pagination`）

## 变更清单
- 扩展接口层 `src/api/article.ts`
  - `artGetListService(params)`：`GET /my/article/list`
  - `artGetDetailService(id)`：`GET /my/article/info`（`params: { id }`）
  - `artPublishService(fd)`：`POST /my/article/add`（`FormData`，含 `cover_img` 文件）
  - `artEditService(fd)`：`PUT /my/article/info`（`FormData`，含 `id`）
  - `artDelService(id)`：`DELETE /my/article/info`（`params: { id }`）
- 新增组件（Ant Design Vue 写法）：
  - `views/article/components/ChannelSelect.vue`：封装分类下拉，`v-model` 双向绑定 `cate_id`，数据源来自 `artGetChannelsService`
  - `views/article/components/ArticleEdit.vue`：抽屉组件，`open(row)` 区分添加/编辑，表单含标题、分类、封面上传（`a-upload` 手动收集 `file`）、内容编辑（建议使用 `@vueup/vue-quill`；若暂不引入则先用 `a-textarea`），底部两个按钮提交为发布或草稿
- 更新 `views/article/ArticleManege.vue`
  - 顶部筛选：`ChannelSelect v-model="params.cate_id"`、状态 `a-select v-model:value="params.state"`
  - 表格：列为标题（可点击）、分类、发表时间（直接显示或后续格式化）、状态、操作（编辑/删除）
  - 分页：`a-pagination` 绑定 `params.pagenum`、`params.pagesize` 与 `total`，变更时触发列表刷新
  - 加载态：外层 `a-spin` 控制；查询、分页、删除、发布/编辑均显示合理反馈
  - 事件：新增按钮打开抽屉，编辑时携带 `row` 调用抽屉 `open(row)`，删除时确认后调用 `artDelService`

## 数据与交互设计
- 列表参数：`params = { pagenum: 1, pagesize: 5, cate_id: '', state: '' }`
- 列表加载：`isLoading` 控制 `a-spin`；成功后更新 `articleList` 与 `total`
- 新增后分页：计算最后一页 `Math.ceil((total + 1)/pagesize)`，设置 `pagenum` 并重载
- 抽屉回传：`ArticleEdit` 在成功后 `emit('success', type)`（`type` 为 `add`/`edit`），父组件据此决定是否跳至最后一页或留在当前页

## 上传与内容编辑细节
- 封面上传：`a-upload` 关闭自动上传；`beforeUpload` 与 `onChange` 中保存 `file` 到表单的 `cover_img`，并生成预览 `URL.createObjectURL(file)`；提交时用 `FormData` 逐项 `append`
- 富文本编辑：引入 `@vueup/vue-quill`（安装包与样式），字段双向绑定到表单的 `content`；若不新增依赖，先以 `a-textarea` 过渡

## 路由与权限
- 路由无需改动：已有 `/article/manage` 指向 `ArticleManege.vue`（`src/router/index.ts:28-31`）
- 权限与异常：继续沿用 `src/utils/request.ts` 的注入与错误处理

## 验证方案
- 基本流程：登录（`views/login/LoginPage.vue`）、进入文章管理，测试筛选、分页、发布、编辑、删除等完整链路
- 接口文档：参考项目内记录的 Apifox 文档入口（`note/大事件管理系统.md:5-8`）核对字段与响应结构
- 账号与数据：使用已有测试账号或注册后登录；先在已完成的系统中添加若干文章，用于列表与编辑验证

## 风险与兼容
- UI 库差异：历史笔记为 Element Plus，本项目使用 Ant Design Vue；本次实现严格采用 Ant Design Vue 组件
- 内容编辑依赖：若不希望新增依赖，可先使用 `a-textarea`，后续再替换为富文本组件

## 交付内容
- 扩展 `src/api/article.ts` 的文章接口
- 新增 `views/article/components/ChannelSelect.vue`、`ArticleEdit.vue`
- 完整实现 `views/article/ArticleManege.vue` 的筛选、分页、发布/编辑、删除与加载态