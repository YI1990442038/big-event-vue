# big-event-vue

#### Description

A big event article management system modified from the Vue course by Heima Programmer. This is a frontend-backend separated article management system built with Vue 3 + TypeScript + Vite, supporting article publishing, editing, category management and other features.

**Online Demo：** https://fe-bigevent-web.itheima.net/login

**API Documentation：** https://apifox.com/apidoc/shared-26c67aee-0233-4d23-aab7-08448fdf95ff/api-93850835

#### Software Architecture

- **Framework：** Vue 3.5 + TypeScript
- **Build Tool：** Vite 7
- **UI Component Library：** Ant Design Vue 4
- **State Management：** Pinia 3 (with persistence)
- **Router：** Vue Router 4
- **HTTP Client：** Axios 1
- **Code Style：** ESLint + Prettier

#### Features

- 📝 **Article Management**：Publish, edit, delete, and view articles
- 📂 **Channel Management**：CRUD operations for article categories
- 👤 **User Center**：User profile, avatar update, password change
- 🔐 **Authentication**：Token-based login authentication
- 📱 **Responsive Design**：Adaptive to different screen sizes

#### Installation

1. Clone the repository

```bash
git clone https://gitee.com/ww1990442038/big-event-vue.git
cd big-event-vue
```

2. Install dependencies

```bash
npm install
# or use pnpm
pnpm install
```

3. Start development server

```bash
npm run dev
```

4. Build for production

```bash
npm run build
```

#### Instructions

**Development Environment Setup：**

Recommended to use [VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) extension (disable Vetur)

**Project Structure：**

```
src/
├── api/          # API interface encapsulation
├── assets/       # Static resources
├── components/   # Common components
├── router/       # Route configuration
├── stores/       # Pinia state management
├── types/        # TypeScript type definitions
├── utils/        # Utility functions
└── views/        # Page components
```

**Available Scripts：**

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run type-check` - TypeScript type checking
- `npm run lint` - Code linting and auto-fix
- `npm run format` - Code formatting

#### Contribution

1. Fork the repository
2. Create Feat_xxx branch
3. Commit your code
4. Create Pull Request

#### License

This project is for learning and communication purposes only.
