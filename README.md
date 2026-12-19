# 化妆品成分研究数据库

微信小程序，支持成分搜索、三级研究方向筛选、应用阶段筛选、分页及分子档案。

## 本地预览

使用微信开发者工具导入当前项目目录，选择现有 AppID，点击编译。默认使用内置数据，无需开通云开发即可浏览。初始数据包含 30 个成分文献初审档案；化学标识、INCI 名称、功效、产品等仍需要人工复核。空字段显示暂无数据。

## 云开发部署

1. 在微信开发者工具中创建云开发环境。
2. 创建文档集合 `ingredients` 和 `categories`，普通小程序用户不可直接写入，也无需直接读取集合。查询由云函数执行。
3. 将 `data/ingredients.jsonl` 和 `data/categories.jsonl` 分别导入对应集合（JSON Lines，每行一个对象）。使用记录的 `_id` 管理更新和去重。
4. 在 `cloudfunctions/queryDatabase` 上选择上传并部署（云端安装依赖）。
5. 将环境 ID 写入 `miniprogram/data/config.ts` 的 `cloudEnvironment`，重新编译。
6. 在控制台维护资料。数据量增大后按查询表现配置 `filterKeys` 和排序字段的索引。

云函数只提供三个读取操作：分类目录、成分列表及单个成分详情。普通用户不能透过查询接口修改数据。

## 批量维护

以 `data/*.jsonl` 为导入格式。每条分子记录包含独立 ID、中文/英文/INCI 名称、别名、CAS、分子式、化学属性、功效、机制、递送、应用阶段、产品、分类和来源。分类由赛道、一级方向和二级方向组成。同一分子可以有多个分类。

可直接导出 Excel 可读的 CSV（嵌套字段使用 JSON），编辑并另存为 UTF-8 CSV 后导入。导入会替换本地成分数据，请使用包含完整成分档案的表格。

```bash
python3 scripts/ingredient_csv.py export ingredients.csv
python3 scripts/ingredient_csv.py import ingredients.csv
```

直接编辑 JSON Lines 后执行：

```bash
python3 scripts/prepare_data.py
```

脚本检查重复 ID 和分类关系，根据资料生成检索字段并更新小程序本地数据。再将更新的 JSON Lines 导入云端，按 ID 更新，避免生成重复文档。源链接可在详情页点击复制。检索入口不等同于已核实文献；具体功效及产品需要原始证据。


## 界面摄影素材

- YXA 品牌标识：[YXA 官网](https://www.yxa.com/)。

- 首页护肤侧脸照片：Pavel Danilyuk，[Pexels](https://www.pexels.com/photo/person-woman-hand-face-6417954/)。
- 首页肌肤与精华液特写：Pırıl Şahin，[Pexels](https://www.pexels.com/photo/close-up-of-woman-applying-face-serum-29752560/)。
- 实验室精华液视觉：AI 生成的原创摄影风格素材。

真人照片按 [Pexels 许可](https://www.pexels.com/license/) 使用，作为护肤场景插图。
