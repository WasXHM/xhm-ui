需要在 GitHub 网页完成两项配置，然后在本地提交代码。PAT 属于密码级凭据，请不要发给我、不要放进代码或终端命令。

  ## 一、创建 fine-grained PAT

  打开 GitHub 的 Fine-grained token 创建页面 (https://github.com/settings/personal-access-tokens/new)。

  也可以按页面进入：

  右上角头像 → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token

  填写：

   配置项                   填写内容
  ━━━━━━━━━━━━━━━━━━━━━━━  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Token name               xhm-ui-overview-deploy
  ───────────────────────  ────────────────────────────────────
   Description              Deploy xhm-ui Overview to gh-pages
  ───────────────────────  ────────────────────────────────────
   Expiration               建议 90 或 180 天
  ───────────────────────  ────────────────────────────────────
   Resource owner           WasXHM
  ───────────────────────  ────────────────────────────────────
   Repository access        Only select repositories
  ───────────────────────  ────────────────────────────────────
   Selected repositories    只选择 xhm-ui-overview

  继续向下找到 Permissions → Repository permissions：

   权限        设置
  ━━━━━━━━━━  ━━━━━━━━━━━━━━━━━━━━━━
   Contents    Read and write
  ──────────  ──────────────────────
   Metadata    保持自动的 Read-only
  ──────────  ──────────────────────
   其他权限    保持 No access

  点击 Generate token。

  GitHub 只会完整展示一次 token，请立即复制，暂时保存在密码管理器或剪贴板中。官方创建步骤可参考 GitHub fine-grained PAT 文档
  (https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)。

  注意：这里只授权目标仓库 xhm-ui-overview，不需要同时授权 xhm-ui。

  ## 二、将 PAT 保存到源码仓库 Secret

  这里容易放错：Secret 必须添加到源码仓库 WasXHM/xhm-ui，不是目标仓库。

  直接打开：

  https://github.com/WasXHM/xhm-ui/settings/secrets/actions

  或者按页面进入：

  WasXHM/xhm-ui → Settings → Secrets and variables → Actions → Secrets → New repository secret

  填写：

   配置项    内容
  ━━━━━━━━  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Name      XHM_UI_OVERVIEW_DEPLOY_TOKEN
  ────────  ──────────────────────────────
   Secret    粘贴刚创建的完整 PAT

  点击 Add secret。

  添加成功后只能看到 secret 名称，不能再次查看内容，这是正常的。GitHub 的官方操作说明见 Using secrets in GitHub Actions (https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)。

  不需要在 xhm-ui-overview 仓库再添加同名 Secret，也不要把 token 写进 .env、YAML 或 JavaScript 文件。

  ## 三、确认 GitHub Pages 状态

  首次发布已经成功，当前站点可以访问：

  https://wasxhm.github.io/xhm-ui-overview/

  可以进入目标仓库检查：

  https://github.com/WasXHM/xhm-ui-overview/settings/pages

  应当显示：

  Source: Deploy from a branch
  Branch: gh-pages
  Folder: / (root)

  如果已经显示站点 URL，保持现状即可。

  ## 四、提交并推送自动部署配置

  当前本地只有以下四项待提交：

  package.json
  .github/workflows/deploy-overview.yml
  overview/DEPLOYMENT.md
  scripts/publish-overview.cjs

  在当前 xhm-ui 目录执行：

  git add package.json \
    .github/workflows/deploy-overview.yml \
    overview/DEPLOYMENT.md \
    scripts/publish-overview.cjs

  git commit -m "ci: add Overview GitHub Pages deployment"

  git push origin main

  推送后打开：

  https://github.com/WasXHM/xhm-ui/actions

  预期执行顺序：

  1. Verify 工作流运行测试和构建。
  2. Verify 成功。
  3. Deploy Overview 自动启动。
  4. build-overview 构建静态资源。
  5. publish 将资源推送到 xhm-ui-overview/gh-pages。
  6. GitHub Pages 更新站点。

  首次自动部署通常几分钟内完成。

  ## 常见错误

  - Missing XHM_UI_OVERVIEW_DEPLOY_TOKEN

    Secret 没有添加到 WasXHM/xhm-ui，或者名称拼写不完全一致。

  - Resource not accessible by personal access token / HTTP 403

    PAT 没有选择 xhm-ui-overview，或 Contents 没有设成 Read and write。

  - Deploy Overview 没有出现

    工作流文件还没有提交到 main，或者 Verify 没有成功。

  - publish 一直处于 Waiting

    检查 xhm-ui → Settings → Environments → overview-pages 是否配置了 Required reviewers，需要手动批准。

  - 一段时间后突然部署失败

    检查 PAT 是否过期；重新生成后，只需更新同名 Secret，不需要修改代码。