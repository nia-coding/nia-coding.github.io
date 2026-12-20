# 水银废墟：网页发布

发布入口：https://nia-coding.github.io/publish/

同一仓库中，source 分支存放 Hexo 工程、正式文章及 drafts 草稿；main 分支存放生成网页。默认分支为 source，Pages 由 GitHub Actions 部署。

使用：输入限定本仓库且具有 Contents / Actions 读写权限的 token 连接，上传含 Hexo front matter 的 Markdown，保存后点击草稿旁的“发布”。查看发布进度可打开工作流详情。token 仅存于当前页面内存，刷新后重新输入。

公开仓库内所有草稿均公开可读。不要上传私人文字或密码。现有受密码保护的旧文章只保留加密 HTML，构建后覆盖对应页面，其明文不在本分支中。

当前仅支持 Markdown 上传，不包含图片上传、网页编辑或 Obsidian 自动同步。修改已发布文章时上传同名文件再次发布。

D:/Blogs 是原本本地工程；D:/blog-publish-stage 是新建的 source 分支工作副本。原来的 hexo deploy 不应继续使用（可能重写 main 历史）；发布应经本站页面或 GitHub Actions。本机 Obsidian 文章不会自动进入 GitHub。
