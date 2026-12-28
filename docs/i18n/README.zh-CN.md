<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../.github/assets/banner/dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../.github/assets/banner/light.svg">
  <img alt="ntu-learn-ee7204" src="../../.github/assets/banner/light.svg" width="640">
</picture>

<h1>📚 NTULearn EE7204 课程工作区</h1>

<p><b>NTU EE7204 Linear Systems 课程资料归档，附逐页 Markdown 转录、学习摘要和学习指南</b></p>

<p>
  <a href="../../LICENSE"><img alt="License" src="https://img.shields.io/badge/license-MIT%20%2B%20CC%20BY%204.0-blue"></a>
  <a href="https://github.com/luhanghong/ntu-learn-ee7204/releases"><img alt="Release" src="https://img.shields.io/github/v/release/luhanghong/ntu-learn-ee7204"></a>
  <a href="https://luhanghong.github.io/ntu-learn-ee7204/"><img alt="Study guides" src="https://img.shields.io/website?url=https%3A%2F%2Fluhanghong.github.io%2Fntu-learn-ee7204%2F&label=study%20guides"></a>
  <a href="https://github.com/luhanghong/ntu-learn-ee7204/actions/workflows/checks.yml"><img alt="Checks" src="https://github.com/luhanghong/ntu-learn-ee7204/actions/workflows/checks.yml/badge.svg?branch=main"></a>
  <a href="https://www.python.org"><img alt="Python" src="https://img.shields.io/badge/python-3.12-3776AB?logo=python&logoColor=white"></a>
  <a href="https://agents.md"><img alt="AGENTS.md" src="https://img.shields.io/badge/AGENTS.md-ready-24292f"></a>
  <a href="https://www.conventionalcommits.org"><img alt="Conventional Commits" src="https://img.shields.io/badge/Conventional%20Commits-1.0.0-FE5196?logo=conventionalcommits&logoColor=white"></a>
</p>

<p>🌐 <a href="../../README.md">English</a> | <b>简体中文</b></p>

<p><a href="https://luhanghong.github.io/ntu-learn-ee7204/"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../.github/assets/cards/guides-zh-cn-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../.github/assets/cards/guides-zh-cn-light.svg">
  <img alt="打开学习指南：10 章指南、54 道大题训练、3 份计时往年试卷" src="../../.github/assets/cards/guides-zh-cn-light.svg" width="600">
</picture></a></p>

<table>
  <tr>
    <td width="50%"><a href="https://luhanghong.github.io/ntu-learn-ee7204/chapters/chapter-04-stability.html#pole-widget"><img alt="极点对向右越过虚轴，响应从衰减变为等幅振荡，再变为发散" src="../../.github/assets/demos/poles.gif"></a></td>
    <td width="50%"><a href="https://luhanghong.github.io/ntu-learn-ee7204/exam-prep/exam-trainer.html#p=l05-ex5-11&s=s6"><img alt="碗面上的轨迹：单位圆内的滑向平衡点，圆外的逃逸" src="../../.github/assets/demos/attraction.gif"></a></td>
  </tr>
  <tr>
    <td align="center"><b>移动极点</b>，看稳定性如何变化</td>
    <td align="center"><b>转动碗面</b>，看清吸引域</td>
  </tr>
</table>

<p><sub>两张图在网站上都可以操作，点击即可试试。</sub></p>

</div>

南洋理工大学（NTU）EE7204 Linear Systems 课程的学生学习归档，包含课程资料、其结构化 Markdown 转录，以及自行编写的学习指南。每份课程 PDF 旁都有一份可搜索的逐页转录，版式和图示仍以 PDF 为准。

> [!IMPORTANT]
> NTU 及各作者保留课程资料的全部权利，课程资料**不属于**开源内容。只有代码和原创文字以开放许可发布，具体划分见 [NOTICE.md](../../NOTICE.md)。本项目为非官方项目，与 NTU 无隶属关系，也未获其背书。

## ✨ 亮点

- 📄 **逐页转录**：每份 PDF 都有同名 `.md` 文件，数学公式用 LaTeX 书写，图示以文字描述。
- 🗂️ **按章节整理**：讲义按章节放在 `01-lecture-notes/` 下，每章附一份学习摘要。
- ⚡ **学习指南**：`06-study-guides/` 下有用于备考的交互式 HTML 速览指南。
- 🧭 **课程索引**：每门课程的 `00-index/` 存放课程地图、关键课程信息和源文件哈希。

