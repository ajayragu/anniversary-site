// JavaScript for interactive behavior

document.addEventListener('DOMContentLoaded', () => {
  // === SPECIAL MESSAGE ===
  const loveMessage = document.getElementById('loveMessage');
  if (loveMessage) {
    loveMessage.addEventListener('click', () => {
      loveMessage.textContent = "You are my everything. Happy Anniversary! 💖";
      loveMessage.style.color = '#ffeb3b';
      loveMessage.style.transform = 'scale(1.1)';
    });
  }

  // === SECTION NAVIGATION ===
  const homeSection = document.getElementById('home-section');
  const memoriesSection = document.getElementById('memories-section');
  const videoSection = document.getElementById('video-section');
  
  const showMemoriesBtn = document.getElementById('showMemories');
  const showVideoBtn = document.getElementById('showVideo');
  const backButtons = document.querySelectorAll('.back-btn');
  const specialVideo = document.getElementById('specialVideo');

  // Function to show specific section
  function showSection(sectionToShow) {
    // Hide all sections
    homeSection.classList.add('d-none');
    memoriesSection.classList.add('d-none');
    videoSection.classList.add('d-none');
    
    // Show selected section
    sectionToShow.classList.remove('d-none');
  }

  // Show memories gallery
  if (showMemoriesBtn) {
    showMemoriesBtn.addEventListener('click', () => {
      showSection(memoriesSection);
    });
  }

  // Show video section
  if (showVideoBtn) {
    showVideoBtn.addEventListener('click', () => {
      showSection(videoSection);
      if (specialVideo) {
        specialVideo.play();
      }
    });
  }

  // Back to home button
  backButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      showSection(homeSection);
      if (specialVideo) {
        specialVideo.pause();
        specialVideo.currentTime = 0;
      }
    });
  });

  // === GALLERY POPULATION ===
  // List of image files in assets folder - UPDATE THIS ARRAY WITH YOUR IMAGE NAMES
  const galleryImages = [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.jpg',
    '7.jpg',
    '8.jpg',
    '9.jpg',
    'IMG-20251128-WA0001.jpg',
    'IMG-20251211-WA0023.jpg',
    'IMG-20251211-WA0026.jpg'
    // Add more image filenames here as needed
    // Example: 'IMG_4035.jpg', 'photo1.jpg', etc.
  ];

  // Populate gallery grid
  function populateGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;

    galleryImages.forEach((imageName, index) => {
      // Create column
      const col = document.createElement('div');
      col.className = 'col-sm-6 col-md-4 col-lg-3';
      
      // Create gallery item
      const galleryItem = document.createElement('div');
      galleryItem.className = 'gallery-item';
      
      // Create image
      const img = document.createElement('img');
      img.src = `assets/${imageName}`;
      img.alt = `Memory ${index + 1}`;
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      
      // Handle image load error
      img.onerror = function() {
        console.warn(`Image failed to load: assets/${imageName}`);
        galleryItem.style.opacity = '0.5';
        galleryItem.title = 'Image not found';
      };
      
      galleryItem.appendChild(img);
      col.appendChild(galleryItem);
      galleryGrid.appendChild(col);
    });
  }

  populateGallery();
});
