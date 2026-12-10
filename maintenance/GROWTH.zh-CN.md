# LOST FRAME 开源维护与增长

执行起点为 2026-12-11（上海）。维护人是仓库所有者。先让用户完成一次真实任务，再看哪些问题值得长期维护。

## 为什么先做这两个工具

Blender 用户已经具体问过，怎样从不连续的渲染结果里找出遗漏帧，并把序列按原位置交给剪辑。现有工具也覆盖缺帧甚至深度解码。Frame Ledger 的首版集中在可复现的补渲交接：显式首尾帧、零字节分类、浏览器本地检查、Blender 范围和可脚本读取的退出码。[用户问题](https://blender.stackexchange.com/questions/75122/rendering-only-missing-frames-on-animation) · [已有同类产品](https://flaviocopes.com/apps/image-sequence-checker/)

不同视频模型和适配器接收的引导信号各异。LTX-Video 文档分别列出深度、姿态、边缘控制。Shot Check 将“这个控制是否可交付”做成可验证的小实验，用两份模拟能力清单演示交接。真实团队采用率、真实供应方符合度和节省的成本需要另外测量。[LTX-Video 控制模型](https://github.com/Lightricks/LTX-Video#control-models) · [本项目的控制架构](https://github.com/yct8964-web/control-layer-for-generative-filmmaking/blob/main/docs/ARCHITECTURE_EN.md)

## 高 Star 项目观察

Star 为 2026-12-11 上海时间经 GitHub API 读取的公开计数。

| 项目 | Star | 产品与上手设计 | 社区做法与本项目的应用 |
| --- | ---: | --- | --- |
| [p5.js](https://github.com/processing/p5.js) | 24,519 | 把创意编程变成打开网页就能看见的结果，示例按创作问题组织。 | 贡献渠道覆盖示例、文档与翻译。两个 LOST FRAME 工具均提供在线例子和中文入口。[示例库](https://p5js.org/examples/) |
| [PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | 5,804 | 把镜头切分做成可复用的 CLI 与库，用户能将结构化结果交给剪辑工作流。 | 支持页要求复现步骤和实际输入。Frame Ledger 的反馈模板收集文件名格式、范围和期望结果。[贡献指南](https://www.scenedetect.com/supporting/) |
| [BlenderProc](https://github.com/DLR-RM/BlenderProc) | 3,849 | 从一个可运行的 Blender 脚本起步，再按摄影机、材质等任务查例子。 | 把示例、变更记录和贡献入口放在一起。Frame Ledger 随仓库交付原创场景和前后报告。[示例目录](https://github.com/DLR-RM/BlenderProc/tree/main/examples) |
| [OpenTimelineIO](https://github.com/AcademySoftwareFoundation/OpenTimelineIO) | 2,151 | 用稳定的时间线模型连接剪辑系统，文件格式适配器有单独边界。 | 核心与插件分别维护，适配能力有明确归属。Shot Check 将镜头意图与能力清单分开，预检结果可作为回归用例。[项目说明](https://github.com/AcademySoftwareFoundation/OpenTimelineIO#readme) |

## 首月行动

| 时间（上海） | 维护动作 | 留下什么证据 |
| --- | --- | --- |
| 12/11–12/17 | 从干净检出按中英指南各跑一次。用匿名文件名重现第一条有效反馈。 | 修正指南或提交夹具，记录复现命令与失败条件。 |
| 12/18–12/24 | 整理一例 Blender 用户实际使用的命名格式。若有公开征集同类工具的讨论，准备一段带实测输出的回答，由维护人择机发布。 | 支持的格式进入测试；暂时缺乏真实案例时，保留为待验证需求。 |
| 12/25–12/31 | 汇总 Issues 和 PR，按独立报告人数与能否复现排序。若出现镜头能力差异，记录适配器、版本、证据和所用控制。 | 一个可执行回归用例或带依据的暂缓决定。 |
| 01/01–01/10 | 对比四期快照。用一个全新的虚构序列分别衡量人工找帧和 CLI 找帧的用时。 | 报告原始用时、步骤和样本数。已修复用户可见问题且 CI 通过时再发版本。 |

## 每周维护

每周一 02:17 UTC（上海 10:17）由 GitHub Actions 读取三个明确列出的公开仓库。记录 Star、Fork、开放及关闭 Issue、开放 PR，附最近七天更新的 Issue/PR 链接和会话评论数，每仓每种至多 20 条。Issue 与 PR 单独统计。快照时间以 UTC 为准，同日相同数据重复采集只保留一份。历史快照写入独立的 `metrics` 分支。[工作流](https://github.com/yct8964-web/yct8964-web/actions/workflows/metrics.yml) · [最新数据](https://github.com/yct8964-web/yct8964-web/blob/metrics/latest.json) · [历史](https://github.com/yct8964-web/yct8964-web/tree/metrics/history)

维护人每周打开新增或更新的反馈，先复现，再标明“已复现 / 需要样例 / 已修复”。只有独立用户主动报告的使用案例才计入采用证据。表中 Star 与 Fork 均为平台原始计数，不能推出独立用户数或实际生产使用率。若四周内零反馈仍然成立，就保留零值，在下期记录一次真实可用性访谈或自行复验的具体结果。

需要补采时，在工作流页运行 **Run workflow**。本机可在已登录 GitHub CLI 的环境中运行 `node maintenance/snapshot.mjs ./observation`，再查看生成的 `latest.json`。如 GitHub 因仓库不活跃暂停定时工作流，维护人可在 Actions 页面重新启用。
