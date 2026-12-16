This is my personal website.

## wgpudl playground

Run `git submodule update --init vendor/wgpudl` after cloning or pulling a new pin.
Both `npm run dev` and `npm run build` copy the browser files for `/wgpudl`.

To publish a newer version, run `git submodule update --remote vendor/wgpudl`,
verify the playground, then commit the changed submodule pointer.

Tutorial pages at `/wgpudl/docs` use Markdown from `vendor/wgpudl/docs`.
The numbered list in its README sets the lesson order. These pages stay
separate from blog entries in `public/entries`.
