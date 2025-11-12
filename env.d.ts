/// <reference types="vite/client" />

// 添加 ant-design-vue 全局组件声明
declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    AButton: typeof import('ant-design-vue')['Button']
    ACard: typeof import('ant-design-vue')['Card']
    ASpin: typeof import('ant-design-vue')['Spin']
    ATable: typeof import('ant-design-vue')['Table']
    AModal: typeof import('ant-design-vue')['Modal']
    AForm: typeof import('ant-design-vue')['Form']
    AFormItem: typeof import('ant-design-vue')['FormItem']
    AInput: typeof import('ant-design-vue')['Input']
    AEmpty: typeof import('ant-design-vue')['Empty']
    ATableColumn: typeof import('ant-design-vue')['TableColumn']
  }
}

export {}
