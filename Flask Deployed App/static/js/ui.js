document.addEventListener('DOMContentLoaded', () => {
  // Drag & Drop Upload
  const drop = document.querySelector('#uploadDrop');
  const fileInput = document.querySelector('#fileInput');
  const previewImg = document.querySelector('#previewImg');
  const detectBtn = document.querySelector('#detectBtn');
  const detectForm = document.querySelector('#detectForm');
  const loadingOverlay = document.querySelector('#loadingOverlay');
  const resultCard = document.querySelector('#resultCard');

  if (drop && fileInput) {
    // Drag and drop handlers
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
      drop.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
      e.preventDefault();
      e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
      drop.addEventListener(eventName, () => {
        drop.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      drop.addEventListener(eventName, () => {
        drop.classList.remove('dragover');
      }, false);
    });

    drop.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        fileInput.files = files;
        showPreview(files[0]);
      }
    }, false);

    // Click to upload
    drop.addEventListener('click', () => {
      fileInput.click();
    }, false);

    // File input change
    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        showPreview(e.target.files[0]);
      }
    }, false);
  }

  function showPreview(file) {
    if (!file || !file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (previewImg) {
        previewImg.src = e.target.result;
        previewImg.classList.add('fadeIn');
        previewImg.style.display = 'block';
      }
      if (detectBtn) {
        detectBtn.disabled = false;
      }
    };
    reader.readAsDataURL(file);
  }

  // AJAX Form Submission
  if (detectForm) {
    detectForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(detectForm);
      const file = formData.get('image');

      if (!file || file.size === 0) {
        alert('Please select an image first.');
        return;
      }

      // Show loading state
      if (loadingOverlay) {
        loadingOverlay.classList.add('active');
        loadingOverlay.style.display = 'flex';
      }

      if (resultCard) {
        resultCard.classList.add('skeleton');
      }

      if (detectBtn) {
        detectBtn.disabled = true;
        detectBtn.textContent = 'Detecting...';
      }

      try {
        const response = await fetch('/api/predict', {
          method: 'POST',
          body: formData
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Populate result UI
        populateResults(data);

        // Hide loading
        if (loadingOverlay) {
          loadingOverlay.classList.remove('active');
          loadingOverlay.style.display = 'none';
        }

        if (resultCard) {
          resultCard.classList.remove('skeleton');
          resultCard.classList.add('fadeIn');
        }

        // Scroll to results
        if (resultCard) {
          resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // Announce to screen readers
        const liveRegion = document.querySelector('[aria-live]');
        if (liveRegion) {
          liveRegion.textContent = `Disease detected: ${data.disease_name} with ${Math.round(data.confidence * 100)}% confidence`;
        }

      } catch (error) {
        console.error('Error:', error);
        alert('An error occurred while detecting the disease. Please try again or use the traditional form submission.');
        
        // Fallback to traditional form submission
        detectForm.submit();
      } finally {
        if (detectBtn) {
          detectBtn.disabled = false;
          detectBtn.textContent = 'Detect Disease';
        }
      }
    });
  }

  function populateResults(data) {
    // Show result card
    if (resultCard) {
      resultCard.style.display = 'block';
    }

    // Update result title
    const resultTitle = document.querySelector('#resultTitle');
    if (resultTitle) {
      resultTitle.textContent = data.disease_name || 'Unknown Disease';
    }

    // Update description
    const resultDesc = document.querySelector('#resultDesc');
    if (resultDesc) {
      resultDesc.textContent = data.description || '';
    }

    // Update steps
    const resultSteps = document.querySelector('#resultSteps');
    if (resultSteps) {
      resultSteps.textContent = data.possible_steps || '';
    }

    // Update confidence
    const resultConfidence = document.querySelector('#resultConfidence');
    if (resultConfidence) {
      const confidencePercent = Math.round((data.confidence || 0) * 100);
      resultConfidence.textContent = `${confidencePercent}% confidence`;
    }

    // Update disease image
    const diseaseImage = document.querySelector('#diseaseImage');
    if (diseaseImage && data.image_url) {
      diseaseImage.src = data.image_url;
      diseaseImage.alt = data.disease_name;
      diseaseImage.style.display = 'block';
    }

    // Update supplement info
    if (data.supplement) {
      const supplementCard = document.querySelector('#supplementCard');
      if (supplementCard) {
        supplementCard.style.display = 'block';
      }

      const supplementName = document.querySelector('#supplementName');
      if (supplementName) {
        supplementName.textContent = data.supplement.name || '';
      }

      const supplementImage = document.querySelector('#supplementImage');
      if (supplementImage && data.supplement.image_url) {
        supplementImage.src = data.supplement.image_url;
        supplementImage.alt = data.supplement.name;
      }

      const supplementLink = document.querySelector('#supplementLink');
      if (supplementLink && data.supplement.buy_link) {
        supplementLink.href = data.supplement.buy_link;
      }
    }
  }

  // Intersection Observer for fade-in on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all cards with fade-in-on-scroll class
  document.querySelectorAll('.fade-in-on-scroll').forEach(el => {
    observer.observe(el);
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

