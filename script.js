// Music
function playMusic() {
  document.getElementById("music").play();
}

// Fireworks
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

function launchFireworks() {
  for (let i = 0; i < 80; i++) {
    fireworks.push({
      x: canvas.width / 2,
      y: canvas.height,
      vx: (Math.random() - 0.5) * 6,
      vy: Math.random() * -8 - 6,
      radius: Math.random() * 3 + 2,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`
    });
  }
  animateFireworks();
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  fireworks.forEach((f, i) => {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
    ctx.fillStyle = f.color;
    ctx.fill();

    f.x += f.vx;
    f.y += f.vy;
    f.vy += 0.1;

    if (f.y > canvas.height) fireworks.splice(i, 1);
  });

  if (fireworks.length > 0) {
    requestAnimationFrame(animateFireworks);
  }
}
