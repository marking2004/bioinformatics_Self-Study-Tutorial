---
title: "教学工具"
date: 2026-12-13
draft: false
---

本栏目收录红河学院生物信息学课程组开发的 **9 个单文件网页工具**，覆盖序列处理、核酸分析、引物设计、转录组、基因编辑、蛋白质与 RNA 分析、酶工程等主题。每个工具都是独立的 HTML 文件，**双击即可在浏览器打开，无需安装、无需服务器**；绝大多数计算在本机完成，不上传序列。

工具按字母编号（A / B / F / G / H / I / J / K / O）；字母 C、D、E、L、M、N 尚未开发，P、Q 保留不用。

## 工具一览

| 编号 | 工具 | 版本 | 一句话用途 |
| --- | --- | --- | --- |
| A | 序列处理 | V2.5.0 | 从 FASTA / GenBank / GFF3 的格式识别开始，建立"格式—坐标—链方向"的正确直觉；含批量下载、合并拆分、格式转换、翻译与基因结构图 |
| B | 核酸综合分析 | V1.2.0 | 把一段裸序列转化为候选基因：六框 ORF、GC 与密码子偏好、IUPAC motif 与 PWM、原核基因预测 |
| F | 引物设计与 PCR 模拟 | V1.2.0 | 理解引物怎样决定"扩增哪一段"：双链退火、Tm 三法对照、3′ 端与二级结构风险、产物坐标与简并度 |
| G | 转录组与差异表达演示 | V1.1.0 | 把 count 矩阵变成"哪些基因真的变了"：QC 与归一化、统计检验、火山图 / PCA / 热图、功能富集演示 |
| H | 基因编辑演示 | V1.1.0 | 把 CRISPR-Cas9 的"去哪切、切哪条链、切完会怎样"连成教学链：PAM、spacer、切点与修复后果 |
| I | 蛋白质序列与二级结构分析 | V1.5.0 | 从一条蛋白序列读出理化性质、疏水曲线、二级结构倾向、信号肽与候选表位；明确规则法的能与不能 |
| J | 蛋白质三级结构与 AI 设计演示 | V1.1.0 | 从疏水核心、Cys 配对与电荷排斥理解三级结构，再用可复现的 NNK 突变库动画观察定向进化循环 |
| K | RNA 工具集 | V1.1.0 | RNA 序列处理（转录 / 反向互补 / 组成）、Nussinov 教学折叠与 ncRNA 规则特征打分 |
| O | 蛋白质设计与酶工程综合演示 | V1.0.0 | 把"动力学 → 突变设计 → 对接成药 → 决策卡"放在一条链上；当前实现模块①②，③④为占位 |

每个工具目录内提供三个文件：

- `tool.html` —— Windows 10 及以上版本（顶部为 emoji 标识，显示更美观）；
- `tool-win7.html` —— Windows 7 与老浏览器兼容版（顶部为 SVG 矢量 logo，无 emoji）；
- `theory.html` —— 配套理论背景，中英双语单文件，可在页内切换语言。

两个工具版本功能完全相同，只是顶部 logo 不同，按需取用其一即可。

## 各工具入口

| 工具 | 主版本（Win10+） | 兼容版（Win7） | 理论背景（中英双语） |
| --- | --- | --- | --- |
| A 序列处理 | [打开](tools/a-sequence/tool.html) | [打开](tools/a-sequence/tool-win7.html) | [阅读](tools/a-sequence/theory.html) |
| B 核酸综合分析 | [打开](tools/b-nucleic/tool.html) | [打开](tools/b-nucleic/tool-win7.html) | [阅读](tools/b-nucleic/theory.html) |
| F 引物设计与 PCR 模拟 | [打开](tools/f-primer/tool.html) | [打开](tools/f-primer/tool-win7.html) | [阅读](tools/f-primer/theory.html) |
| G 转录组与差异表达演示 | [打开](tools/g-transcriptomics/tool.html) | [打开](tools/g-transcriptomics/tool-win7.html) | [阅读](tools/g-transcriptomics/theory.html) |
| H 基因编辑演示 | [打开](tools/h-gene-edit/tool.html) | [打开](tools/h-gene-edit/tool-win7.html) | [阅读](tools/h-gene-edit/theory.html) |
| I 蛋白质序列与二级结构分析 | [打开](tools/i-protein/tool.html) | [打开](tools/i-protein/tool-win7.html) | [阅读](tools/i-protein/theory.html) |
| J 蛋白质三级结构与 AI 设计演示 | [打开](tools/j-structure/tool.html) | [打开](tools/j-structure/tool-win7.html) | [阅读](tools/j-structure/theory.html) |
| K RNA 工具集 | [打开](tools/k-rna/tool.html) | [打开](tools/k-rna/tool-win7.html) | [阅读](tools/k-rna/theory.html) |
| O 蛋白质设计与酶工程综合演示 | [打开](tools/o-enzyme/tool.html) | [打开](tools/o-enzyme/tool-win7.html) | [阅读](tools/o-enzyme/theory.html) |

## 使用说明与边界

- **建议浏览器**：Chrome / Edge 新版本；Win7 兼容版可运行于 IE11 及老版浏览器。
- **联网范围**：绝大多数功能为纯本地计算。**工具 I 的"登录号联网取序列"需联网**（UniProt / NCBI，支持跨域读取）；工具内提供的第三方在线服务为超链接，点击后跳转到对方站点运行，本工具不代跑也不回传结果。
- **外部服务链接**：工具中以超链接形式给出 SignalP、TMHMM、AlphaFold、Primer3、RNAfold 等权威服务的入口，需在官方站点运行后自行比对结果。其中 CRISPOR、tRNAscan-SE、RNAfold、CAS-OFFinder 四个链接为 `http` 明文，若浏览器提示不安全，请手动改用其 `https` 地址。
- **教学边界**：本系列为课堂教学演示工具，算法为教学简化版，**不能替代专业软件或深度预测服务**。涉及湿实验的操作（如基因编辑）仅作原理演示，不作实验指导。所有数值应当回到权威工具与实验中复核。
- **署名口径**：红河学院 生物信息学课程组。

如需离线分发整套工具（含中英分版的合并集合版与配套资料），请向课程组索取完整成果包。
