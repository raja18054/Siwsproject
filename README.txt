SIWS College - Static Website (ready to host)
=============================================

Files included:
- index.html      : Main HTML page
- styles.css      : Local custom styles
- script.js       : JavaScript for interactivity (modal, mobile menu, carousel)
- README.txt      : This file

Notes & instructions:
1. This is a simple static website ready for hosting on any static host (GitHub Pages, Netlify, Vercel, Firebase Hosting).
2. To deploy on GitHub Pages:
   - Create a new repository.
   - Add these files in the repository root (or a docs/ folder).
   - Commit and push.
   - Enable GitHub Pages from repository settings (select main branch / root or docs/).
3. For production use:
   - Replace Tailwind CDN with a built Tailwind CSS file for performance.
   - Replace placeholder images with real images and optimize them.
   - Add meta tags for SEO and open graph.
   - Use HTTPS and correct CORS headers if you fetch remote assets.
4. Accessibility improvements included:
   - Keyboard close (ESC) on modal.
   - Pause ticker on hover/focus.
   - Buttons include aria-labels.