<table>
  <tr>
    <td width="33%"><a href="https://luhanghong.github.io/ntu-learn-ee7204/chapters/chapter-05-controllability-and-observability.html#pbh"><img alt="PBH 能控性与能观性判据的五个步骤" src="../../.github/assets/screenshots/chapter.png"></a></td>
    <td width="33%"><a href="https://luhanghong.github.io/ntu-learn-ee7204/exam-prep/exam-trainer.html#p=l05-ex5-11"><img alt="一道稳定性题目的六步解题逻辑，必须掌握的步骤用黄框标出" src="../../.github/assets/screenshots/map.png"></a></td>
    <td width="33%"><a href="https://luhanghong.github.io/ntu-learn-ee7204/"><img alt="第 1 到 6 章的卡片，每张标有期末考查等级" src="../../.github/assets/screenshots/home.png"></a></td>
  </tr>
  <tr>
    <td align="center">每类题型的<b>解题套路</b></td>
    <td align="center">训练页里的<b>解题逻辑图</b></td>
    <td align="center"><b>每章一页</b>，标明考查等级</td>
  </tr>
</table>

## 🎓 课程

| 课程 | 入口 |
|---|---|
| 26S1 EE7204 - Linear Systems | [课程 README](../../course-materials/README.md) |

课程分为两部分。第一部分（Part I）由 EEE 学院的 Xie Lihua 教授讲授，已归档其讲义（第 1 至 6 章，第 1 至 7 讲，含第 4a 讲）、NTULearn 上的四个阅读材料文件夹（Laplace Transform、State-space approach、modeling、simple notes on linear algebra）以及课后作业 Assignment 1。第二部分（Part II）由 EEE 学院的 Su Rong 教授讲授，已归档其讲义（第 7 至 10 章）以及课后作业 Assignment 2。每章都附学习摘要。测验和辅导课资料尚未归档。课程的 [Course Content 地图](../../course-materials/00-index/course-content.md) 记录每一项的状态。

## 🚀 快速开始

> [!NOTE]
> 学习指南只需要浏览器。

在线阅读：<https://luhanghong.github.io/ntu-learn-ee7204/>。也可以保留一份离线副本：

1. 克隆仓库（在 Windows 上，`core.longpaths` 可避免文件名过长导致的错误）：

   ```sh
   git clone -c core.longpaths=true https://github.com/luhanghong/ntu-learn-ee7204.git
   ```

2. 在浏览器中打开学习指南：`course-materials/06-study-guides/index.html`。

<details>
<summary>添加新资料用到的工具</summary>

这些工具需要 conda。创建并激活环境，其中包含 Python 3.12、poppler 和 pypdf：

```sh
conda env create -f environment.yml
conda activate ntu-learn-ee7204_env_py312
```

渲染一页用于转录：

```sh
pdftoppm -r 150 -png -f N -l N <source.pdf> <scratch-prefix>
```

导出 PDF 内嵌文本层作为阅读辅助（不是最终转录）：

```sh
python scripts/materials/extract_text_pdf_to_md.py <source.pdf> <output.md> --course "<course>" --content-item "<item title>" [--course-part "<part> (<lecturer>)"] [--term-note "<note>"] [--slides]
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
| `scripts/` | PDF 文本层提取脚本、字幕工具、网站构建脚本、README 配图录制脚本，以及 CI 运行的检查 |

## 📖 文档

| 文档 | 内容 |
|---|---|
| [docs/pdf-transcription.md](../../docs/pdf-transcription.md) | 转录格式和流程 |
| [学习指南 README](../../course-materials/06-study-guides/README.md) | 学习指南的进度和约定 |
| [AGENTS.md](../../AGENTS.md) | 面向 AI 代理的命令和目录规则 |
| [CONTRIBUTING.zh-CN.md](CONTRIBUTING.zh-CN.md) | 如何报告错误和提交修正，以及检查和发版 |
| [NOTICE.md](../../NOTICE.md) | 课程资料的权利归属和其余内容的许可 |

## 🤝 参与贡献

欢迎报告和修正错误；不接受外部提交的新课程资料。详见 [CONTRIBUTING.zh-CN.md](CONTRIBUTING.zh-CN.md)。

## 🙏 致谢

- [AGENTS.md](https://agents.md)：本仓库采用的代理指令开放格式。
- [Conventional Commits](https://www.conventionalcommits.org)：提交信息采用的格式。

## ⚖️ 法律信息

- **许可**：代码采用 [MIT](../../LICENSE)，原创文字采用 [CC BY 4.0](../../LICENSES/CC-BY-4.0.txt)。
- **课程资料**：NTU 及各作者保留全部权利，见 [NOTICE.md](../../NOTICE.md)。
- **行为准则**：[Contributor Covenant 3.0](../../CODE_OF_CONDUCT.md)
- **安全**：请按 [SECURITY.md](../../SECURITY.md) 私下报告问题
<!-- - Terms of Service: [TERMS.md](../../TERMS.md) (hosted services only) -->

## ⭐ 星标历史

<a href="https://www.star-history.com/#luhanghong/ntu-learn-ee7204&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=luhanghong/ntu-learn-ee7204&type=Date&theme=dark">
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=luhanghong/ntu-learn-ee7204&type=Date">
    <img alt="星标历史图" src="https://api.star-history.com/svg?repos=luhanghong/ntu-learn-ee7204&type=Date" width="600">
  </picture>
</a>
