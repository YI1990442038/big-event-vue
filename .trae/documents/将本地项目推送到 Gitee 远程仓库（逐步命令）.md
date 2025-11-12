## 说明
- 你已经在本机有完整项目（`c:\Users\19904\Desktop\前端学习\vue\vue-BigEvent`），目标是把当前代码推送到远程仓库 `https://gitee.com/ww1990442038/big-event-vue.git`。
- 最稳妥做法：直接在本地项目里初始化 Git，添加远程并推送一个新分支，避免与远端默认分支（通常为 `master`）产生冲突。

## 一次性全局配置（只需做一次）
1. 设置身份信息（你已提供）：
   - `git config --global user.name "Ww123123"`
   - `git config --global user.email "15369794+ww1990442038@user.noreply.gitee.com"`
2. 可选：检查是否生效
   - `git config --global --list`

## 在本地项目目录执行（逐步）
1. 进入项目目录
   - `cd "c:\Users\19904\Desktop\前端学习\vue\vue-BigEvent"`
2. 初始化 Git 仓库（若此前未初始化）
   - `git init`
3. 添加远程仓库（如已存在 `origin`，请用 set-url 替换）
   - 添加：`git remote add origin https://gitee.com/ww1990442038/big-event-vue.git`
   - 验证：`git remote -v`
   - 已存在时替换：`git remote set-url origin https://gitee.com/ww1990442038/big-event-vue.git`
4. 创建并切换到功能分支（避免直接推送到 master）
   - `git checkout -b feature/article-management`
5. 查看当前变更
   - `git status`
6. 将所有文件加入暂存区
   - `git add -A`
7. 提交（统一一次即可；如需分批提交可以改为多次）
   - `git commit -m "feat(article): 文章管理筛选分页、发布/编辑/删除与预览；扩展文章接口；修复绑定与路径"`
8. 推送到远程分支，并设置 upstream
   - `git push -u origin feature/article-management`
9. 认证提示（HTTPS）
   - 输入 Gitee 用户名；密码建议使用个人访问令牌（Token）代替登录密码（Gitee 后台个人设置可创建 Token）。

## 推送后的验证
- 查看分支：`git branch -vv`
- 查看日志：`git log -n 3`
- 远端仓库页面检查 `feature/article-management` 是否出现；如需要合并到 `master`，在 Gitee 上创建合并请求。

## 常见问题与处理
- 若提示已有历史提交导致拒绝：先推新分支（如上），不要直接推 `master`。
- 若远端为空且希望推为默认分支：
  - `git checkout -b master`
  - `git push -u origin master`
- 若遇到凭据错误：在 Gitee 后台生成 Token，并在命令行提示密码时输入该 Token。