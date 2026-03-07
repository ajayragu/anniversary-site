# Anniversary Celebration Website

This is a simple static website created to celebrate a 2nd anniversary. The project uses HTML, CSS, and JavaScript and can be hosted on GitHub Pages for a permanent live link.

## File Structure

- `index.html` – main page with markup and links to style/script.
- `styles.css` – custom styling for layout and animations.
- `script.js` – client-side interactions.
- `assets/` – directory for your photos, videos, and other media (add your own files here).

## Steps to Use

1. **Add your content**
   - Place a romantic background image in `assets/` and name it `background.jpg`; the stylesheet will use it automatically.
   - Add 15–20 photos to `assets/` named sequentially (1.jpg, 2.jpg, …). The page's script will build the gallery for you. To use different filenames, update the `galleryImages` array in `script.js`.
   - Put your special video file (e.g. `336603_medium.mp4`) in `assets/` and adjust the `<source>` in `index.html` if needed.
   - Replace or adjust any placeholder text in `index.html` — the home screen has buttons for "Our Memories" and "Play Video" that show the corresponding section when clicked.
   - You may also manually edit the gallery markup instead of relying on the script; both approaches function.


2. **Preview locally**
   - Open `index.html` in a browser to test the animations and interactions. Use the buttons on the home screen to navigate: "Our Memories" reveals the photo grid, "Play Video" starts your special clip. Each section has a back button to return home.


3. **Initialize Git repository**
   ```bash
   cd c:\Users\sneha\Desktop\Project
   git init
   git add .
   git commit -m "Initial anniversary site files"
   ```

4. **Push to GitHub**
   - Create a new repository on GitHub (e.g., `anniversary-site`).
   - Follow the instructions shown by GitHub to push an existing repo:
     ```bash
     git remote add origin https://github.com/<username>/anniversary-site.git
     git branch -M main
     git push -u origin main
     ```

5. **Enable GitHub Pages**
   - In the GitHub repo settings, go to _Pages_.
   - Under **Source**, select `main` branch and `/ (root)` folder, then save.
   - After a few minutes, a link will appear (e.g., `https://<username>.github.io/anniversary-site/`).
   - Share this URL with your girlfriend; it will stay live as long as the repo exists.

6. **Update content**
   - As you add more pictures, change text, or tweak the layout, edit files locally, commit the changes (`git add . && git commit -m "update"`) and push to GitHub. Pages will auto‑deploy each time.

> **Tip:** Use relative paths (e.g., `assets/photo.jpg`) not absolute Windows paths.

## Customization Ideas

- Add more animated hearts, background music, or interactive slides.
- Because Bootstrap is included you can leverage its classes (grid, buttons, cards) to spice up layouts.
- Swap the overlay colour, play with gradients or particle effects for the background.
- Consider mobile responsiveness with media queries or Bootstrap's responsive utilities.
- Animate individual gallery photos on scroll, or integrate a lightbox library for fullscreen viewing.

Enjoy building your anniversary surprise! 💕
