---
title: "Thinking in Manifolds"
date: "2024-09-12"
tags: ["geometry", "essay"]
excerpt: "Why I find the manifold hypothesis a useful lens for both ML and cognition."
---

The **manifold hypothesis** says that high-dimensional data we care about — images, sentences, neural activity — lives near a low-dimensional surface inside its ambient space. It's a deceptively simple idea with surprisingly deep consequences.

## A small example

Consider sentences. The vocabulary may have 50,000 words and a sentence may have 30 tokens, putting us in a $50000^{30}$-sized space. Yet the *meaningful* sentences form a vanishingly thin slice of that space.

$$
\dim(\mathcal{M}) \ll \dim(\mathbb{R}^d)
$$

This is, I think, why representation learning works at all.
