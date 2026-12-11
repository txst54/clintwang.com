---
title: Forging a steel helmet using papercraft techniques
author: Clint Wang
date: '2026-12-11T12:00:00Z'
description: Forging and shaping a steel helmet using techniques borrowed from origami.
cover: helmet-on-display.jpg
---

<nav class="post-section-links text-sm" aria-label="On this page">
<a href="#shell">Raising, Sinking, Annealling, Bending</a>
<a href="#assembly">Wings, Welding, and Grinding</a>
<a href="#finished">Conclusion</a>
</nav>

I recently took a sculpture class offered by UT Austin's school of visual arts where I learned how to work with steel. When I was younger, I loved drawing and designing armored comic book characters so I challenged myself to make a helmet from one piece of steel. While making the helmet I kept running into problems I recognized from origami. How do you get a flat sheet to curve? Where does the extra material go? How do you make a wing look like it’s about to open? I want to share some of the parallels between steel and paper I found while working on this helmet.

<figure class="post-figure post-cover">
<img class="post-photo" src="helmet-on-display.jpg" width="1600" height="2133" sizes="(min-width: 896px) 864px, calc(100vw - 32px)" alt="Finished steel helmet on a white plinth">
<figcaption class="text-sm text-gray-500">The finished helmet on display at the school of visual arts for a critique.</figcaption>
</figure>

<h2 id="shell" class="text-2xl sm:text-4xl font-serif my-4">Raising, Sinking, Annealling, Bending</h2>

I forged this helmet to submit as the final project for a sculpture class I took this past semester. The class gave us access to common metal working tools including:
 - Oxygen-acetylene torch
 - Mig Welder
 - Plasma Cutter

I had never used any of these tools in my life so my first obstacle was the learning curve. Each student was given a sheet of steel to work with. I did some research on one-piece forging: forging armor from one-piece of steel. One-piece forging works as follows:
1. Heat a small area of sheet using a torch
2. Hammer over a stake to raise areas of the sheet and sink other areas.
3. Gradually form the shape, making sure to never overwork one specific area of the sheet.
4. When the steel gets hard to shape, anneal the steel by cooling and heating it repeatedly.
5. At the end, planish the steel by hammering the steel until all bumps are gone and the steel is smooth.
6. The heat will add a patina to the steel and make it dark. You can polish off the patina using an angle grinder and a flap disk.

<figure class="post-figure">
<div class="post-shell-grid">
<img class="post-photo" src="shallow-steel-sheet.jpg" width="1000" height="1333" sizes="(min-width: 896px) 283px, (min-width: 768px) 33vw, calc((100vw - 40px) / 2)" alt="Broad steel sheet with a shallow depression and a glowing spot near the edge">
<img class="post-photo" src="heating-the-sheet.jpg" width="1000" height="1333" sizes="(min-width: 896px) 283px, (min-width: 768px) 33vw, calc((100vw - 40px) / 2)" alt="Torch heating a spot on the curved steel sheet at the outdoor vise" style="--focus: 62%">
<img class="post-photo" src="forming-the-dome.jpg" width="1000" height="1333" sizes="(min-width: 896px) 283px, (min-width: 768px) 33vw, calc((100vw - 40px) / 2)" alt="Deeper dome-shaped shell resting on the vise">
<img class="post-photo" src="shell-side-view.jpg" width="1000" height="1333" sizes="(min-width: 896px) 210px, (min-width: 768px) 25vw, calc((100vw - 40px) / 2)" alt="Side view of the shell clamped in the vise">
<img class="post-photo" src="shell-lower-edge.jpg" width="1000" height="1333" sizes="(min-width: 896px) 210px, (min-width: 768px) 25vw, calc((100vw - 40px) / 2)" alt="Close view of the shell and its uneven lower edge">
<img class="post-photo" src="shell-front-view.jpg" width="1000" height="1333" sizes="(min-width: 896px) 210px, (min-width: 768px) 25vw, calc((100vw - 40px) / 2)" alt="The shell facing forward, with a ridge projecting at the nose" style="--focus: 58%">
<img class="post-photo" src="shaped-shell.jpg" width="1000" height="1333" sizes="(min-width: 896px) 210px, (min-width: 768px) 25vw, calc(100vw - 32px)" alt="The shaped shell on the bench, with openings visible around the brow" style="--focus: 57%">
</div>
<figcaption class="text-sm text-gray-500">From sheet to shaped shell, November 6–30.</figcaption>
</figure>

