const bgImage = document.createElement('div');
const backgroundElement = document.getElementsByClassName("background")[0];
const backgroundImage = getComputedStyle(backgroundElement).backgroundImage;

bgImage.style.cssText = `
  position: absolute;
  inset: -20px;
  background-image: ${backgroundImage};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: -50;
`;

backgroundElement.style.backgroundImage = "none";

const homepage = document.getElementById("homepage");
homepage.style.position = "relative";
homepage.style.overflow = "hidden";
homepage.appendChild(bgImage);

const amplitude = 2.5;
const ease = 0.02;
const scale = 1.05;

let currentX = 0, currentY = 0;
let targetX = 0, targetY = 0;
let animationId = null;

function onMouseMove(e) {
  if (homepage.style.display === 'none') {
    document.removeEventListener('mousemove', onMouseMove);
    cancelAnimationFrame(animationId);
    return;
  }
  targetX = (e.clientX / window.innerWidth - 0.5) * 20 * amplitude;
  targetY = (e.clientY / window.innerHeight - 0.5) * 20 * amplitude;
}

function animate() {
  currentX += (targetX - currentX) * ease;
  currentY += (targetY - currentY) * ease;
  bgImage.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
  animationId = requestAnimationFrame(animate);
}

document.addEventListener('mousemove', onMouseMove);
animate();