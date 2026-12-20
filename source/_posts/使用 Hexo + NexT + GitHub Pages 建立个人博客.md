---
title: 使用 Hexo + NexT + GitHub Pages 建立个人博客
date: 2025-11-16
categories:
  - 技术
  - Hexo
  - 教程
tags: [教程]
---

这一篇文章是我在折腾 Hexo 博客过程中踩过的坑、解决方案、以及最终的建站流程总结。
希望能帮到之后的自己，或者遇到相同问题的人。

完全称不上教程的一通瞎搞。

<!-- more -->

---

## 一、准备工作

### 1. 安装 Node. Js & npm

建议使用官方 Node 版本（当前我用的是 Node v24），安装完成后用两个指令确认版本：

```
node -v
npm -v
```
### 2. 安装 Hexo CLI

```
npm install -g hexo-cli
```

确认安装成功：

```
hexo -v
```

---
## 二、创建博客目录 & 初始化 Hexo

我在自己的 Home 目录里放了一个博客文件夹：

```
mkdir ~/Blogs
cd ~/Blogs
hexo init
npm install
```

完成后本地预览一下：

```
hexo s
```

打开浏览器访问：

👉 http://localhost:4000

看到默认界面就说明初始化成功。

---
## 三、安装 NexT 主题

进入你的博客目录：

```
cd ~/Blogs
git clone https://github.com/next-theme/hexo-theme-next themes/next
```

编辑 Hexo 的主配置文件 _config.yml：

```
theme: next
```

保存后重新生成：

```
hexo clean
hexo g
hexo s
```

---
## 四、配置 NexT 主题

NexT 有自己的配置文件：

```
themes/next/_config.yml
```

我主要做了这些调整：

- 开启站点信息
- 开启文章目录（TOC）
- 设置首页文章摘要
- 配置头像、作者信息
- 配置 GitHub、邮箱等社交链接
- 自定义文章卡片样式

（你可以之后慢慢调，不必一次做完）

---
## 五、将 Obsidian 文件夹与 Hexo 连接（软链接）

为了让 Hexo 使用我 Obsidian 里的文章，我创建了软链接：

例如，Obsidian vault 里有/Users/ *yourID*/Library/Mobile Documents/iCloud~md~obsidian/Documents/MyVault/Blog：

```
cd ~/Blogs/source
ln -s "/你的 Obsidian 文件夹路径" "_posts"
```

软链接成功后，Obsidian 文件夹里的 Markdown 会自动被 Hexo 视为文章。

---

## 六、配置 GitHub Pages 部署

### 1. 创建 GitHub 仓库

仓库名必须是：

```
yourname.github.io
```

如：
nia-coding.github.io
### 2. 设置 SSH 密钥（第一次部署必做）

```
ssh-keygen -t rsa -b 4096 -C "你邮箱"
```

按回车保存到默认路径即可：

```
/Users/adrian/.ssh/id_rsa
```

将 id_rsa.pub 中的内容复制到 GitHub → Settings → SSH and GPG Keys。

测试一下：

```
ssh -T git@github.com
```

看到 “Hi xxx” 就成功了。

### 3. Hexo 的部署配置

编辑站点 _config.yml：

```
deploy:
  type: git
  repo: git@github.com:nia-coding/nia-coding.github.io.git
  branch: main
```

安装部署插件：

```
npm install hexo-deployer-git --save
```

部署：

```
hexo clean
hexo g
hexo d
```

成功后就可以访问：

👉 https://nia-coding.github.io/

---
## 七、常见问题（也是我踩的坑）

### **1.** custom.styl 修改无效

原因：Hexo NexT v8+ 不再使用旧版的 _custom/custom.styl，正确的入口是：

```
source/_data/styles.styl
```

并且需要在主题配置开启：

```
custom_file_path:
  style: source/_data/styles.styl
```

### 2. 背景颜色被覆盖、无法切换深浅模式

症状：
- 背景换了却切不回去
- 深色模式变成一大坨深色
- 文本看不清

原因：之前的 styl 文件覆盖了 NexT 的默认样式。

解决方法：
**清空自定义样式，只在 styles.styl 写最少的内容。**

### **3**. 文章不显示摘要，首页太长

在主配置 _config.yml 加：

```
excerpt_length: 150
```

或在文章里手动加入：

```
<!-- more -->
```

---
## 八、如何更新文章（最重要）

未来你要更新博客，只需要三步：
### 步骤 1：在 Obsidian 写文章

存成普通 .md 文件，放在软链接指向的 _posts 文件夹即可。

文件命名格式建议：

```
2025-01-01-my-first-post.md
```

Hexo 会自动识别标题和日期。

---
### 步骤 2：本地生成预览

```
cd ~/Blogs
hexo clean
hexo g
hexo s
```

浏览器看效果是否 OK。

---
### 步骤 3：部署到 GitHub Pages

```
hexo d
```

如果你用的是 SSH 密钥，会让你输入密钥的密码。

生成成功后几秒钟内 GitHub Pages 就会更新。


 
 **🎉 完成！**


这就是我完整的建站历程——从 Hexo 初始化、主题配置、软链接 Obsidian，到 GitHub Pages 部署，以及各种踩坑与恢复办法。



