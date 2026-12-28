# 经纬刊库 Journal Atlas

面向经济学研究者的公开期刊信息查询工具。首版重点覆盖用户提供的期刊目录，以及中文经济学 CSSCI 候选清单。

## 本地运行

```bash
npm install
npm run dev
```

生产构建使用 `npm run build`，产物目录是 `dist`。

## 当前功能

- 按中文名、英文名、ISSN 和出版社搜索
- 中文经济学、英文 SSCI 候选和 PDF 目录范围筛选
- 按语种、目录层级和核验状态筛选
- 期刊详情档案
- 费用、审稿周期、个人研判和公开反馈边界说明
- 最多三本期刊并排比较
- Crossref、OpenAlex 和 CSSCI 官方核验入口
- 无登录、无 AI API、无数据库的静态公开版本

## Vercel 发布

这个目录可以作为一个独立 Git 仓库连接到同一个 Vercel 账号。连接完成后，向 `main` 分支执行 `git push` 会自动触发正式部署，其他分支通常生成预览部署。

当前项目不复用旧网站的 `vercel.json`，避免旧 AI 接口、LaTeX 函数和旧路由进入新站。

