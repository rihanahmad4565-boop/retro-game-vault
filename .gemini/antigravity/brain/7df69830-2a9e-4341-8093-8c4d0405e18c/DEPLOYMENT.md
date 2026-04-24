# Deploying to Netlify

Your Pagani Zonda R Showcase is ready for deployment!

I have configured the project for **Static Export** and run the build command. The deployable files are located in the `out` directory.

## Option 1: Drag & Drop (Easiest)

1.  Locate the folder:
    `/Users/mohdkaif/.gemini/antigravity/scratch/pagani-showcase/out`
2.  Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3.  Drag and drop the `out` folder onto the page.
4.  Your site will be live instantly!

## Option 2: Netlify CLI

If you have the Netlify CLI installed:

```bash
cd pagani-showcase
netlify deploy --prod --dir=out
```

## Note on Images
The current deployment uses the placeholder wireframe images. To update them:
1.  Replace the files in `public/images/zonda-sequence/` with your 240 render frames.
2.  Run `npm run build` again.
3.  Re-deploy the new `out` folder.
