---
title: "Teaching Tools"
date: 2026-12-13
draft: false
---

This page collects **9 single-file web tools** developed by the Bioinformatics Course Group at Honghe University, covering sequence processing, nucleic acid analysis, primer design, transcriptomics, gene editing, protein and RNA analysis, and enzyme engineering. Each tool is a standalone HTML file that **opens by double-clicking in a browser — no installation, no server**. Most computations run locally and do not upload your sequences.

Tools are labelled by letter (A / B / F / G / H / I / J / K / O). Letters C, D, E, L, M and N are not yet developed; P and Q are reserved.

## Tool overview

| ID | Tool | Version | In one sentence |
| --- | --- | --- | --- |
| A | Sequence Processing | V2.5.0 | Start with FASTA / GenBank / GFF3 format recognition and build a correct intuition for format, coordinates and strand; includes batch download, merge/split, conversion, translation and gene-structure plots |
| B | Nucleic Acid Analysis | V1.2.0 | Turn a naked sequence into candidate genes: six-frame ORFs, GC and codon bias, IUPAC motifs and PWMs, prokaryotic gene prediction |
| F | Primer Design & PCR Simulation | V1.2.0 | Understand how primers decide "which fragment is amplified": annealing, three Tm methods, 3′ end and structure risks, product coordinates and degeneracy |
| G | Transcriptomics & Differential Expression | V1.1.0 | Turn a count matrix into "which genes really changed": QC and normalisation, statistical testing, volcano / PCA / heatmap, and enrichment demos |
| H | Gene Editing Demo | V1.1.0 | A teaching chain for CRISPR-Cas9: where it cuts, which strand is targeted and what happens after repair — PAM, spacer, cut site and consequences |
| I | Protein Sequence & Secondary Structure | V1.5.0 | Read physicochemical properties, hydropathy, secondary-structure tendency, signal peptide and candidate epitopes from one sequence, with the limits of rule-based methods made explicit |
| J | Protein Tertiary Structure & AI Design | V1.1.0 | Understand tertiary-structure clues (hydrophobic core, Cys pairing, charge clashes), then watch a reproducible NNK library animation of the mutate-select-amplify loop |
| K | RNA Toolkit | V1.1.0 | RNA sequence handling (transcription / reverse complement / composition), the Nussinov teaching algorithm, and rule-based ncRNA feature checks |
| O | Protein Design & Enzyme Engineering | V1.0.0 | Kinetics → mutant design → docking → decision card on one chain; modules 1 and 2 are implemented, 3 and 4 are placeholders |

Each tool directory contains three files:

- `tool.html` — Windows 10+ edition (emoji logo, better appearance);
- `tool-win7.html` — Windows 7 / legacy-browser edition (SVG logo, no emoji);
- `theory.html` — companion theory background, a bilingual single file with an in-page language switch.

The two tool editions are functionally identical; only the header logo differs. Use whichever suits your system.

## Tool links

| Tool | Main (Win10+) | Compat (Win7) | Theory (bilingual) |
| --- | --- | --- | --- |
| A Sequence Processing | [Open](../tools/a-sequence/tool.html) | [Open](../tools/a-sequence/tool-win7.html) | [Read](../tools/a-sequence/theory.html) |
| B Nucleic Acid Analysis | [Open](../tools/b-nucleic/tool.html) | [Open](../tools/b-nucleic/tool-win7.html) | [Read](../tools/b-nucleic/theory.html) |
| F Primer Design & PCR | [Open](../tools/f-primer/tool.html) | [Open](../tools/f-primer/tool-win7.html) | [Read](../tools/f-primer/theory.html) |
| G Transcriptomics & DE | [Open](../tools/g-transcriptomics/tool.html) | [Open](../tools/g-transcriptomics/tool-win7.html) | [Read](../tools/g-transcriptomics/theory.html) |
| H Gene Editing Demo | [Open](../tools/h-gene-edit/tool.html) | [Open](../tools/h-gene-edit/tool-win7.html) | [Read](../tools/h-gene-edit/theory.html) |
| I Protein Sequence & Structure | [Open](../tools/i-protein/tool.html) | [Open](../tools/i-protein/tool-win7.html) | [Read](../tools/i-protein/theory.html) |
| J Protein Tertiary & AI Design | [Open](../tools/j-structure/tool.html) | [Open](../tools/j-structure/tool-win7.html) | [Read](../tools/j-structure/theory.html) |
| K RNA Toolkit | [Open](../tools/k-rna/tool.html) | [Open](../tools/k-rna/tool-win7.html) | [Read](../tools/k-rna/theory.html) |
| O Protein Design & Enzyme Eng. | [Open](../tools/o-enzyme/tool.html) | [Open](../tools/o-enzyme/tool-win7.html) | [Read](../tools/o-enzyme/theory.html) |

## Usage and boundaries

- **Recommended browsers**: recent Chrome / Edge; the Win7-compatible edition also runs on IE11 and older browsers.
- **Network scope**: most features are fully local. **Tool I's "fetch sequence by accession" requires internet access** (UniProt / NCBI, with CORS support). Third-party services linked inside the tools are hyperlinks — clicking opens the provider's site; the tool neither runs them nor uploads results.
- **External service links**: the tools link to authoritative services such as SignalP, TMHMM, AlphaFold, Primer3 and RNAfold; run them on the official sites and compare results yourself. Four links (CRISPOR, tRNAscan-SE, RNAfold, CAS-OFFinder) use plain `http`; if your browser flags them as insecure, switch to their `https` addresses manually.
- **Teaching scope**: these are teaching demos with simplified algorithms and **do not replace professional software or deep prediction services**. Wet-lab procedures (e.g. gene editing) are principle demonstrations only, not experimental instructions. All numbers should be verified with authoritative tools and experiments.
- **Attribution**: Bioinformatics Course Group, Honghe University.

For an offline copy of the full collection (including the bilingual TheoryCollection and companion documents), please request the complete package from the course group.
