document.addEventListener('DOMContentLoaded', function() {
    const toggleBtn = document.getElementById('toggleLetter');
    const letterModal = document.getElementById('letterModal');
    const closeBtn = document.getElementById('closeLetter');

    toggleBtn.addEventListener('click', function() {
        letterModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });

    closeBtn.addEventListener('click', function() {
        letterModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside the letter
    letterModal.addEventListener('click', function(e) {
        if (e.target === letterModal) {
            letterModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !letterModal.classList.contains('hidden')) {
            letterModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
});
