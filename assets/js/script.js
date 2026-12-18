'use strict'

// element toggle function
const elementToggleFunc = function (elem) {
    elem.classList.toggle('active')
}

// sidebar variables
const sidebar = document.querySelector('[data-sidebar]')
const sidebarBtn = document.querySelector('[data-sidebar-btn]')

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener('click', function () {
    elementToggleFunc(sidebar)
})

// testimonials variables
const testimonialsItem = document.querySelectorAll('[data-testimonials-item]')
const modalContainer = document.querySelector('[data-modal-container]')
const modalCloseBtn = document.querySelector('[data-modal-close-btn]')
const overlay = document.querySelector('[data-overlay]')

// modal variable
const modalImg = document.querySelector('[data-modal-img]')
const modalTitle = document.querySelector('[data-modal-title]')
const modalText = document.querySelector('[data-modal-text]')

// modal toggle function
const testimonialsModalFunc = function () {
    modalContainer.classList.toggle('active')
    overlay.classList.toggle('active')
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {
    testimonialsItem[i].addEventListener('click', function () {
        modalImg.src = this.querySelector('[data-testimonials-avatar]').src
        modalImg.alt = this.querySelector('[data-testimonials-avatar]').alt
        modalTitle.innerHTML = this.querySelector(
            '[data-testimonials-title]'
        ).innerHTML
        modalText.innerHTML = this.querySelector(
            '[data-testimonials-text]'
        ).innerHTML

        testimonialsModalFunc()
    })
}

// projects variables
const projectItem = document.querySelectorAll('[data-project-item]')

// modal toggle function
const projectModalFunc = function () {
    modalContainer.classList.toggle('active')
    overlay.classList.toggle('active')
}

// add click event to all modal items
for (let i = 0; i < projectItem.length; i++) {
    projectItem[i].addEventListener('click', function () {
        modalImg.src = this.querySelector('[data-project-img]').src
        modalImg.alt = this.querySelector('[data-project-img]').alt
        modalTitle.innerHTML = this.querySelector(
            '[data-project-title]'
        ).innerHTML
        modalText.innerHTML = this.querySelector(
            '[data-project-text]'
        ).innerHTML

        testimonialsModalFunc()
    })
}

// add click event to modal close button
modalCloseBtn.addEventListener('click', testimonialsModalFunc)
overlay.addEventListener('click', testimonialsModalFunc)

// project modal variables
const projectModalItems = document.querySelectorAll('[data-project-modal]')

// add click event to all project modal items
for (let i = 0; i < projectModalItems.length; i++) {
    const projectLink = projectModalItems[i].querySelector('.project-link')
    const projectModalOverlay = projectModalItems[i].querySelector('[data-project-modal-overlay]')
    const projectModalClose = projectModalItems[i].querySelector('[data-project-modal-close]')
    
    if (projectLink && projectModalOverlay) {
        projectLink.addEventListener('click', function (e) {
            e.preventDefault()
            // Move modal to body to ensure it's not constrained by parent positioning
            if (projectModalOverlay.parentElement !== document.body) {
                document.body.appendChild(projectModalOverlay)
            }
            projectModalOverlay.classList.add('active')
            document.body.style.overflow = 'hidden'
        })
    }
    
    if (projectModalClose) {
        projectModalClose.addEventListener('click', function (e) {
            e.preventDefault()
            projectModalOverlay.classList.remove('active')
            document.body.style.overflow = ''
            // Move modal back to original position after closing
            setTimeout(() => {
                if (projectModalOverlay.parentElement === document.body) {
                    projectModalItems[i].appendChild(projectModalOverlay)
                }
            }, 400) // Wait for transition to complete
        })
    }
    
    if (projectModalOverlay) {
        projectModalOverlay.addEventListener('click', function (e) {
            if (e.target === projectModalOverlay) {
                projectModalOverlay.classList.remove('active')
                document.body.style.overflow = ''
                // Move modal back to original position after closing
                setTimeout(() => {
                    if (projectModalOverlay.parentElement === document.body) {
                        projectModalItems[i].appendChild(projectModalOverlay)
                    }
                }, 400) // Wait for transition to complete
            }
        })
    }
}

// custom select variables
const select = document.querySelector('[data-select]')
const selectItems = document.querySelectorAll('[data-select-item]')
const selectValue = document.querySelector('[data-selecct-value]')
const filterBtn = document.querySelectorAll('[data-filter-btn]')

select.addEventListener('click', function () {
    elementToggleFunc(this)
})

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
    selectItems[i].addEventListener('click', function () {
        let selectedValue = this.innerText.toLowerCase()
        selectValue.innerText = this.innerText
        elementToggleFunc(select)
        filterFunc(selectedValue)
    })
}

