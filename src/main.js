import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const applyBtn = document.getElementById('applyBtn');
  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalContent = document.getElementById('modalContent');

  if (applyBtn && successModal) {
    applyBtn.addEventListener('click', () => {
      // Show modal
      successModal.classList.remove('hidden');
      successModal.classList.add('flex');
      
      // Trigger animations
      setTimeout(() => {
        successModal.classList.remove('opacity-0');
        modalContent.classList.remove('scale-95');
        modalContent.classList.add('scale-100');
        
        // Re-trigger SVG animation if it was shown before
        const checkPath = document.querySelector('.checkmark__check');
        const checkmark = document.querySelector('.checkmark');
        const circle = document.querySelector('.checkmark__circle');
        
        // Reset and trigger animation
        if(checkPath && checkmark && circle) {
            checkPath.style.animation = 'none';
            checkmark.style.animation = 'none';
            circle.style.animation = 'none';
            checkPath.offsetHeight; /* trigger reflow */
            checkPath.style.animation = null; 
            checkmark.style.animation = null; 
            circle.style.animation = null; 
        }

      }, 10);
    });
  }

  if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
      // Hide animation
      successModal.classList.add('opacity-0');
      modalContent.classList.remove('scale-100');
      modalContent.classList.add('scale-95');
      
      setTimeout(() => {
        successModal.classList.add('hidden');
        successModal.classList.remove('flex');
      }, 300);
    });
  }
});
