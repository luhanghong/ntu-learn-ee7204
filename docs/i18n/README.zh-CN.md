<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../.github/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../.github/assets/banner-light.svg">
  <img alt="ntu-learn-ee7204" src="../../.github/assets/banner-light.svg" width="640">
</picture>

<h1>📚 NTULearn EE7204 课程工作区</h1>

<p><b>EE7204 课程资料的私有归档，附逐页 Markdown 转录、学习摘要和学习指南</b></p>

<p>
  <a href="../../LICENSE"><img alt="License" src="https://img.shields.io/badge/license-Proprietary-red"></a>
  <a href="https://www.python.org"><img alt="Python" src="https://img.shields.io/badge/python-3.12-3776AB?logo=python&logoColor=white"></a>
  <a href="https://agents.md"><img alt="AGENTS.md" src="https://img.shields.io/badge/AGENTS.md-ready-24292f"></a>
  <a href="https://agentskills.io"><img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-open%20format-8250df"></a>
</p>

<p>🌐 <a href="../../README.md">English</a> | <b>简体中文</b></p>

</div>

用于收集 EE7204 课程资料、生成结构化 Markdown 转录并整理后续学习笔记的本地工作区。每份课程 PDF 旁都有一份可搜索的逐页转录，版式和图示仍以 PDF 为准。

> [!IMPORTANT]
> 课程资料仅供已注册学生本人学习使用，切勿转发或公开。

## ✨ 亮点

- 📄 **逐页转录**：每份 PDF 都有同名 `.md` 文件，数学公式用 LaTeX 书写，图示以文字描述。
- 🗂️ **按章节整理**：讲义按章节放在 `01-lecture-notes/` 下，每章附一份学习摘要。
- ⚡ **学习指南**：`06-study-guides/` 下有用于备考的交互式 HTML 速览指南。
- 🧭 **课程索引**：每门课程的 `00-index/` 存放课程地图、关键课程信息和源文件哈希。

## 🎓 课程

| 课程 | 入口 |
|---|---|
| 26S1 EE7204 - Linear Systems | [课程 README](../../course-materials/README.md) |

课程分为两部分。第一部分（Part I）由 EEE 学院的 Xie Lihua 教授讲授，已归档其讲义（第 1 至 6 章，第 1 至 7 讲，含第 4a 讲）、NTULearn 上的四个阅读材料文件夹（Laplace Transform、State-space approach、modeling、simple notes on linear algebra）以及课后作业 Assignment 1。第二部分（Part II）由 EEE 学院的 Su Rong 教授讲授，已归档其讲义（第 7 至 10 章）以及课后作业 Assignment 2。每章都附学习摘要。测验和辅导课资料尚未归档。课程的 [Course Content 地图](../../course-materials/00-index/course-content.md) 记录每一项的状态。

## 🚀 快速开始

> [!NOTE]
> 需要 conda。环境会安装 Python 3.12、poppler 和 pypdf。

1. 创建并激活环境：

   ```sh
   conda env create -f environment.yml
   conda activate ntu-learn-ee7204_env_py312
   ```

2. 在浏览器中打开学习指南：`course-materials/06-study-guides/index.html`。

<details>
<summary>添加新资料用到的工具</summary>

渲染一页用于转录：

```sh
pdftoppm -r 150 -png -f N -l N <source.pdf> <scratch-prefix>
```

导出 PDF 内嵌文本层作为阅读辅助（不是最终转录）：

```sh
python scripts/extract_text_pdf_to_md.py <source.pdf> <output.md> --course "<course>" --content-item "<item title>" [--course-part "<part> (<lecturer>)"] [--term-note "<note>"] [--slides]
```

完整流程见 [docs/pdf-transcription.md](../../docs/pdf-transcription.md)。

</details>

## 🗂️ 项目结构

| 路径 | 内容 |
|---|---|
| `course-materials/00-index/` | 课程地图、关键课程信息和源 PDF 哈希 |
| `course-materials/01-lecture-notes/` | 按章节整理的讲义 PDF、其转录，以及每章的学习摘要 |
| `course-materials/02-lecture-recordings/` | 每周课堂录像的文字版：字幕文件、校正讲稿、屏幕记录、学习摘要 |
| `course-materials/03-reading-materials/` | 阅读材料 PDF 及其转录 |
| `course-materials/04-assignments/` | 作业 PDF 及其转录 |
| `course-materials/05-past-exam-papers/` | 往年期末试卷及其转录 |
| `course-materials/06-study-guides/` | 交互式 HTML 速览指南 |
| `docs/` | 转录与课堂录像处理流程文档（课程 PDF 从不放在这里） |
| `scripts/` | PDF 文本层提取脚本和字幕切分脚本 |

## 📖 文档

| 文档 | 内容 |
|---|---|
| [docs/pdf-transcription.md](../../docs/pdf-transcription.md) | 转录格式和流程 |
| [学习指南 README](../../course-materials/06-study-guides/README.md) | 学习指南的进度和约定 |
| [AGENTS.md](../../AGENTS.md) | 面向 AI 代理的命令和目录规则 |
| [.gitmessage](../../.gitmessage) | 提交和分支约定 |

## 🤝 参与贡献

这是一个私有的单人维护归档，不接受外部贡献。维护者的工作流程见 [CONTRIBUTING.zh-CN.md](CONTRIBUTING.zh-CN.md)。

## 🔗 资源

- [AGENTS.md](https://agents.md)：本仓库采用的代理指令开放格式。
- [Agent Skills](https://agentskills.io)：`.agents/skills/` 中技能所用的开放格式。
- [Conventional Commits](https://www.conventionalcommits.org)：`.gitmessage` 提交格式的基础。

## ⚖️ 法律信息

- **许可**：[保留所有权利](../../LICENSE)。课程资料仅供已注册学生本人学习使用，切勿转发或公开。
- **行为准则**：[Contributor Covenant 3.0](../../CODE_OF_CONDUCT.md)
- **安全**：请按 [SECURITY.md](../../SECURITY.md) 私下报告问题
<!-- - Terms of Service: [TERMS.md](../../TERMS.md) (hosted services only) -->