<figure class="post-figure post-clip">
<video width="800" height="800" controls playsinline preload="none" poster="/entries/steel_helmet/hammering-square-poster.jpg" src="/entries/steel_helmet/hammering-square.mp4" aria-label="Hammering steel at the outdoor forge"></video>
<figcaption class="text-sm text-gray-500">A close view of hammering the sheet at the outdoor forge, November 10. (7 seconds)</figcaption>
</figure>

I used one-piece forging to form the basic structure of the helmet. Even though it sounds simple, there are several nuances.

### Tearing
Heating the steel too much (to the point there are sparks flying or the steel is melted) can cause that area of the steel to be weaker, thinner, or uneven. In the worst case, the steel can even tear. This happened to me early on and my helmet has a permanent hole because of it.

### Warping
To form the dome, I raised the top and sank the steel around it, working from top to bottom. But each time I hammered one area down, the surrounding steel rose and partly undid my earlier work.

Origami gave me a way to think about it. In designing origami, when you allocate a flap, you have to carry the displacement to the edge of the sheet so the paper can lie flat. This is the fundamental philosophy behind circle packing. I took the same approach with the steel. I gathered the raised areas into a few distinct ridges, then worked those ridges out toward the edge.

### The Material Scaling Pattern
Dealing with warping leads to the biggest nuance. I started off with a full helmet in-mind so I cut out a large sheet of steel and was working with it. I discovered I barely made any progress even though I was spending hours on it. I wanted to model how bending effort scales with steel surface area and it reminded me of a similar scaling pattern I have seen with origami.

In origami, the cost of adding detail can be disproportionately large. Kota Imai’s drone beetle uses a 15 × 15 cm square, while his Japanese spiny lobster uses a 100 × 100 cm square, over 44 times as much paper. Yet when scaled to the same volume, the lobster arguably has only a modest increase in exposed surface area. I estimate the exact scaling bounds [here](origami_scaling). 

Much of this additional paper is consumed not by the visible details themselves, but by the folding structures necessary to produce them. These structures introduce additional layers, bulk, and folding difficulty. As a result, increasing geometric complexity can yield diminishing aesthetic returns at a rapidly increasing material and structural cost.

<!-- In origami, adding slightly more detail can take disproportionately more paper. Kota Imai’s drone beetle uses a 15 × 15 cm square, while his Japanese spiny lobster uses a 100 × 100 cm square. That’s about 6.7 times the side length.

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

Under this model, the required paper side length grows as fast as $a^{2.74}$, or quadratically. All that extra paper also means more layers to fold and hide which creates bulk in the folded model. This is why it is typically not worth it to design and fold super complex origami models. -->

<!-- For making my helmet, I wanted to know how bending effort scales with the area of steel. The origami model gave me two quantities to compare.

- **Surface area, $a$.** In origami, I used the exposed area of the finished model as a rough measure of detail. With steel, I could cut away material and weld pieces together, so most of the sheet I shaped would remain visible. The closest equivalent to $a$ was the area of steel I had to shape.
- **Shaping effort.** In the origami model, $f(a)$ is the side length of the starting square. Box pleating gives a way to connect that length to effort. At a fixed grid spacing, doubling the side length doubles the number of rows and columns, which leaves four times as many grid cells to work with. If the work of collapsing the grid roughly follows the number of cells, effort grows faster than the paper’s side length.

That gave me a hypothesis for the helmet. Bending time of steel grows at least quadratically with the area of the steel. If that held, halving the area would cut the bending time to a quarter or less. -->

When working with steel, the effort required to create structures to minimize warping scales disproportionately to the surface area of the steel. 
I’d already spent hours making slow progress on the full helmet, so I cut the sheet down to make a half helmet that covered my forehead and eyes and reached my nose. With less steel to move, raising and sinking went much faster, taking around 10 hours.

