// DOM Elements
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const successModal = document.getElementById('success-modal');
const closeModal = document.querySelector('.close-modal');
const musicToggle = document.getElementById('music-toggle');
const romanceMusic = document.getElementById('romance-music');
const confettiContainer = document.getElementById('confetti');
const valentineCountdown = document.getElementById('valentine-countdown');
const sparkles = document.querySelector('.sparkles');

// Countdown to Valentine's Day
function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    let valentineDate = new Date(currentYear, 1, 14); // February 14
    
    // If Valentine's Day has passed this year, use next year
    if (now > valentineDate) {
        valentineDate = new Date(currentYear + 1, 1, 14);
    }
    
    const timeDiff = valentineDate - now;
    
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
    
    valentineCountdown.innerHTML = `
        <div class="countdown-item">
            <span class="countdown-number">${days}</span>
            <span class="countdown-label">Days</span>
        </div>
        <div class="countdown-item">
            <span class="countdown-number">${hours}</span>
            <span class="countdown-label">Hours</span>
        </div>
        <div class="countdown-item">
            <span class="countdown-number">${minutes}</span>
            <span class="countdown-label">Minutes</span>
        </div>
        <div class="countdown-item">
            <span class="countdown-number">${seconds}</span>
            <span class="countdown-label">Seconds</span>
        </div>
    `;
}

// Create floating hearts in background
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'absolute';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.top = `${Math.random() * 100}%`;
        heart.style.fontSize = `${Math.random() * 20 + 15}px`;
        heart.style.opacity = `${Math.random() * 0.3 + 0.1}`;
        heart.style.animation = `float ${Math.random() * 20 + 10}s infinite linear ${Math.random() * 5}s`;
        container.appendChild(heart);
    }
}

// Create sparkle effect on YES button
function createSparkles() {
    const sparklesContainer = sparkles;
    
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.fontSize = '20px';
        sparkle.innerHTML = '✨';
        sparkle.style.animation = `sparkle ${Math.random() * 2 + 1}s infinite`;
        sparkle.style.animationDelay = `${Math.random() * 2}s`;
        sparklesContainer.appendChild(sparkle);
    }
}

// Create confetti effect
function createConfetti() {
    confettiContainer.style.opacity = '1';
    
    // Clear any existing confetti
    confettiContainer.innerHTML = '';
    
    // Create 150 confetti pieces
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.width = `${Math.random() * 10 + 5}px`;
        confetti.style.height = `${Math.random() * 10 + 5}px`;
        confetti.style.backgroundColor = getRandomColor();
        
        // Animation
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            delay: Math.random() * 1000
        });
        
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation completes
        animation.onfinish = () => {
            confetti.remove();
        };
    }
    
    // Hide confetti container after all confetti falls
    setTimeout(() => {
        confettiContainer.style.opacity = '0';
    }, 5000);
}

