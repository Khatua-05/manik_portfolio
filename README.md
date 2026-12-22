# Manik — Personal Portfolio

## Run (needs Node.js 20+)
    npm install
    npm run dev       # open the printed local address
    npm run build     # output in dist/

## Structure
    index.html         title and SEO metadata
    public/            favicon, 404 page, your files
    src/content.ts     ALL your information
    src/App.tsx        sections and navigation
    src/ui.tsx         section, timeline, photo
    src/index.css      colours and styles

## Update your content (src/content.ts)
- Personal details: edit `me`. Replace every [bracketed] value.
- Photo: put photo.jpg in public/ (4:5, under 300 KB), set `photo: 'photo.jpg'`.
- Resume: put resume.pdf in public/, set `resume: 'resume.pdf'`. Some Android browsers can't preview PDFs inside a page; "Open to print" and Download still work.
- Projects: edit `projects`; images go in public/.
- Certificates: put the image or PDF in public/, set its name in `file`.

## Connect the contact form
Create a form at formspree.io, copy its endpoint URL into `formEndpoint`, send a test message and confirm it arrives.

## Deploy
Netlify or Vercel: push to GitHub, import the repository, build command `npm run build`, output folder `dist`.
GitHub Pages: publish the contents of dist/ (via GitHub Actions or a gh-pages branch). On a project site, change the home link in public/404.html to `/your-repo/`.
