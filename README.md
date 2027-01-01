# 这是我个人博客的源码仓库

![views](https://views.whatilearened.today/views/github/liWanr/liWanr.github.io.svg)

[**Vercel**](https://liwanr.com) ｜
[**LocalSite**](http://local.liwanr.com:2525) ｜
[**GitHub Page**](https://liwanr.github.io/)

## 构建方式

### Vercel

- Vercel 的构建命令
  
  ```Bash
  git fetch --unshallow https://github.com/liWanr/liWanr.github.io.git "HEAD:refs/remotes/origin/main" && git rev-parse --is-shallow-repository && zensical build -c && python custom_fixes.py
  ```

### 本地构建

- 激活方式 `source ../.env/zensical/bin/activate`
  
  退出激活 `deactivate`

- 边写边预览 `zensical serve`

- 编译 `zensical build`

  - 清除缓存并编译 `zensical build -c`
    
  - 指定编译目录 `zensical build -f`

## 脚本说明

- **`build.sh`**：预览、部署及更新架构三合一脚本，并且部署后允许将站点文件复制到 Nginx 指定目录

- **`custom_fixes.py`**（原 `change.py`）：根据 `.gitignore` 文件中列出的 Markdown 文件路径，删除对应生成页面并同步从 `search.json` 搜索索引中移除，实现指定文章的隐藏及屏蔽站内搜索
  
## 博客 Commit 规范（Conventional Commits）对照表

| 类型 (`type`) | 博客适用场景 |
| :--- | :--- |
| **`feat`** | 新增功能、新交互、新页面，或让站点维护更灵活的改动 |
| **`fix`** | 修复页面错位、脚本报错、失效外链、错别字等异常 |
| **`refactor`** | 不改变读者看到的最终效果，仅优化或重写代码/数据加载方式 |
| **`perf`** | 提升加载速度、滚动流畅度或减少资源体积 |
| **`docs`** | 发布新文章、修改旧文章、更新 README 或说明页 |
| **`post`** / **`content`** | 专门区分“写文章”和“改代码/文档” |
| **`style`** | 不影响逻辑的纯格式调整，一般不指 CSS 外观，如缩进、空格、引号、Markdown 换行 |
| **`build`** | 修改 `mkdocs.yml` 配置、升级主题或插件依赖 |
| **`ci`** | 修改 GitHub Actions 等自动构建、发布脚本 |
| **`chore`** | 清理废弃资源、修改 `.gitignore` 等不涉及功能的日常维护 |
| **`test`** | 新增或修改自动化测试脚本 |
| **`revert`** | 撤销之前的某一次 commit |