function getRandomColor() {
    const colors = ['#ff3366', '#ff66b2', '#ffb3d9', '#ffffff', '#ffcc00'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// "No" button behavior - plays hard to get
function setupNoButton() {
    let clickCount = 0;
    const messages = [
        "Are you sure?",
        "Really sure?",
        "Think again!",
        "Last chance!",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "This could be a mistake!",
        "Have a heart!",
        "Don't be so cruel!",
        "I'm going to cry...",
        "You're breaking my heart!"
    ];
    
    noBtn.addEventListener('click', function() {
        clickCount++;
        
        if (clickCount < messages.length) {
            // Move button to random position
            const maxX = window.innerWidth - this.offsetWidth - 50;
            const maxY = window.innerHeight - this.offsetHeight - 50;
            
            this.style.position = 'fixed';
            this.style.left = `${Math.random() * maxX}px`;
            this.style.top = `${Math.random() * maxY}px`;
            
            // Change button text
            this.textContent = messages[clickCount - 1];
            
            // Make button smaller
            const currentScale = 1 - (clickCount * 0.05);
            this.style.transform = `scale(${currentScale})`;
            
            // Make YES button bigger
            yesBtn.style.transform = `scale(${1 + (clickCount * 0.05)})`;
            
            // Play sound
            playSound('click');
        } else {
            // After enough clicks, "No" becomes "Yes"
            this.textContent = "OK YES! 💖";
            this.className = "btn yes-btn";
            this.style.position = '';
            this.style.left = '';
            this.style.top = '';
            this.style.transform = '';
            
            // Trigger the celebration
            setTimeout(() => {
                showSuccessModal();
                createConfetti();
            }, 500);
        }
    });
    
    // Reset button position on mouse enter (makes it harder to click)
    noBtn.addEventListener('mouseenter', function() {
        if (clickCount > 0 && clickCount < messages.length) {
            const maxX = window.innerWidth - this.offsetWidth - 50;
            const maxY = window.innerHeight - this.offsetHeight - 50;
            
            this.style.left = `${Math.random() * maxX}px`;
            this.style.top = `${Math.random() * maxY}px`;
        }
    });
}

// Play sound effect
function playSound(type) {
    if (type === 'click') {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3');
        audio.volume = 0.3;
        audio.play();
    } else if (type === 'celebration') {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3');
        audio.volume = 0.5;
        audio.play();
    }
}

// Show success modal
function showSuccessModal() {
    playSound('celebration');
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Create additional confetti
    createConfetti();
    
    // Start romantic music if not already playing
    if (romanceMusic.paused) {
        romanceMusic.volume = 0.5;
        romanceMusic.play();
        musicToggle.innerHTML = '<i class="fas fa-music"></i> Pause Music';
    }
}

// Close success modal
function closeSuccessModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Setup music toggle
function setupMusicToggle() {
    let isPlaying = false;
    
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            romanceMusic.pause();
            this.innerHTML = '<i class="fas fa-music"></i> Play Romance Music';
        } else {
            romanceMusic.volume = 0.5;
            romanceMusic.play().catch(e => {
                console.log("Autoplay prevented. User interaction required.");
                this.innerHTML = '<i class="fas fa-music"></i> Click to Play Music';
            });
            this.innerHTML = '<i class="fas fa-music"></i> Pause Music';
        }
        isPlaying = !isPlaying;
    });
}

// Share button functionality
function setupShareButton() {
    const shareBtn = document.querySelector('.share-btn');
    
    shareBtn.addEventListener('click', function() {
        const shareText = "My wife just said YES to being my Valentine! 💖 I'm the luckiest person in the world!";
        const shareUrl = window.location.href;
        
        if (navigator.share) {
            navigator.share({
                title: 'She Said YES! 💖',
                text: shareText,
                url: shareUrl
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(`${shareText} ${shareUrl}`).then(() => {
                alert('Love story copied to clipboard! Share it with the world! 💕');
            });
        }
    });
}

// Plan date button functionality
function setupPlanDateButton() {
    const planBtn = document.querySelector('.plan-btn');
    
    planBtn.addEventListener('click', function() {
        const suggestions = [
            "Romantic candlelit dinner at home",
            "Recreate our first date",
            "Weekend getaway to a cozy cabin",
            "Dance under the stars in our backyard",
            "Watch our wedding video and look through old photos",
            "Write love letters to each other",
            "Cook a special meal together",
            "Stargazing with hot chocolate",
            "Couple's spa day at home",
            "Sunset picnic"
        ];
        
        const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
        alert(`How about: ${randomSuggestion}? 💖\n\nI'll plan everything, my love!`);
    });
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set initial countdown
    updateCountdown();
    
    // Update countdown every second
    setInterval(updateCountdown, 1000);
    
    // Create background elements
    createFloatingHearts();
    createSparkles();
    
    // Setup button behaviors
    setupNoButton();
    
    // YES button shows success modal
    yesBtn.addEventListener('click', function() {
        showSuccessModal();
        createConfetti();
    });
    
    // Setup modal close button
    closeModal.addEventListener('click', closeSuccessModal);
    
    // Close modal when clicking outside
    successModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeSuccessModal();
        }
    });
    
    // Setup music toggle
    setupMusicToggle();
    
    // Setup celebration buttons
    setupShareButton();
    setupPlanDateButton();
    
    // Add click sound to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', () => playSound('click'));
    });
    
    // Add personalization instructions
    console.log(`
    💖 VALENTINE'S PROPOSAL APP 💖
    
    To personalize this app for your wife:
    
    1. Replace "[Your Name Here]" with your actual name
    2. Change the love notes to your personal reasons
    3. Add your photos:
       - Replace the photo placeholders with actual images
       - Use: <img src="your-photo.jpg" alt="Our memory">
    4. Update the memories section with your actual memories
    5. Change any text to make it more personal
    
    Happy Valentine's Day! Your wife is going to love this!
    `);
});