// filter variables
const filterItems = document.querySelectorAll('[data-filter-item]')

const filterFunc = function (selectedValue) {
    for (let i = 0; i < filterItems.length; i++) {
        if (selectedValue === 'all') {
            filterItems[i].classList.add('active')
        } else if (selectedValue === filterItems[i].dataset.category) {
            filterItems[i].classList.add('active')
        } else {
            filterItems[i].classList.remove('active')
        }
    }
}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0]

for (let i = 0; i < filterBtn.length; i++) {
    filterBtn[i].addEventListener('click', function () {
        let selectedValue = this.innerText.toLowerCase()
        selectValue.innerText = this.innerText
        filterFunc(selectedValue)

        lastClickedBtn.classList.remove('active')
        this.classList.add('active')
        lastClickedBtn = this
    })
}

// contact form variables
const form = document.querySelector('[data-form]')
const formInputs = document.querySelectorAll('[data-form-input]')
const formBtn = document.querySelector('[data-form-btn]')

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener('input', function () {
        // check form validation
        if (form.checkValidity()) {
            formBtn.removeAttribute('disabled')
        } else {
            formBtn.setAttribute('disabled', '')
        }
    })
}

// page navigation variables
const navigationLinks = document.querySelectorAll('[data-nav-link]')
const pages = document.querySelectorAll('[data-page]')

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
    navigationLinks[i].addEventListener('click', function () {
        for (let i = 0; i < pages.length; i++) {
            if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
                pages[i].classList.add('active')
                navigationLinks[i].classList.add('active')
                window.scrollTo(0, 0)
            } else {
                pages[i].classList.remove('active')
                navigationLinks[i].classList.remove('active')
            }
        }
    })
}

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let score = 0;
let isPlaying = false;
let dino = { x: 50, y: 130, width: 20, height: 20, dy: 0, jumpForce: 7, gravity: 0.15, grounded: false };
let obstacles = [];
let gameSpeed = 2;

// Control Logic
window.addEventListener('keydown', (e) => { if (e.code === 'Space') jump(); });
canvas.addEventListener('click', jump);

function jump() {
    if (!isPlaying) { isPlaying = true; resetGame(); animate(); }
    if (dino.grounded) { dino.dy = -dino.jumpForce; dino.grounded = false; }
}

function resetGame() {
    score = 0;
    obstacles = [];
    dino.y = 130;
    dino.dy = 0;
}

function animate() {
    if (!isPlaying) return;
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    dino.dy += dino.gravity;
    dino.y += dino.dy;
    if (dino.y > 130) { dino.y = 130; dino.dy = 0; dino.grounded = true; }

    // Draw Dino (Green to match your site)
    ctx.fillStyle = '#d0fbe0'; // Match your --orange-yellow-crayola vibe
    ctx.fillRect(dino.x, dino.y, dino.width, dino.height);

    // Obstacle Logic
    if (Math.random() < 0.005) obstacles.push({ x: canvas.width, y: 130, width: 20, height: 20 });
    
    obstacles.forEach((obs, index) => {
        obs.x -= gameSpeed;
        ctx.fillStyle = '#ffd75f'; // Contrast color
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

        // Collision Detection
        if (dino.x < obs.x + obs.width && dino.x + dino.width > obs.x &&
            dino.y < obs.y + obs.height && dino.y + dino.height > obs.y) {
            isPlaying = false;
            alert("Game Over! Score: " + score);
        }
        if (obs.x + obs.width < 0) { obstacles.splice(index, 1); score++; }
    });
}