<figure class="post-figure post-crop" style="--crop-ratio: 1.6; max-width: 38rem; margin-inline: auto">
<img class="post-photo" src="half-helmet-shell.jpg" width="1200" height="1600" sizes="(min-width: 640px) 608px, calc(100vw - 32px)" alt="Side view of the shaped steel half helmet, showing the brow opening and nose ridge" style="--focus: 71%">
<figcaption class="text-sm text-gray-500">The shaped half helmet before the winged visor was attached.</figcaption>
</figure>

<h2 id="assembly" class="text-2xl sm:text-4xl font-serif my-4">Wings, Welding, and Grinding</h2>

The theme for the project was "Flora and Fauna". Since I committed to making a helmet, I began to brainstorm functional organic components I could add. I immediately thought of winged helmets like those of Hawkman and Malenia. I noticed that the wings always point behind the ears, but never forwards. Inspired by biblical imagery of seraph, I wanted to create a visor where the wings would cover the eyes, with gaps in the feathers giving wearer visibility. I drew on what I’d learned about shaping and layering paper feathers while folding an origami model called Icarus a couple of years earlier. Before I even started folding on Icarus, I prototyped several origami wings to iterate over what I thought was aesthetic.

<figure class="post-figure post-portrait post-crop" style="--crop-ratio: 1.18">
<img class="post-photo" src="origami-wing-study.jpg" width="1000" height="1333" sizes="(min-width: 464px) 432px, calc(100vw - 32px)" alt="An early paper wing with overlapping folds" style="--focus: 76%">
<figcaption class="text-sm text-gray-500">An early origami wing study.</figcaption>
</figure>

I found that messy layered fethers look visually appealing, with the top layer being the smallest and most organized, and the last layer being messy and having the most variety in size. Even though this is not how anatomically accurate wings are structured, it is asthetically pleasing.

I realized I could do the same thing with steel. Above, I stated that translating origami to metal can be done by taking all exposed surfaces of the origami model and recreating them with metal. Any gaps can be welded together. Therefore, I decided to create a frame for the wing and cut out feathers of varying sizes using the plasma cutter. The plasma cutter is very messy and the lines it cuts are not very clean. This ended up working out for feathers because messy feathers look cool. I then welded the feathers together in layers.

<figure class="post-figure">
<div class="post-photo-pair post-crop">
<img class="post-photo" src="welded-feather-layers.jpg" width="1000" height="1333" sizes="(min-width: 896px) 428px, calc((100vw - 40px) / 2)" alt="Feather-like steel pieces meeting at a red-hot point on the work surface">
<img class="post-photo" src="wing-underside.jpg" width="1000" height="1333" sizes="(min-width: 896px) 428px, calc((100vw - 40px) / 2)" alt="A hand lifting the layered steel to show its underside">
</div>
<figcaption class="text-sm text-gray-500">The welded layers viewed from the workbench and from the underside.</figcaption>
</figure>

In origami the bases we fold are typically flat since paper is flat. However, artists will shape the paper to give it curvature. When folding Icarus, I would shape the wings to be bowl shaped, with feathers flaring out in the opposite direction of the structural bowl shape.

<figure class="post-figure">
<div class="post-photo-pair post-crop">
<img class="post-photo" src="icarus-flat-wings.jpg" width="1000" height="1333" sizes="(min-width: 896px) 428px, calc((100vw - 40px) / 2)" alt="Icarus with flat folded paper wings" style="--focus: 20%">
<img class="post-photo" src="icarus-shaped-wings.jpg" width="1000" height="1333" sizes="(min-width: 896px) 428px, calc((100vw - 40px) / 2)" alt="Icarus after the wings were shaped into a curve" style="--focus: 51%">
</div>
<figcaption class="text-sm text-gray-500">Icarus before and after shaping the paper wings.</figcaption>
</figure>

I did the same thing with the metal wings: I heated up the metal and hammered the wing into a swage block bowl to get the structural shape, then hammered the feathers to curve outwards.

<figure class="post-figure">
<div class="post-photo-pair post-crop">
<img class="post-photo" src="heating-the-wing.jpg" width="1000" height="1333" sizes="(min-width: 896px) 428px, calc((100vw - 40px) / 2)" alt="Torch flame and glowing metal beside a clamp" style="--focus: 61%">
<img class="post-photo" src="curved-steel-wing.jpg" width="1000" height="1333" sizes="(min-width: 896px) 428px, calc((100vw - 40px) / 2)" alt="A gloved hand holding the feather-like steel piece with the overlapping strips visible" style="--focus: 72%">
</div>
<figcaption class="text-sm text-gray-500">Heating the steel and the curved wing after shaping.</figcaption>
</figure>

