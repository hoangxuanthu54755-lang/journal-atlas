# 首轮调研记录

## PDF 清单

`期刊目录.pdf` 是一份湖南大学经济与贸易学院学术刊物目录。文件未提供 ISSN、DOI、出版社、费用或审稿周期字段，因此这些字段不能从 PDF 推断。

已发现以下需要后续人工核验的条目问题。

- `Journal of Mathematical Economics` 在 PDF 中出现于 A2 和 A3 两个层级
- `Economic Geograohy` 可能是 `Economic Geography` 的拼写问题
- `Decision Science` 可能需要核对官方刊名 `Decision Sciences`
- `Oxford Economics Papers` 可能需要核对官方刊名 `Oxford Economic Papers`
- `Ecological economics`、`Journal of business ethics` 存在大小写疑点
- IEEE 条目原文的标点和完整刊名需要回到官方页面核对

本站首版保留目录原文，后续应增加 `canonical_name` 和 `name_variant_note` 字段，避免静默改写来源。

## 数据来源入口

- Crossref REST API  <https://api.crossref.org/>
- Crossref REST 文档  <https://www.crossref.org/documentation/retrieve-metadata/rest-api/>
- OpenAlex API  <https://docs.openalex.org/api-entities/works>
- OpenAlex 数据快照  <https://docs.openalex.org/download-all-data/openalex-snapshot>
- DOAJ API  <https://doaj.org/api/v4/docs>
- Unpaywall API  <https://unpaywall.org/products/api>
- CSSCI 官方入口  <http://cssci.nju.edu.cn>

## 证据等级

`目录记录` 表示只来自用户 PDF。`重点核验` 表示已经补充了出版社、ISSN 或官方入口等字段，但仍然不代表完整的索引核验。`CSSCI候选` 表示名称候选，需要按具体年度官方目录确认。

