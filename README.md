# 地图白模制作工作流

在平台上选择已有地图规划中的地块，创建白模工单。原有设计要求照常写，在「本次额外要求」末尾粘贴下面一段。

```text
请依据当前工单已有的地图规划和本次设计要求制作白模。请读取并遵循以下工作流，在本单目录校验脚本、复核约束、逐栋建单、生成并检查候选。保留原工单、地形、底模和导出器。按平台原有授权交付，列出未决项和真实导出状态。未经授权不要上传工单或调用付费接口。
https://raw.githubusercontent.com/wanghezhenwanghezhen/map-production-workflow/v1.0.0/CODEX.md
```

平台把当前地块、原要求和场地配方交给 Codex。Codex 按 [CODEX.md](CODEX.md) 判断缺项并安排体量，调用两份经过 SHA-256 校验的独立脚本。白模通过约束检查后，宿主按原机制装载候选、导出及回传。单个链接用于读取指引，平台仍需提供可读写的工单目录、执行 Node.js 22.13+ 的权限，以及联网取用或离线预置文件的能力。

| 环节 | 负责内容 | 交接文件 |
| --- | --- | --- |
| 现有工单 | 提供地块身份、边界、朝向、邻接、地形与任务要求 | `job.json`、`output/recipe.json` |
| 本工作流与任务执行者 | 判断分类及依据，复核硬条件，编排主体与连桥，记录人工复查项 | `review.json`、`design.json` |
| [地图数据导入 1.2.0](https://github.com/wanghezhenwanghezhen/map-data-import/releases/tag/v1.2.0) | 绑定地块、楼栋、构件和证据，生成初步白模制作单 | `source.json`、`sheets.json` |
| [白模分析 1.2.0](https://github.com/wanghezhenwanghezhen/map-white-model/releases/tag/v1.2.0) | 验证栋数、高度、退距、连桥、场地和朝向，生成宿主候选 | `output/model.mjs`、`output/manifest.json` |
| 宿主与审核人 | 复核人工项、正式导出、检查平台回执 | 实际 GLB 与工单状态 |

## 可选的离线用法

下载 [Skill 压缩包](https://github.com/wanghezhenwanghezhen/map-production-workflow/releases/tag/v1.0.0)，按 [tools.json](tools.json) 把两份 mjs 存在同一个目录。在工单根目录运行以下命令，将路径替换为实际路径。校验通过才会将脚本写到本单的 `.map-tools`。向 Codex 指明解压目录里的 `SKILL.md` 或 `CODEX.md` 即可，无需全局安装。允许访问 GitHub 时可省去 `--from`。准备命令只下载或核对工具，不读取工单。

```sh
node <工作流目录>/scripts/prepare.mjs --from <离线脚本目录>
```

也可按标准 Codex Skill 目录方式使用 [SKILL.md](SKILL.md)。自动提取只覆盖常见表达，先对照原文审查，超出几何支持范围的曲面、斜桥与不规则红线须单独复核。[逐栋分类](references/classification.md)和[资料取证](references/research.md)按需执行。付费研究需要完整导入包、已授权的服务端配置及外发许可。完整两包支持[分阶段制作单与独立分析](references/sheets.md)。工具不会自行登录、提交或修改平台。

## 许可

本仓以 [Apache License 2.0](LICENSE) 发布。平台工单、用户资料和外部服务均受各自条款约束。
