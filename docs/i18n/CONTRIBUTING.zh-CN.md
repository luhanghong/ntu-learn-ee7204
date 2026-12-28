# 贡献指南

<p><a href="../../CONTRIBUTING.md">English</a> | <b>简体中文</b></p>

这是一个单人维护的课程资料归档，欢迎报告和修正错误。本指南记录添加和修改资料的方式，让每次改动都遵循同一套规则。

所有参与者都遵守[行为准则](../../CODE_OF_CONDUCT.md)。安全问题请按 [SECURITY.md](../../SECURITY.md) 所述报告，切勿在公开 issue 中报告。

## 参与方式

- **报告问题**：可以为错误的转录、失效的链接或学习指南的缺陷开 issue，请写明文件以及页码或章节。
- **发送拉取请求**：欢迎修正转录、学习指南、脚本和文档。较大的改动请先开 issue。
- **课程资料**：请勿提交新的课程资料，也不要提交仍在进行中的作业的解答。只有维护者会添加课程资料，已收录的种类见 [NOTICE.md](../../NOTICE.md)。

## 开发环境

创建并激活环境：`conda env create -f environment.yml`，然后 `conda activate ntu-learn-ee7204_env_py312`。

渲染页面和导出 PDF 文本层的命令见 `AGENTS.md`（Commands）。

检查只需要 Python 3 和 Node.js，不需要 conda 环境：

```sh
python scripts/checks/check_repo.py
node scripts/checks/check_math.js
node scripts/checks/check_trainer.js
python scripts/readme/build_readme_cards.py --check
```

CI 还会用学习指南构建网站，并在 Chrome 中打开每个页面。如需自己运行，见 `AGENTS.md`（Commands）。

## 工作流程

本仓库采用 GitHub flow：对 `main` 的每次改动都通过拉取请求进行，维护者也不例外。

1. fork 本仓库；如有写权限，则在仓库内新建分支。分支按 [Conventional Branch](https://conventionalbranch.org/) 命名，例如 `bugfix/ch05-rank-test` 或 `feature/chapter-11`。
2. 每次提交只含一个逻辑改动，提交信息采用 [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) 格式 `<type>(<scope>): <subject>`。
3. 向 `main` 发起拉取请求，标题使用同样的格式。说明改了什么、为什么改，并链接它解决的 issue。
4. `checks` 任务必须通过，且分支已与 `main` 同步。随后以 merge commit 合并，分支上的提交会原样进入 `main`。

## 添加课程资料

供维护者使用：

1. 把从 NTULearn 下载的原始文件放进 `tmp/inbox/`（已被 git 忽略）。
2. 按 `AGENTS.md`（Content layout）把每一项归入 `course-materials/`。
3. 按 [docs/pdf-transcription.md](../../docs/pdf-transcription.md) 添加结构化转录；讲义章节还要添加学习摘要。
4. 更新该课程的 `00-index/` 文件。

## 发版

每个版本标记一个里程碑，标签为 `vX.Y.Z`。第一个版本是 v1.0.0，在学习指南网站上线后发布。此后，主版本表示仓库结构调整，次版本表示新增章节或功能，修订版本汇集内容修正。发布说明会列出改动。

## 改动规则

- **权利**：NTU 及各作者保留课程资料的全部权利。`main` 上的内容都是公开的，因此提交 [NOTICE.md](../../NOTICE.md) 尚未列出的资料类型前请先询问维护者，并保持该文件准确。
- **产出物**：代码、注释和仓库内文档使用英文，且只用 ASCII 字符。例外是 README 和 CONTRIBUTING 文件及其译文，以及学习指南页面，它们可以包含中文和 emoji。
- **命名**：文件和文件夹名使用小写 ASCII kebab-case；在 `00-index/source-manifest.md` 中记录每份 PDF 的原始文件名和 SHA-256。
- **转录**：每份 PDF 旁都有同名 `.md` 转录，并已对照渲染出的页面逐页核对。
- **文档随改动更新**：改动让某份文档不再准确时，在同一个拉取请求中修正它，包括 `README.md` 和 `docs/i18n/` 中的每份译文。

## 发起拉取请求前的检查

- [ ] 每份新 PDF 都有转录，其哈希已记入 `00-index/source-manifest.md`。
- [ ] `00-index/course-content.md` 反映了新的状态。
- [ ] [开发环境](#开发环境)一节列出的四项检查都输出 `PASS`。
- [ ] README 和 CONTRIBUTING 文件与其译文一致。
- [ ] 拉取请求的标题和每条提交信息都符合 Conventional Commits。

## 许可

贡献按其所改部分的许可接受：代码采用 [MIT](../../LICENSE)，原创文字采用 [CC BY 4.0](../../LICENSES/CC-BY-4.0.txt)。修正转录不会使你获得课程资料的任何权利，见 [NOTICE.md](../../NOTICE.md)。
