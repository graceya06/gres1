// Welcome modal typing effect
const welcomeName = document.getElementById("welcomeName");
const welcomeRole = document.getElementById("welcomeRole");
const welcomeMessage = document.getElementById("welcomeMessage");

const nameText = "Graceya Reyvanita";
const roleText = "Digital Marketing Specialist";
const messageText = "Selamat datang di portofolio saya ✨";

let i = 0;
function typeText(el, text, speed = 60, callback) {
    el.innerHTML = "";
    i = 0;
    (function loop() {
        if (i < text.length) {
            el.innerHTML += text.charAt(i);
            i++;
            setTimeout(loop, speed);
        } else if (callback) {
            callback();
        }
    })();
}

// Start typing sequence for welcome
if (welcomeName && welcomeRole) {
    typeText(welcomeName, nameText, 80, () => {
        setTimeout(() => {
            typeText(welcomeRole, roleText, 60, () => {
                setTimeout(() => {
                    if (welcomeMessage) {
                        welcomeMessage.innerHTML = messageText;
                        welcomeMessage.style.opacity = "1";
                    }
                }, 300);
            });
        }, 400);
    });
}

// Reveal profile and hide welcome modal
function revealProfile() {
    const modal = document.getElementById("welcomeModal");
    const header = document.getElementById("siteHeader");
    const content = document.getElementById("mainContent");
    
    if (modal) {
        modal.style.transition = "opacity 0.6s ease";
        modal.style.opacity = "0";
        modal.style.pointerEvents = "none";
        
        setTimeout(() => {
            modal.classList.remove("active");
        }, 600);
    }
    
    if (header && content) {
        header.style.transition = "opacity 0.6s ease";
        content.style.transition = "opacity 0.6s ease";
        header.style.opacity = "1";
        content.style.opacity = "1";
        header.style.pointerEvents = "auto";
        content.style.pointerEvents = "auto";
    }
    
    // Smooth scroll to home
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
}


