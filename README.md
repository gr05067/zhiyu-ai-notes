# 知屿 · AI 智能笔记

一个无需后端、可直接部署到 GitHub Pages 的中文 AI 笔记应用。它把笔记编辑、知识检索和轻量 AI 分析放在同一个安静的工作台里，所有数据默认只保存在浏览器本地。

## 功能

- 创建、编辑、搜索和收藏笔记
- Markdown 实时预览与分栏编辑
- 标签分类、回收站、JSON 备份和 Markdown 导出
- AI 一句话摘要、关键词提取、行动项识别
- 跨笔记语义检索问答与相关知识推荐
- 深浅主题、移动端布局、离线访问
- 纯前端运行，无需服务器、数据库或 API Key
- GitHub Actions 自动发布到 GitHub Pages

> 当前版本内置的是本地智能分析算法，输入内容不会上传。若要接入在线大模型，请在服务端新增代理接口，不要把 API Key 写入前端代码。

## 本地预览

这个项目没有构建步骤和第三方依赖，直接打开 `index.html` 即可。为了测试 PWA 和离线缓存，建议启动一个本地静态服务器：

```powershell
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库。
2. 将本项目除 `README` 部署说明外的所有文件上传到仓库根目录，并推送到 `main` 分支。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
5. 仓库自带的 `.github/workflows/deploy.yml` 会自动构建并发布。
6. 发布完成后，在 **Actions** 或 **Pages** 页面获取公开访问地址。

建议保持静态文件的目录结构不变：

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── assets/
│   └── icon.svg
├── index.html
├── styles.css
├── app.js
├── manifest.webmanifest
├── sw.js
└── .nojekyll
```

## 数据与隐私

- 笔记保存在浏览器 `localStorage` 中。
- 清除浏览器数据会删除未备份的笔记。
- 可在右上角菜单中选择“备份全部笔记”导出 JSON。
- 导入同一个备份时会保留原笔记并添加副本，不会覆盖现有数据。
- AI 分析使用浏览器内置的文本分割、关键词统计和相关性算法。

## 键盘快捷键

| 快捷键 | 功能 |
| --- | --- |
| `N` | 新建笔记 |
| `/` | 聚焦搜索框 |
| `Ctrl/Cmd + S` | 立即保存 |
| `Esc` | 关闭菜单或面板 |

## 自定义

主要颜色位于 `styles.css` 顶部的 `:root` 和 `[data-theme="dark"]` 变量中。示例笔记与智能分析逻辑位于 `app.js`，可以按自己的主题替换内容。

## License

MIT
