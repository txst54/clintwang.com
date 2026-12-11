---
title: Quantifying material scaling bounds in origami
author: Clint Wang
date: '2026-12-10T12:00:00Z'
description: Intuition behind a common pattern seen in origami
---

In origami, adding slightly more detail can take disproportionately more paper. For origami artists, this statement is very intuitive. However, its hard to quantify the exact scaling. I wanted to figure out the bounds of material scaling in origami so this is my attempt to quantify based on assumptions. The intuition below is a rough sketch and has many flaws, I hope to refine this argument later. 

Most folds of Kota Imai’s drone beetle use roughly a 15 × 15 cm square, while most folds of his Japanese spiny lobster use a 100 × 100 cm square. That’s about 6.7 times the side length.

To compare their detail, imagine scaling both models to the same volume, then unwrapping their exposed surfaces. Call the resulting surface area $a$. Even with all its tiny spines, I’d estimate that the lobster has at most twice the exposed area of the beetle.

$$
a_{\text{lobster}} \leq 2a_{\text{beetle}}.
$$

Let $f(a)$ be the side length of paper needed to fold a model with exposed area $a$. If $f$ increases with $a$, and we use the recommended paper sizes as estimates, then

$$
f(2a_{\text{beetle}})
\geq f(a_{\text{lobster}})
\approx 6.7 f(a_{\text{beetle}}).
$$

Suppose the same pattern holds at each scale. Every time the exposed area $a$ doubles, the required paper side length increases by at least a factor of $r = 100/15 \approx 6.7$. Starting from $a=1$, after $k$ doublings we get

$$
f(2^k) \geq r^k f(1).
$$

Since $a=2^k$, we can rewrite this as

$$
f(a) \geq f(1)\,a^{\log_2 r},
\qquad \log_2 r \approx 2.74.
$$

Under this model, the required paper side length grows as fast as $a^{2.74}$, or quadratically. All that extra paper also means more layers to fold and hide which creates bulk in the folded model. This is why it is typically not worth it to design and fold super complex origami models.