I then decided to polish the wings using a die grinder and a flap disk. Many origami artists like to dry-brush metallic paint onto their origami models when they are finished. The end-result looks like aged metal since the hard-to-reach areas that the paint-brush cannot touch are going to be dark and not metallic. After I folded Icarus, I wanted to give it a shiny patina so I dry-brushed gold acrylic onto the wings.

<figure class="post-figure post-portrait post-crop">
<img class="post-photo" src="icarus-dry-brushed.jpg" width="1000" height="1333" sizes="(min-width: 464px) 432px, calc(100vw - 32px)" alt="Folded Icarus with a gold dry-brushed finish" style="--focus: 27%">
<figcaption class="text-sm text-gray-500">Icarus after dry-brushing with gold acrylic.</figcaption>
</figure>

Likewise, with the metal wings I realized that by only polishing areas directly accessible to the die grinder, I could create the same aged patina effect on the feathers.

<figure class="post-figure post-crop" style="--crop-ratio: 1.6">
<img class="post-photo" src="polished-steel-wings.jpg" width="1600" height="2133" sizes="(min-width: 896px) 864px, calc(100vw - 32px)" alt="Both polished steel wings laid out on a workbench" style="--focus: 53%">
<figcaption class="text-sm text-gray-500">The polished steel wings.</figcaption>
</figure>

To attach the wings to the helmet, I used the plasma cutter to create small holes in the root of the wings and the back of the helmet and used a steel dowel to act as a hinge. I welded both ends of the dowel to secure it.

<figure class="post-figure post-crop" style="--crop-ratio: 1.6; max-width: 38rem; margin-inline: auto">
<img class="post-photo" src="helmet-draft.jpg" width="1200" height="1600" sizes="(min-width: 640px) 608px, calc(100vw - 32px)" alt="Steel helmet on a workbench with the layered winged visor attached" style="--focus: 31%">
<figcaption class="text-sm text-gray-500">The helmet with the winged visor attached.</figcaption>
</figure>

<h2 id="finished" class="text-2xl sm:text-4xl font-serif my-4">Conclusion</h2>

<div class="post-photo-pair post-crop" style="--crop-ratio: 1.15">
<figure class="post-figure">
<img class="post-photo" src="clint-wearing-helmet.jpg" width="1000" height="1333" sizes="(min-width: 896px) 428px, calc((100vw - 40px) / 2)" alt="Clint wearing the finished steel helmet" style="--focus: 72%">
<figcaption class="text-sm text-gray-500">Me wearing the finished helmet. I shaped it so it would fit over my glasses so I can wear it functionally.</figcaption>
</figure>
<figure class="post-figure">
<img class="post-photo" src="professor-wearing-helmet.jpg" width="1000" height="1333" sizes="(min-width: 896px) 428px, calc((100vw - 40px) / 2)" alt="Sculpture professor wearing the helmet and lifting its winged visor" style="--focus: 67%">
<figcaption class="text-sm text-gray-500">My sculpture professor wearing the finished helmet. The helmet features a winged visor that can rotate for visibility.</figcaption>
</figure>
</div>

<figure class="post-figure post-crop" style="--crop-ratio: 1.08; max-width: 38rem; margin-inline: auto">
<img class="post-photo" src="exhibit-image.jpg" width="1200" height="1600" sizes="(min-width: 640px) 608px, calc(100vw - 32px)" alt="The finished helmet on a white plinth alongside other sculptures in the exhibition space" style="--focus: 90%">
<figcaption class="text-sm text-gray-500">The finished helmet on display alongside other sculptures.</figcaption>
</figure>

From a distance, the helmet looks like it was cast. Up close, the hammer marks and the dark gaps between the polished feathers show how it was made. Origami gave me a way to turn a flat sheet into a dome and a set of steel feathers into a curved visor. Even though I probably could have spent less time if I had just cast the helmet, the frustrating techniques I chose that gave the helmet its shape also gave it the surface I wanted. The process of making something can have some really cool effects on the final result.
