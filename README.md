# big-event-vue

#### 介绍

修改自黑马程序员 Vue 课程的大事件文章管理系统。这是一个基于 Vue 3 + TypeScript + Vite 构建的前后端分离的文章管理系统，支持文章的发布、编辑、分类管理等功能。

**在线演示：** https://fe-bigevent-web.itheima.net/login

**接口文档：** https://apifox.com/apidoc/shared-26c67aee-0233-4d23-aab7-08448fdf95ff/api-93850835

#### 技术栈

- **框架：** Vue 3.5 + TypeScript
- **构建工具：** Vite 7
- **UI 组件库：** Ant Design Vue 4
- **状态管理：** Pinia 3（支持持久化）
- **路由管理：** Vue Router 4
- **HTTP 客户端：** Axios 1
- **代码规范：** ESLint + Prettier

#### 功能特性

- 📝 **文章管理**：文章的发布、编辑、删除、查看
- 📂 **频道管理**：文章分类的增删改查
- 👤 **用户中心**：个人资料、头像更换、密码修改
- 🔐 **权限控制**：基于 Token 的登录认证
- 📱 **响应式设计**：适配不同屏幕尺寸

#### 安装教程

1. 克隆项目到本地

```bash
git clone https://gitee.com/ww1990442038/big-event-vue.git
cd big-event-vue
```

2. 安装依赖

```bash
npm install
# 或使用 pnpm
pnpm install
```

3. 启动开发服务器

```bash
npm run dev
```

4. 构建生产版本

```bash
npm run build
```

#### 使用说明

**开发环境配置：**

推荐使用 [VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) 插件（需要禁用 Vetur）

**项目结构：**

```
src/
├── api/          # API 接口封装
├── assets/       # 静态资源
├── components/   # 公共组件
├── router/       # 路由配置
├── stores/       # Pinia 状态管理
├── types/        # TypeScript 类型定义
├── utils/        # 工具函数
└── views/        # 页面组件
```

**可用命令：**

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run preview` - 预览生产构建
- `npm run type-check` - TypeScript 类型检查
- `npm run lint` - 代码检查和自动修复
- `npm run format` - 代码格式化

#### 参与贡献

1. Fork 本仓库
2. 新建 Feat_xxx 分支
3. 提交代码
4. 新建 Pull Request

#### 许可证

本项目仅供学习交流使用。
