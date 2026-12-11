# 贡献指南

<p><a href="../../CONTRIBUTING.md">English</a> | <b>简体中文</b></p>

这是一个私有的单人维护课程资料归档，不接受外部贡献。本指南记录维护者添加和修改资料的方式，让每次改动都遵循同一套规则。

所有有访问权限的人都遵守[行为准则](../../CODE_OF_CONDUCT.md)。安全问题请按 [SECURITY.md](../../SECURITY.md) 所述报告，切勿在 issue 中写出细节。

## 参与方式

- **报告问题**：有访问权限的协作者可以为错误的转录、失效的链接或学习指南的缺陷开 issue，请写明文件以及页码或章节。
- **拉取请求**：不接受来自仓库外部的拉取请求。

## 开发环境

1. 创建并激活环境：`conda env create -f environment.yml`，然后 `conda activate ntu-learn-ee7204_env_py312`。
2. 启用提交模板：`git config commit.template .gitmessage`。

渲染页面和导出 PDF 文本层的命令见 `AGENTS.md`（Commands）。

## 工作流程

1. 把从 NTULearn 下载的原始文件放进 `tmp/inbox/`（已被 git 忽略）。
2. 按 `AGENTS.md`（Content layout）把每一项归入 `course-materials/`。
3. 按 [docs/pdf-transcription.md](../../docs/pdf-transcription.md) 添加结构化转录；讲义章节还要添加学习摘要。
4. 更新该课程的 `00-index/` 文件。
5. 在 `main` 上提交：本仓库采用 `trunk-solo` 工作流，分支可选；使用分支时，按 `.gitmessage` 中的分支命名方案 B（`<type>/<scope>/<short-desc>`）命名。提交信息使用 `.gitmessage` 的格式 `<type>(<scope>): <subject>`，每次提交只含一个逻辑改动。

## 改动规则

- **不得转发**：课程资料仅供已注册学生本人学习使用，切勿公开。
- **产出物**：代码、注释和仓库内文档使用英文，且只用 ASCII 字符。例外是 README 和 CONTRIBUTING 文件及其译文，以及学习指南页面，它们可以包含中文和 emoji。
- **命名**：文件和文件夹名使用小写 ASCII kebab-case；在 `00-index/source-manifest.md` 中记录每份 PDF 的原始文件名和 SHA-256。
- **转录**：每份 PDF 旁都有同名 `.md` 转录，并已对照渲染出的页面逐页核对。
- **文档随改动更新**：改动让某份文档不再准确时，在同一次提交中修正它，包括 `README.md` 和 `docs/i18n/` 中的每份译文。

## 提交前检查

- [ ] 每份新 PDF 都有转录，其哈希已记入 `00-index/source-manifest.md`。
- [ ] `00-index/course-content.md` 反映了新的状态。
- [ ] 允许范围之外没有非 ASCII 文本：`LC_ALL=C git grep -nI '[^[:print:][:space:]]' -- . ':!README.md' ':!CONTRIBUTING.md' ':!docs/i18n' ':!course-materials'` 没有输出。
- [ ] README 和 CONTRIBUTING 文件与其译文一致。
- [ ] 提交信息符合 `.gitmessage`。

## 许可

本仓库的所有内容均适用其[保留所有权利](../../LICENSE)条款；课程资料仅供已注册学生本人学习使用。
