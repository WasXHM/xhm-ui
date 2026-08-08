# Overview 部署

Overview 的源码和组件库源码保留在 `xhm-ui` 仓库，生产构建产物发布到
`WasXHM/xhm-ui-overview` 仓库的 `gh-pages` 分支。

线上地址：<https://wasxhm.github.io/xhm-ui-overview/>

## 本地发布

默认要求两个仓库位于同一父目录：

```text
WasGitHub/
  xhm-ui/
  xhm-ui-overview/
```

在 `xhm-ui` 中执行：

```bash
npm run deploy:overview:dry-run
npm run deploy:overview
```

第一条命令完成构建和发布快照校验，但不访问远程仓库。第二条命令重新构建，
然后通过同级 `xhm-ui-overview` 的 `origin` 创建或覆盖远程 `gh-pages` 分支。
脚本只读取同级仓库的远程地址，不切换或修改它当前的 `main` 工作区。

如果目标 clone 位于其他位置，可设置 `XHM_UI_OVERVIEW_REPO`：

```bash
XHM_UI_OVERVIEW_REPO=/absolute/path/to/xhm-ui-overview npm run deploy:overview
```

`gh-pages` 是完全由构建生成的分支，每次发布会用新的单提交快照覆盖该分支，
不应在分支上手动编辑文件。发布内容包含 `.nojekyll`、`index.html` 和用于 SPA
深链接回退的 `404.html`。

## GitHub Actions 自动发布

`.github/workflows/deploy-overview.yml` 会在 `main` 分支的 `Verify` 工作流成功后
自动重新构建并发布，也可以在 Actions 页面手动发布最新的 `main`。

自动发布需要在 `WasXHM/xhm-ui` 仓库配置 Actions secret：

```text
XHM_UI_OVERVIEW_DEPLOY_TOKEN
```

推荐使用 fine-grained personal access token，并且只授权
`WasXHM/xhm-ui-overview`，Repository permissions 仅开放 `Contents: Read and write`。
可以将它保存为仓库级 secret；更严格的方式是在 `overview-pages` Environment 中
保存同名 environment secret。不要把 token 写入仓库文件或本机脚本。

自动流程将构建和发布拆为两个 job。构建 job 不接触部署凭据；发布 job 只下载
经过校验的静态 artifact，再使用该 token 更新目标仓库。

如果 Pages 没有在首次创建 `gh-pages` 后自动启用，在
`WasXHM/xhm-ui-overview` 仓库进入：

```text
Settings → Pages → Build and deployment
Source: Deploy from a branch
Branch: gh-pages / (root)
```

保存后即可由 GitHub Pages 发布站点。
