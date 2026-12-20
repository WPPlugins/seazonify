// Gulal Vayu (Holi) Effect for Seazonify Controller
const gulalVayuEffect = {
    name: "Holi Splash",
    description: "Hyper-realistic colored water balloons bursting on screen with viscous, organic liquid physics in cinematic slow motion.",
    icon: "🔫",
    type: "visual",
    author: "Md Mim Akhtar",
    thumbnail: "",
    version: "2.2.2",
    license: "https://seazonify.com/license",
    created: "2026-01-25",
    category: "festive",
    tags: ["holi", "colors", "water", "splash", "drip", "realistic", "liquid", "slowmo"],
    css: `
    .szfy-gulal-container-v2-2-2 {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
      font-family: 'Inter', sans-serif;
      /* CSS Filter for Metaball Effect */
      filter: url('#szfy-liquid-filter');
    }
    #szfy-gulal-canvas-v2-2-2 {
      width: 100%;
      height: 100%;
      display: block;
    }
    `,
    html: `
    <div class="szfy-gulal-container-v2-2-2" id="szfy-gulal-container-v2-2-2">
      <canvas id="szfy-gulal-canvas-v2-2-2"></canvas>
      <!-- SVG Filter for Liquid Merging -->
      <svg style="visibility: hidden; position: absolute;" width="0" height="0" xmlns="http://www.w3.org/2000/svg" version="1.1">
        <defs>
          <filter id="szfy-liquid-filter">
            <!-- Blur the alpha channel -->
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
            <!-- Threshold the alpha to create sharp edges -->
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -11" result="goo" />
            <!-- Composite with original to keep colors sane? Actually pure goo is better -->
            <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
          </filter>
        </defs>
      </svg>
    </div>
    `,
    js: `
    (function() {
      // Cleanup
      if (typeof window.szfyGulalCleanup === 'function') {
          try { window.szfyGulalCleanup(); } catch(e) { console.error(e); }
      }
      const oldIDs = ['szfy-gulal-container-v1', 'szfy-gulal-container-v1-1', 'szfy-gulal-container-v1-2', 'szfy-gulal-container-v2', 'szfy-gulal-container-v2-1', 'szfy-gulal-container-v2-2', 'szfy-gulal-container-v2-2-1'];
      oldIDs.forEach(id => {
         const old = document.getElementById(id);
         if (old) old.remove();
      });

      const container = document.getElementById('szfy-gulal-container-v2-2-2');
      const canvas = document.getElementById('szfy-gulal-canvas-v2-2-2');
      if (!container || !canvas) return;

      const ctx = canvas.getContext('2d', { alpha: true });
      let width, height;
      let animationId = null;
      let time = 0;
      let scaleFactor = 1;

      // Deep Liquid Palette
      const palette = [
          '#FF0055', // Magenta Red
          '#FFCC00', // Deep Yellow
          '#00DD44', // Green
          '#0099FF', // Blue
          '#9900CC', // Violet
          '#FF5500'  // Orange
      ];

      function resize() {
          width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
          height = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
          if (!width) width = 1000;
          if (!height) height = 800;

          const dpr = 1; 
          canvas.width = width * dpr;
          canvas.height = height * dpr;
          ctx.setTransform(1, 0, 0, 1, 0, 0); 
          ctx.scale(dpr, dpr);
          
          scaleFactor = Math.min(width, height) / 1000;
          
          init();
      }
      window.addEventListener('resize', resize);

      // PARTICLE SYSTEM for liquid sim
      class LiquidParticle {
          constructor(x, y, color, size, velocity) {
              this.x = x;
              this.y = y;
              this.color = color;
              this.radius = size * (0.8 + Math.random() * 0.4);
              this.vx = velocity.x;
              this.vy = velocity.y;
              // Super Slow Motion Physics
              this.gravity = 0.05; // Was 0.15
              this.friction = 0.99; // Glides forever
              this.life = 1.0;
              this.decay = 0.0005 + Math.random() * 0.001; // Takes many seconds to fade
              
              // Runoff state
              this.stuck = false;
              this.runoffSpeed = 0;
          }
          
          update() {
              if (this.stuck) {
                  // Runoff physics (slow drip)
                  this.runoffSpeed += 0.005; // Barely accelerates
                  if(this.runoffSpeed > 0.5) this.runoffSpeed = 0.5; // Cap speed very low
                  this.y += this.runoffSpeed;
                  this.life -= this.decay * 3; 
                  this.radius *= 0.998; 
              } else {
                  // Flight physics
                  this.vy += this.gravity;
                  this.vx *= this.friction;
                  this.vy *= this.friction;
                  
                  this.x += this.vx;
                  this.y += this.vy;
              }
              
              if (this.life <= 0 || this.y > height + 50) return false;
              return true;
          }
          
          draw() {
              ctx.beginPath();
              ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
              ctx.fillStyle = this.color;
              ctx.fill();
              
              // Specular Highlight
              ctx.beginPath();
              ctx.arc(this.x - this.radius*0.3, this.y - this.radius*0.3, this.radius*0.3, 0, Math.PI * 2);
              ctx.fillStyle = "rgba(255,255,255,0.4)";
              ctx.fill();
          }
      }

      class IncomingProjectile {
          constructor() {
              this.reset();
          }
          
          reset() {
              this.active = true;
              this.color = palette[Math.floor(Math.random() * palette.length)];
              
              const tx = width * 0.2 + Math.random() * width * 0.6;
              const ty = height * 0.2 + Math.random() * height * 0.6;
              this.target = {x: tx, y: ty};
              
              const side = Math.floor(Math.random() * 4);
              if (side===0) { this.x = -50; this.y = Math.random()*height; }
              else if (side===1) { this.x = width+50; this.y = Math.random()*height; }
              else if (side===2) { this.x = Math.random()*width; this.y = -50; }
              else { this.x = Math.random()*width; this.y = height+50; }
              
              const dx = this.target.x - this.x;
              const dy = this.target.y - this.y;
              const dist = Math.hypot(dx, dy);
              const speed = 4; // Super Slow Incoming (Was 8, originally 25)
              
              this.vx = (dx / dist) * speed;
              this.vy = (dy / dist) * speed;
              this.radius = 20; 
          }
          
          update() {
              if (!this.active) return;
              this.x += this.vx;
              this.y += this.vy;
              this.vy += 0.02; // Tiny gravity arc
              
              const dx = this.x - this.target.x;
              const dy = this.y - this.target.y;
              
              if (this.x > 0 && this.x < width && this.y > 0 && this.y < height) {
                 if (Math.hypot(dx, dy) < 40) {
                     this.explode();
                 }
              }
              if (this.y > height + 200) this.active = false;
          }
          
          explode() {
              this.active = false;
              const particleCount = 50;
              for(let i=0; i<particleCount; i++) {
                  const angle = Math.random() * Math.PI * 2;
                  const force = Math.random() * 2; // Very weak explosion force (Was 3)
                  const vx = Math.cos(angle) * force + this.vx * 0.5; // Keep momentum
                  const vy = Math.sin(angle) * force + this.vy * 0.5;
                  
                  particles.push(new LiquidParticle(
                      this.x + (Math.random()-0.5)*20, 
                      this.y + (Math.random()-0.5)*20, 
                      this.color, 
                      10 + Math.random() * 10, 
                      {x: vx, y: vy}
                  ));
              }
              
              const dripCount = 5;
              for(let i=0; i<dripCount; i++) {
                   const p = new LiquidParticle(
                       this.x + (Math.random()-0.5)*40,
                       this.y + (Math.random()-0.5)*40,
                       this.color,
                       8 + Math.random() * 8,
                       {x:0, y:0}
                   );
                   p.stuck = true;
                   p.runoffSpeed = Math.random() * 0.2; 
                   particles.push(p);
              }
          }
          
          draw() {
              if (!this.active) return;
              ctx.fillStyle = this.color;
              ctx.beginPath();
              ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2);
              ctx.fill();
          }
      }

      let projectiles = [];
      let particles = [];
      let spawnTimer = 0;

      function init() {
          projectiles = [];
          particles = [];
      }

      function animateFrame() {
          time++;
          ctx.clearRect(0, 0, width, height);
          
          spawnTimer++;
          if (spawnTimer > 200) { // Very infrequent spawns (approx every 3.5s)
              projectiles.push(new IncomingProjectile());
              spawnTimer = 0;
          }
          
          for(let i=particles.length-1; i>=0; i--) {
              const p = particles[i];
              const alive = p.update();
              if (alive) p.draw();
              else particles.splice(i, 1);
          }
          
          projectiles.forEach(p => { p.update(); p.draw(); });

          animationId = requestAnimationFrame(animateFrame);
      }
      
      resize();
      animateFrame();
      
      window.addEventListener('mousedown', (e) => {
           const p = new IncomingProjectile();
           p.x = width/2; p.y = height + 50; 
           p.target = {x: e.clientX, y: e.clientY};
           p.reset = function(){}; 
           const dx = p.target.x - p.x;
           const dy = p.target.y - p.y;
           const dist = Math.hypot(dx, dy);
           const speed = 4; // Slow manual throw
           p.vx = (dx/dist)*speed; 
           p.vy = (dy/dist)*speed;
           projectiles.push(p);
      });

      window.szfyGulalCleanup = function() {
          if (animationId) cancelAnimationFrame(animationId);
          window.removeEventListener('resize', resize);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          if (container) container.remove();
      };
    })();
    `
};

if (typeof window !== 'undefined' && window.SeazonifyController) {
    window.SeazonifyController.injectVisualEffect(gulalVayuEffect);
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { visual: gulalVayuEffect };
}
