const imageInput = document.getElementById('imageInput');
const carousel = document.getElementById('carousel');

let rotationAngle = 0;
let isDragging = false;
let startX = 0;
let currentRotation = 0;
let autoRotate = true;

// ১. গ্যালারি থেকে ছবি লোড করা
imageInput.addEventListener('change', function(e) {
    const files = e.target.files;
    if (files.length === 0) return;
    
    carousel.innerHTML = ''; // আগের ছবি মুছে ফেলা
    const total = files.length;
    const angleStep = 360 / total;
    const radius = Math.max(250, total * 40); // ছবির সংখ্যা অনুযায়ী দূরত্ব ঠিক করা

    for (let i = 0; i < total; i++) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const card = document.createElement('div');
            card.className = 'card';
            card.style.transform = `rotateY(${i * angleStep}deg) translateZ(${radius}px)`;
            card.innerHTML = `<img src="${event.target.result}">`;
            carousel.appendChild(card);
        }
        reader.readAsDataURL(files[i]);
    }
});

// ২. অটো-রোটেশন ফাংশন
function animate() {
    if (!isDragging && autoRotate) {
        rotationAngle -= 0.5; // ঘোরার গতি
        carousel.style.transform = `rotateY(${rotationAngle}deg)`;
    }
    requestAnimationFrame(animate);
}
animate();

// ৩. টাচ এবং সোয়াইপ কন্ট্রোল (Mobile & Desktop)
window.addEventListener('mousedown', dragStart);
window.addEventListener('touchstart', dragStart);

window.addEventListener('mousemove', dragMove);
window.addEventListener('touchmove', dragMove);

window.addEventListener('mouseup', dragEnd);
window.addEventListener('touchend', dragEnd);

function dragStart(e) {
    isDragging = true;
    autoRotate = false; // ড্র্যাগ করার সময় অটো-ঘোরা বন্ধ
    startX = e.pageX || e.touches[0].pageX;
    currentRotation = rotationAngle;
}

function dragMove(e) {
    if (!isDragging) return;
    const x = e.pageX || e.touches[0].pageX;
    const walk = (x - startX) * 0.5; // ড্র্যাগ সেনসিটিভিটি
    rotationAngle = currentRotation + walk;
    carousel.style.transform = `rotateY(${rotationAngle}deg)`;
}

function dragEnd() {
    isDragging = false;
    // ২ সেকেন্ড পর আবার অটো-ঘোরা শুরু হবে
    setTimeout(() => { if(!isDragging) autoRotate = true; }, 2000);
}
