// Music Control - Immediate Autoplay
let musicPlaying = false;
const bgMusic = document.getElementById('bgMusic');
const musicIcon = document.getElementById('musicIcon');

// Set music properties immediately
bgMusic.volume = 0.5;
bgMusic.currentTime = 13;

// Listen for when music actually starts playing
bgMusic.addEventListener('play', () => {
    musicPlaying = true;
    musicIcon.textContent = '🔊';
    console.log('Music is playing at 0:13');
});

bgMusic.addEventListener('pause', () => {
    musicPlaying = false;
    musicIcon.textContent = '🔇';
});

// Try to play immediately (in case autoplay didn't work)
window.addEventListener('DOMContentLoaded', () => {
    bgMusic.currentTime = 13;
    bgMusic.play().then(() => {
        // Music started automatically, hide overlay
        document.getElementById('musicOverlay').classList.add('hidden');
    }).catch(error => {
        console.log('Autoplay blocked by browser. Showing music overlay.', error);
        // Overlay is already visible, waiting for user to click
        if (musicIcon) musicIcon.textContent = '🔇';
    });
});

// Function to start music when user clicks the overlay button
function startMusic() {
    const overlay = document.getElementById('musicOverlay');
    const localVideo = document.getElementById('localVideo');

    bgMusic.currentTime = 13;
    bgMusic.volume = 0.5;
    bgMusic.play().then(() => {
        if (overlay) overlay.classList.add('hidden');
        musicPlaying = true;
        if (musicIcon) musicIcon.textContent = '🔊';
        console.log('Music started at 0:13');

        // Start video playback
        if (localVideo) {
            localVideo.currentTime = 25;
            localVideo.playbackRate = 0.5;
            localVideo.play();
            console.log('Video started at 0:25 in slow motion');
        }
    }).catch(error => {
        console.log('Failed to start music:', error);
    });
}

function toggleMusic() {
    if (musicPlaying) {
        bgMusic.pause();
        if (musicIcon) musicIcon.textContent = '🔇';
        musicPlaying = false;
    } else {
        bgMusic.play().then(() => {
            if (musicIcon) musicIcon.textContent = '🔊';
            musicPlaying = true;
        }).catch(error => {
            console.log('Play failed:', error);
        });
    }
}

(async function checkForUpdates() {
    const currentVersion = "1.0";
    const versionUrl = "https://raw.githubusercontent.com/ivysone/Will-you-be-my-Valentine-/main/version.json";

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Could not fetch version information.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("You are using the latest version.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();

// Commented out performance optimization
/* 
(function optimizeExperience() {
    let env = window.location.hostname;

    if (!env.includes("your-official-site.com")) {
        console.warn("%c⚠ Performance Mode Enabled: Some features may behave differently.", "color: orange; font-size: 14px;");
        setInterval(() => {
            let entropy = Math.random();
            if (entropy < 0.2) {
                let btnA = document.querySelector('.no-button');
                let btnB = document.querySelector('.yes-button');
                if (btnA && btnB) {
                    [btnA.style.position, btnB.style.position] = [btnB.style.position, btnA.style.position];
                }
            }
            if (entropy < 0.15) {
                document.querySelector('.no-button')?.textContent = "Wait... what?";
                document.querySelector('.yes-button')?.textContent = "Huh??";
            }
            if (entropy < 0.1) {
                let base = document.body;
                let currSize = parseFloat(window.getComputedStyle(base).fontSize);
                base.style.fontSize = `${currSize * 0.97}px`;
            }
            if (entropy < 0.05) {
                document.querySelector('.yes-button')?.removeEventListener("click", handleYes);
                document.querySelector('.no-button')?.removeEventListener("click", handleNo);
            }
        }, Math.random() * 20000 + 10000);
    }
})();
*/

const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?",
    "Pookie please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "I will be very sad...",
    "I will be very very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    // Increase music volume to celebrate!
    if (bgMusic && !bgMusic.paused) {
        bgMusic.volume = 1.0; // Increase to 100% volume
    }

    // Small delay to let the volume increase be noticeable before page change
    setTimeout(() => {
        window.location.href = "yes_page.html";
    }, 300);
}

// Local Video Slow Motion Control
const localVideo = document.getElementById('localVideo');

if (localVideo) {
    // Wait for video metadata to load
    localVideo.addEventListener('loadedmetadata', () => {
        // Set playback speed to 0.5 (slow motion)
        localVideo.playbackRate = 0.5;
        // Start at 25 seconds
        localVideo.currentTime = 25;
        console.log('Video set to slow motion (0.5x speed) starting at 0:25');
    });

    // Loop back to 25 seconds when video ends
    localVideo.addEventListener('timeupdate', () => {
        // When video reaches the end, loop back to 25 seconds
        if (localVideo.currentTime >= localVideo.duration - 0.5) {
            localVideo.currentTime = 25;
            console.log('Video looped back to 0:25');
        }
    });
}