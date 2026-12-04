---
title: "Don't Install Anything Yet: What Can One Strange Sequence Tell You?"
date: 2026-12-04
weight: 5
category: "Start here"
meta: "Overview · ~10 min · browser only"
draft: "false"
summary: "All that is left in the lab notebook is a stretch of letters, like a case with no witness. Before installing software, ask three questions in order: what is it, what is it like, and what can it prove?"
---

All that is left in the lab notebook is this page:

```text
>sp|P04637|P53_HUMAN Cellular tumor antigen p53 OS=Homo sapiens OX=9606 GN=TP53 PE=1 SV=4
MEEPQSDPSVEPPLSQETFSDLWKLLPENNVLSPLPSQAMDDLMLSPDDIEQWFTEDPGP
DEAPRMPEAAPPVAPAPAAPTPAAPAPAPSWPLSSSVPSQKTYQGSYGFRLGFLHSGTAK
```

No photographs, no conclusions — just a string of letters. What you see above is the first 120 amino acids; the full sequence is 393 long, and you can count it in the database page in your browser. The first time you see one, it is easy to think you have walked into the wrong classroom. In fact this is the most common scene in bioinformatics: one sequence, a line of context, and every answer has to be asked of those letters.

The good news: you do not need to install any software today. The bad news: guessing will not get you there either. A detective solves a case by asking the right questions. With an unfamiliar sequence, we ask three, and the order matters.

## Question one: what is it?

Give the sequence an address. The line `sp|P04637|P53_HUMAN` already says a great deal: this is a UniProt entry, accession P04637, gene TP53, human (*Homo sapiens*), and manually reviewed (`PE=1` and the version `SV=4` at the end).

The accession matters. Saying "that p53 gene" may get a nod, but for anyone to reproduce your result you must name the database, the accession and the version. Open the [UniProt entry page](https://www.uniprot.org/uniprotkb/P04637/entry) in your browser and look for Length: 393 aa in the Sequence section. To see the full sequence, follow the [FASTA link](https://rest.uniprot.org/uniprotkb/P04637.fasta) on the same page; the browser displays the raw file directly, with no download and no login.

Notice that number: it is not an adjective copied from a paper; it is a fact anyone can count in front of a class. The first rule of bioinformatics is to settle the countable things first.

## Question two: what is it like?

Here is where things often go wrong. Put the sequence into BLAST and the top hit looks most similar — but it does **not automatically mean the same gene**. Humans also have TP63 and TP73, close relatives of TP53. They look much alike yet cannot simply stand in for one another. Calling "the most similar hit" "the same gene" is one of the most common mistakes beginners make, and one of the most costly.

So read three columns, not just the first name: `pident` says how many positions match, `length` (with coverage) says how much of the sequence was compared, and `evalue` estimates the chance of seeing that much similarity by accident. Only together do they justify the word "homologous". To try it by hand, open [NCBI BLAST](https://blast.ncbi.nlm.nih.gov/Blast.cgi) in a browser, paste the FASTA above, and go — no command line and no account needed.

## Question three: what can it prove?

The first two questions identify the player; the third begins the actual investigation. Line up p53 proteins from several species and some positions barely change. Build a tree from them and human usually sits near mouse, with fish and chicken farther out. Such pictures are persuasive — and easy to over-interpret: the tree describes **how similar these sequences are to one another**, not the full family tree of the species. The story of one gene and the story of a species are often not the same story.

The same caution applies to structure prediction. The DNA-binding region of TP53 contains well-known mutation hotspots such as R175, R248 and R273. A model can show roughly where they sit, but it cannot prove they changed in your samples. A prediction is a lead, not a verdict.

If you would rather see the picture first and ask how it was computed later, the lightweight Windows tools that come with this course (PhyloTree Tools for trees and GSVT for gene structures) are built for exactly that order: click a few times to see a result, then learn the commands. Commands are not the entry ticket; they are a screwdriver that makes you faster once you know what you are building. For the full chain worked end to end, see the later [Case Study: From One Sequence to a Tree](case-study.html).

## Try it yourself: one chain in three minutes

1. Open the [UniProt entry page](https://www.uniprot.org/uniprotkb/P04637/entry) and read three things: accession P04637, gene TP53, and Length 393 aa.
2. Follow the [FASTA link](https://rest.uniprot.org/uniprotkb/P04637.fasta) and copy everything below the `>` header line to your clipboard — that is the full 393 amino acids.
3. Open [NCBI BLAST](https://blast.ncbi.nlm.nih.gov/Blast.cgi) in the browser, paste the sequence, and read three columns: `pident` / `length` / `evalue`.

Those three steps are the core loop of bioinformatics: get the data, establish what it is, then decide how far your conclusion may go. The remaining fourteen modules simply ask the same three questions in more detail and with tighter standards.

Each of these actions can be written as a one-line command later — that is Chapter 2. A stock Windows cmd does not include `head`, `grep`, `tr` or `wc`, so there is no need to wrestle with them here.

> Remember three lines: find the accession first, then the homologs, then the boundary. Reverse the order and your conclusions will run faster than your evidence.
