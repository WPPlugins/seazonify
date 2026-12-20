// Independence Day (India) Effect v2.0.0 for Seazonify Controller
// "Bharat: The Celestial Spirit" - A state-of-the-art cinematic galactic celebration.
// VIBRANCY OVERHAUL: High-contrast glows, Electric Tricolor Nebula, and Interactive Supernovae.
// Compatible with SeazonifyController.injectVisualEffect()

const celestialBharatEffect = {
  name: "Bharat: The Celestial Spirit",
  description: "An 'out-of-the-world' cinematic celebration of India's freedom. Features a glowing star-field forming the map of India, an electric tricolor nebula painted by your cursor, and a brilliant Ashoka Quasar. Experience the voyage of a nation into the future of the cosmos.",
  author: "Md Mim Akhtar",
  type: "visual",
  icon: "🌌",
  thumbnail: "",
  license: "https://seazonify.com/license",
  version: "2.0.0",
  created: "2026-03-10",
  category: "holiday",
  tags: ["independence", "india", "galactic", "nebula", "cosmos", "premium", "freedom", "isro"],
  css: `
    .szfy-celestial-container {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
      background: #000; /* Deep black for maximum vibrancy */
    }

    /* ── Electric Quasar Core ── */
    .szfy-celestial-quasar {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 500px; height: 500px;
      background: radial-gradient(circle, rgba(0, 150, 255, 0.4) 0%, rgba(0, 40, 150, 0.1) 60%, transparent 80%);
      z-index: 10;
      pointer-events: none;
      border-radius: 50%;
      animation: szfyQuasarBlast 8s ease-in-out infinite;
      filter: blur(20px);
    }

    @keyframes szfyQuasarBlast {
      0%, 100% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.4; }
      50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.8; }
    }

    /* ── Reduced motion ── */
    @media (prefers-reduced-motion: reduce) {
      .szfy-celestial-container { background: #000 !important; }
      .szfy-celestial-quasar { display: none !important; }
    }
  `,
  html: '<div class="szfy-celestial-container" id="szfy-celestial-container"><div class="szfy-celestial-quasar"></div></div>',
  js: `
    (function() {
      var container = document.getElementById('szfy-celestial-container');
      if (!container) return;

      var canvas = document.createElement('canvas');
      canvas.style.cssText = 'position:absolute; top:0; left:0; width:100%; height:100%; z-index:20;';
      container.appendChild(canvas);
      var ctx = canvas.getContext('2d');

      var paused = false;
      var lastX = 0, lastY = 0;
      var particles = [];
      var stars = [];
      var comets = [];
      var mapStars = [];
      var explosions = [];

      function resize() {
        var dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);
        initStars();
      }
      window.addEventListener('resize', resize);
      resize();

      const indiaOutline = [
        [0.48, 0.12], [0.52, 0.12], [0.55, 0.18], [0.60, 0.22], [0.65, 0.28], [0.68, 0.35],
        [0.74, 0.42], [0.78, 0.50], [0.72, 0.58], [0.68, 0.65], [0.60, 0.78], [0.54, 0.88],
        [0.5, 0.95], [0.46, 0.88], [0.40, 0.78], [0.32, 0.65], [0.28, 0.58], [0.22, 0.50],
        [0.26, 0.42], [0.32, 0.35], [0.35, 0.28], [0.40, 0.22], [0.45, 0.18]
      ];

      function initStars() {
        stars = [];
        for (var i = 0; i < 250; i++) {
          stars.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: 0.5 + Math.random() * 1.5,
            opacity: Math.random(),
            twinkle: 0.02 + Math.random() * 0.05
          });
        }
        
        mapStars = [];
        indiaOutline.forEach((coord, idx) => {
          mapStars.push({
            tx: coord[0] * window.innerWidth,
            ty: (coord[1] * 0.9 + 0.05) * window.innerHeight,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: 3 + Math.random() * 3,
            phase: Math.random() * Math.PI * 2
          });
        });
      }

      function createNebula(x, y, dx, dy) {
        var count = Math.min(Math.abs(dx + dy) * 3, 15);
        for(var i=0; i<count; i++) {
          var type = Math.floor(Math.random() * 3);
          var color = type === 0 ? '255, 171, 64' : (type === 1 ? '255, 255, 255' : '46, 125, 50');
          particles.push({
            x: x, y: y,
            vx: (dx * 0.15) + (Math.random() - 0.5) * 4,
            vy: (dy * 0.15) + (Math.random() - 0.5) * 4,
            life: 1.0,
            decay: 0.008 + Math.random() * 0.015,
            size: 30 + Math.random() * 60,
            color: color
          });
        }
      }

      function triggerSupernova(x, y) {
        for(var i=0; i<40; i++) {
          var type = Math.floor(Math.random() * 3);
          var color = type === 0 ? '255, 171, 64' : (type === 1 ? '255, 255, 255' : '46, 125, 50');
          var angle = Math.random() * Math.PI * 2;
          var speed = 2 + Math.random() * 8;
          explosions.push({
            x: x, y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1.0,
            size: 2 + Math.random() * 4,
            color: color
          });
        }
      }

      function spawnComet() {
        if(comets.length > 2) return;
        comets.push({
          x: -150, y: Math.random() * window.innerHeight,
          vx: 8 + Math.random() * 12,
          vy: (Math.random() - 0.5) * 4,
          trail: []
        });
      }
      setInterval(spawnComet, 3500);

      function draw() {
        if (paused) { requestAnimationFrame(draw); return; }
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        ctx.globalCompositeOperation = 'source-over';
        
        // 1. Twinkling Stars
        ctx.fillStyle = '#fff';
        stars.forEach(s => {
          s.opacity += Math.sin(Date.now() * 0.002 + s.x) * 0.02;
          ctx.globalAlpha = Math.max(0.1, Math.min(1, s.opacity));
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        });

        // 2. India Constellation Map (High Contrast Cyan)
        mapStars.forEach((s, idx) => {
          s.x += (s.tx - s.x) * 0.04;
          s.y += (s.ty - s.y) * 0.04;
          var pulse = 0.4 + Math.sin(Date.now() * 0.004 + idx) * 0.4;
          ctx.shadowBlur = 15;
          ctx.shadowColor = '#00E5FF';
          ctx.fillStyle = 'rgba(200, 255, 255, ' + (0.5 + pulse) + ')';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        // 3. Ashoka Quasar (Electric Glow)
        ctx.save();
        ctx.translate(window.innerWidth/2, window.innerHeight/2);
        ctx.rotate(Date.now() * 0.0003);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for(var i=0; i<24; i++) {
          var a = (i * Math.PI * 2) / 24;
          ctx.moveTo(0,0);
          ctx.lineTo(Math.cos(a) * 160, Math.sin(a) * 160);
          ctx.arc(Math.cos(a) * 165, Math.sin(a) * 165, 2, 0, Math.PI*2);
        }
        ctx.stroke();
        ctx.restore();

        // 4. Nebula (Vibrant & Additive)
        ctx.globalCompositeOperation = 'lighter';
        for(var i = particles.length - 1; i >= 0; i--) {
          var p = particles[i];
          p.x += p.vx; p.y += p.vy; p.life -= p.decay;
          if(p.life <= 0) { particles.splice(i, 1); continue; }
          
          var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          g.addColorStop(0, 'rgba(' + p.color + ',' + p.life * 0.7 + ')');
          g.addColorStop(0.5, 'rgba(' + p.color + ',' + p.life * 0.2 + ')');
          g.addColorStop(1, 'rgba(' + p.color + ', 0)');
          ctx.fillStyle = g;
          ctx.fillRect(p.x - p.size, p.y - p.size, p.size*2, p.size*2);
        }

        // 5. Supernova Explosions
        for(var i = explosions.length - 1; i >= 0; i--) {
          var e = explosions[i];
          e.x += e.vx; e.y += e.vy; e.life -= 0.015;
          if(e.life <= 0) { explosions.splice(i, 1); continue; }
          ctx.fillStyle = 'rgba(' + e.color + ',' + e.life + ')';
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.size * e.life, 0, Math.PI*2);
          ctx.fill();
        }

        // 6. ISRO Comets with Spark Trails
        ctx.globalCompositeOperation = 'source-over';
        comets.forEach((c, idx) => {
          c.x += c.vx; c.y += c.vy;
          c.trail.push({x: c.x, y: c.y});
          if(c.trail.length > 25) c.trail.shift();
          
          ctx.lineWidth = 3;
          ctx.lineCap = 'round';
          for(var j=1; j<c.trail.length; j++) {
            var step = j/c.trail.length;
            var col = j < 10 ? '#FF9100' : (j < 18 ? '#fff' : '#00E676');
            ctx.strokeStyle = col;
            ctx.globalAlpha = step * 0.8;
            ctx.beginPath();
            ctx.moveTo(c.trail[j-1].x, c.trail[j-1].y);
            ctx.lineTo(c.trail[j].x, c.trail[j].y);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;

          if(Math.random() < 0.3) {
             explosions.push({
               x: c.x, y: c.y, vx: -c.vx * 0.2, vy: (Math.random()-0.5)*2,
               life: 0.6, size: 1.5, color: '255,255,255'
             });
          }
        });
        comets = comets.filter(c => c.x < window.innerWidth + 300);

        requestAnimationFrame(draw);
      }

      window.addEventListener('mousemove', function(e) {
        var dx = e.clientX - lastX;
        var dy = e.clientY - lastY;
        createNebula(e.clientX, e.clientY, dx, dy);
        lastX = e.clientX; lastY = e.clientY;
      });

      window.addEventListener('mousedown', function(e) {
        triggerSupernova(e.clientX, e.clientY);
      });

      function setupCinematicOverlay() {
        var overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; display:flex; align-items:center; justify-content:center; z-index:20000; opacity:0; transition:opacity 1.5s ease; background:rgba(0, 0, 0, 0.6); backdrop-filter:blur(15px); pointer-events:auto;';
        
        var card = document.createElement('div');
        var cardW = isMobile ? '88%' : '560px';
        card.style.cssText = 'position:relative; width:'+cardW+'; background:#fefefe; border-radius:40px; padding:60px 40px; text-align:center; box-shadow:0 40px 120px rgba(0,0,0,0.5); transform:translateY(40px); transition:transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);';
        
        card.innerHTML = \`
          <div style="width:100px; height:100px; margin:0 auto 30px auto; border:2px solid #000080; border-radius:50%; display:flex; align-items:center; justify-content:center; animation:spin 10s linear infinite;">
             <div style="width:2px; height:80px; background:#000080; transform:rotate(45deg);"></div>
             <div style="width:2px; height:80px; background:#000080; transform:rotate(-45deg);"></div>
             <div style="position:absolute; width:10px; height:10px; background:#000080; border-radius:50%;"></div>
          </div>
          <style>@keyframes spin { from {transform:rotate(0deg);} to {transform:rotate(360deg);} }</style>
          <h1 style="margin:0; font-family:sans-serif; font-weight:900; font-size:42px; color:#1A237E; letter-spacing:-1px;">BHARAT</h1>
          <p style="margin:5px 0 30px 0; font-family:'Playfair Display', serif; font-size:20px; color:#5C6BC0; font-style:italic;">The Celestial Spirit</p>
          <div style="display:flex; justify-content:center; gap:10px; margin-bottom:30px;">
            <div style="width:40px; height:4px; background:#FF9933; border-radius:2px;"></div>
            <div style="width:40px; height:4px; background:#fff; border:1px solid #ddd; border-radius:2px;"></div>
            <div style="width:40px; height:4px; background:#128807; border-radius:2px;"></div>
          </div>
          <p style="margin:0; font-family:sans-serif; color:#455A64; font-size:17px; line-height:1.7; max-width:440px; margin:0 auto;">Celebrating the extraordinary journey of absolute freedom across the eternal cosmic horizon.</p>
        \`;
        
        overlay.appendChild(card);
        container.appendChild(overlay);
        setTimeout(() => { overlay.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 1000);
        overlay.onclick = () => { overlay.style.opacity = '0'; setTimeout(() => container.removeChild(overlay), 1500); };
      }

      function init() {
        draw();
        setTimeout(setupCinematicOverlay, 3000);
      }

      init();

      window.szfyCelestialCleanup = function() {
        paused = true;
        window.removeEventListener('resize', resize);
        if (container) container.innerHTML = '';
      };
    })();
  `
};

if (typeof window !== 'undefined' && window.SeazonifyController) {
  window.SeazonifyController.injectVisualEffect(celestialBharatEffect);
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = celestialBharatEffect;
}
