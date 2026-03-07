// JavaScript for interactive behavior

document.addEventListener('DOMContentLoaded', () => {
  // === GALLERY POPULATION ===
  // List of image files in assets/images/AjSne folder
  const galleryImages = [
    'BHA_5160.JPG',
    'BHA_5189.JPG',
    'BHA_5229.JPG',
    'BHA_5324.JPG',
    'coal.JPG',
    'Copy.jpg',
    'hair.jpg',
    'IMG-20251211-WA0010.jpg',
    'IMG_0658.JPG',
    'IMG_20260302_105730.jpg',
    'IMG_2040.jpg',
    'IMG_2099.jpg',
    'IMG_2323.jpg',
    'IMG_3972.jpg',
    'IMG_4250.jpg',
    'IMG_4405.jpg',
    'IMG_4414.jpg',
    'IMG_4425.jpg',
    'room1.jpg',
    'room2.jpg',
    'room3.jpg',
    'us1.jpg'
  ];

  // Populate gallery grid
  function populateGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;

    galleryImages.forEach((imageName, index) => {
      // Create column for Bootstrap grid
      const col = document.createElement('div');
      col.className = 'col-sm-6 col-md-4 col-lg-3';

      // Create gallery item
      const galleryItem = document.createElement('div');
      galleryItem.className = 'gallery-item';

      // Create image
      const img = document.createElement('img');
      img.src = `assets/${imageName}`;
      img.alt = `Memory ${index + 1}`;
      img.loading = 'lazy'; // Lazy load for performance

      // Handle image load error
      img.onerror = function() {
        console.warn(`Image failed to load: assets/images/AjSne/${imageName}`);
        galleryItem.style.opacity = '0.5';
        galleryItem.title = 'Image not found';
      };

      // Add click event to highlight image
      galleryItem.addEventListener('click', () => {
        // Remove highlight from all items
        document.querySelectorAll('.gallery-item').forEach(item => item.classList.remove('highlighted'));
        // Add highlight to clicked item
        galleryItem.classList.add('highlighted');
      });

      galleryItem.appendChild(img);
      col.appendChild(galleryItem);
      galleryGrid.appendChild(col);
    });
  }

  populateGallery();

  // === LOVE LETTER TOGGLE ===
  const loveLetterBtn = document.getElementById('loveLetterBtn');
  if (loveLetterBtn) {
    loveLetterBtn.addEventListener('click', () => {
      $('#loveLetterModal').modal('toggle');
    });
  }

  // === BACK BUTTON ===
  const backBtn = document.querySelector('.back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }

  // === VIDEO AUTO-PLAY (if on video page) ===
  const specialVideo = document.getElementById('specialVideo');
  if (specialVideo) {
    // Ensure video plays when page loads
    specialVideo.play().catch(e => {
      console.log('Video autoplay failed, user interaction required:', e);
    });
  }
});
