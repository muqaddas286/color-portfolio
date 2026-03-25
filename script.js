// Modal Functions
function openModal(id) {
    document.getElementById(id).style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

// Close on outside click
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = "none";
    }
}

// Smooth Mouse Parallax for 3D Feel
document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) { // Only on desktop
        const x = (window.innerWidth / 2 - e.pageX) / 40;
        const y = (window.innerHeight / 2 - e.pageY) / 40;
        
        document.querySelector('.box-1').style.transform = `translate(${x}px, ${y}px) rotate(10deg)`;
        document.querySelector('.box-2').style.transform = `translate(${-x}px, ${-y}px) rotate(-10deg)`;
    }
});