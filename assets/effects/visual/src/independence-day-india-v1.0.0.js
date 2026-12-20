// Independence Day (India) Effect v1.0.0 for Seazonify Controller
// "Tiranga Freedom: The Living Spirit" - A premium, soulful celebration of national pride.
// Features: Liquid Silk Tricolor background, Pulsing Ashoka Chakra, Shanti Doves, and Floral Rain.
// Performance-optimized for cinematic impact without blocking content.
// Compatible with SeazonifyController.injectVisualEffect()

const independenceDayIndiaEffect = {
    name: "Independence Day (India)",
    description: "A majestic and premium celebration of India's Independence Day. Features a weaving liquid tricolor silk background, a spiritual Ashoka Chakra pulse, and white doves of peace flying across a serene atmosphere. Includes a tricolor floral tribute of Jasmine and Marigold.",
    author: "Md Mim Akhtar",
    type: "visual",
    icon: "🇮🇳",
    thumbnail: "", // Patriotic India background vibe
    license: "https://seazonify.com/license",
    version: "1.0.0",
    created: "2026-03-10",
    category: "holiday",
    tags: ["independence", "india", "tiranga", "patriotic", "august15", "national", "premium", "freedom"],
    css: `
    .szfy-i-day-container {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
      /* Soft base atmosphere */
      background: linear-gradient(to bottom, rgba(255, 153, 51, 0.05), transparent 40%, rgba(18, 136, 7, 0.05));
    }

    /* ── Ashoka Chakra Pulse ── */
    .szfy-i-day-chakra {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 400px; height: 400px;
      opacity: 0.08;
      z-index: 10;
      animation: szfyChakraRotate 60s linear infinite, szfyChakraPulse 4s ease-in-out infinite;
    }

    @keyframes szfyChakraRotate {
      from { transform: translate(-50%, -50%) rotate(0deg); }
      to { transform: translate(-50%, -50%) rotate(360deg); }
    }
    @keyframes szfyChakraPulse {
      0%, 100% { opacity: 0.08; transform: translate(-50%, -50%) rotate(var(--rot)) scale(1); }
      50% { opacity: 0.15; transform: translate(-50%, -50%) rotate(var(--rot)) scale(1.1); }
    }

    /* ── Shanti Dove (Freedom Bird) ── */
    .szfy-i-day-dove {
      position: absolute;
      pointer-events: none;
      z-index: 120;
      will-change: transform;
    }
    .szfy-i-day-dove svg {
      width: 100%; height: auto;
      filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
    }

    /* ── Tricolor Floral Rain ── */
    .szfy-i-day-petal {
      position: absolute;
      pointer-events: none;
      z-index: 110;
      will-change: transform, opacity;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
    }

    /* ── Reduced motion ── */
    @media (prefers-reduced-motion: reduce) {
      .szfy-i-day-chakra, .szfy-i-day-dove, .szfy-i-day-petal {
        animation: none !important;
        display: none !important;
      }
    }
  `,
    html: '<div class="szfy-i-day-container" id="szfy-i-day-container"></div>',
    js: `
    (function() {
      var container = document.getElementById('szfy-i-day-container');
      if (!container) return;

      var paused = false;
      var isMobile = window.innerWidth < 768;
      var activePetals = 0;
      var MAX_PETALS = isMobile ? 15 : 30;

      /* ── SVG Assets ── */
      function getChakraSVG() {
        return \`<svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill="none" stroke="#000080" stroke-width="2" />
          <circle cx="50" cy="50" r="8" fill="none" stroke="#000080" stroke-width="1.5" />
          <g stroke="#000080" stroke-width="1.5">
            \${Array.from({length: 24}).map((_, i) => \`<line x1="50" y1="50" x2="\${50 + 40 * Math.cos(i * Math.PI / 12)}" y2="\${50 + 40 * Math.sin(i * Math.PI / 12)}" />\`).join('')}
          </g>
          \${Array.from({length: 24}).map((_, i) => \`<circle cx="\${50 + 44 * Math.cos(i * Math.PI / 12)}" cy="\${50 + 44 * Math.sin(i * Math.PI / 12)}" r="1.5" fill="#000080" />\`).join('')}
        </svg>\`;
      }

      function getDoveSVG() {
        return \`<svg viewBox="0 0 100 80">
          <path d="M10 40 Q30 10 50 40 Q70 10 90 40 L50 60 Z" fill="#fff" />
          <g class="szfy-wings">
            <path d="M50 40 Q30 0 10 40" fill="none" stroke="#fff" stroke-width="2">
              <animate attributeName="d" values="M50 40 Q30 0 10 40;M50 40 Q30 20 10 40;M50 40 Q30 0 10 40" dur="0.6s" repeatCount="indefinite" />
            </path>
            <path d="M50 40 Q70 0 90 40" fill="none" stroke="#fff" stroke-width="2">
              <animate attributeName="d" values="M50 40 Q70 0 90 40;M50 40 Q70 20 90 40;M50 40 Q70 0 90 40" dur="0.6s" repeatCount="indefinite" />
            </path>
          </g>
          <circle cx="55" cy="45" r="1.5" fill="#333" />
        </svg>\`;
      }

      function getPetalSVG(type) {
        var colors = { saffron: '#FF9933', white: '#FFFFFF', green: '#128807' };
        var color = colors[type] || '#fff';
        return \`<svg viewBox="0 0 50 50">
          <path d="M25 0 C40 10 50 25 25 50 C0 25 10 10 25 0" fill="\${color}" />
        </svg>\`;
      }

      /* ── Background Liquid Tricolor ── */
      var canvas = document.createElement('canvas');
      canvas.style.cssText = 'position:absolute; top:0; left:0; width:100%; height:100%; z-index:5; opacity:0.15;';
      container.appendChild(canvas);
      var ctx = canvas.getContext('2d');

      function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      window.addEventListener('resize', resize);
      resize();

      var waveTime = 0;
      function drawLiquidSilk() {
        if (paused) { requestAnimationFrame(drawLiquidSilk); return; }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        waveTime += 0.005;

        var sections = 3;
        var colors = ['rgba(255, 153, 51, 0.4)', 'rgba(255, 255, 255, 0.3)', 'rgba(18, 136, 7, 0.4)'];
        
        for (var i = 0; i < sections; i++) {
          ctx.beginPath();
          ctx.fillStyle = colors[i];
          var startY = (canvas.height / sections) * i;
          var endY = (canvas.height / sections) * (i + 1);
          
          ctx.moveTo(0, startY);
          for (var x = 0; x <= canvas.width; x += 30) {
            var yOffset = Math.sin(waveTime + (x * 0.002) + (i * 2)) * 30;
            ctx.lineTo(x, startY + yOffset);
          }
          ctx.lineTo(canvas.width, endY);
          for (var x = canvas.width; x >= 0; x -= 30) {
            var yOffset = Math.sin(waveTime + (x * 0.002) + ((i+1) * 2)) * 30;
            ctx.lineTo(x, endY + yOffset);
          }
          ctx.closePath();
          ctx.fill();
        }
        requestAnimationFrame(drawLiquidSilk);
      }

      /* ── Ashoka Chakra ── */
      function createChakra() {
        var chakra = document.createElement('div');
        chakra.className = 'szfy-i-day-chakra';
        chakra.innerHTML = getChakraSVG();
        container.appendChild(chakra);
      }

      /* ── Petal Rain ── */
      function spawnPetal() {
        if (activePetals >= MAX_PETALS || paused) return;
        activePetals++;

        var p = document.createElement('div');
        p.className = 'szfy-i-day-petal';
        var types = ['saffron', 'white', 'green'];
        p.innerHTML = getPetalSVG(types[Math.floor(Math.random() * 3)]);

        var size = rand(10, 22);
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        
        var curX = rand(5, 95);
        var curY = -50;
        var rot = rand(0, 360);
        var rotSpeed = rand(-3, 3);
        var fallSpeed = rand(1.5, 3);
        var drift = rand(-0.8, 0.8);
        var angle = 0;

        container.appendChild(p);

        function update() {
          if (paused) { requestAnimationFrame(update); return; }
          angle += 0.02;
          curY += fallSpeed;
          curX += drift + Math.sin(angle) * 0.6;
          rot += rotSpeed;

          p.style.transform = 'translate3d(' + curX + 'vw, ' + curY + 'px, 0) rotate(' + rot + 'deg)';

          if (curY > window.innerHeight - 30) {
            p.style.transition = 'opacity 3s ease';
            p.style.opacity = '0';
            setTimeout(function() {
              if (p.parentNode) p.parentNode.removeChild(p);
              activePetals--;
            }, 3000);
          } else {
            requestAnimationFrame(update);
          }
        }
        update();
      }

      /* ── Shanti Doves ── */
      function Dove() {
        this.el = document.createElement('div');
        this.el.className = 'szfy-i-day-dove';
        this.el.innerHTML = getDoveSVG();
        var size = rand(40, 70);
        this.el.style.width = size + 'px';
        this.x = -100;
        this.y = rand(10, 70);
        container.appendChild(this.el);
        this.fly();
      }
      Dove.prototype.fly = function() {
        if (paused) { setTimeout(this.fly.bind(this), 500); return; }
        
        var tx = window.innerWidth + 100;
        var ty = this.y + rand(-100, 100);
        var speed = rand(8, 15); // seconds
        
        this.el.style.transition = 'transform ' + speed + 's linear, opacity 1s ease';
        this.el.style.transform = 'translate3d(' + tx + 'px, ' + ty + 'px, 0)';
        
        var self = this;
        setTimeout(function() {
          if (self.el.parentNode) self.el.parentNode.removeChild(self.el);
          new Dove();
        }, speed * 1000);
      }

      /* ── Premium Welcome Overlay ── */
      function setupWelcome() {
        var overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,128,0.1); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; z-index:20000; opacity:0; transition:opacity 1s ease;';
        
        var card = document.createElement('div');
        var cardW = isMobile ? '88%' : '520px';
        card.style.cssText = 'position:relative; width:' + cardW + '; background:#fefefe; border-radius:32px; padding:50px 40px; text-align:center; box-shadow:0 30px 100px rgba(0,0,128,0.2); transform:scale(0.9); transition:transform 1s cubic-bezier(0.2, 0.8, 0.2, 1);';

        var chakraMini = document.createElement('div');
        chakraMini.style.cssText = 'width:80px; height:80px; margin:0 auto 25px auto;';
        chakraMini.innerHTML = getChakraSVG();
        
        var title = document.createElement('h1');
        title.innerText = "HAPPY INDEPENDENCE DAY";
        title.style.cssText = 'margin:10px 0 5px 0; font-family:"Oswald", "Inter", sans-serif; font-size:32px; color:#FF9933; letter-spacing:2px;';
        
        var subtitle = document.createElement('h2');
        subtitle.innerText = "Saluting the Spirit of Freedom";
        subtitle.style.cssText = 'margin:0 0 20px 0; font-family:"Playfair Display", serif; font-size:20px; color:#128807; font-weight:400; font-style:italic;';

        var p = document.createElement('p');
        p.innerText = "May the tricolor always fly high. Let us celebrate the bravery of our heroes and the peace of our nation.";
        p.style.cssText = 'margin:20px 0 0 0; font-family:sans-serif; color:#333; font-size:16px; line-height:1.6; opacity:0.8;';

        card.appendChild(chakraMini);
        card.appendChild(title);
        card.appendChild(subtitle);
        card.appendChild(p);
        overlay.appendChild(card);
        container.appendChild(overlay);

        setTimeout(function() {
          overlay.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 1000);

        overlay.onclick = function() {
          overlay.style.opacity = '0';
          setTimeout(function() { if(overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 1000);
        };
      }

      function rand(a, b) { return Math.random() * (b - a) + a; }
      
      function init() {
        drawLiquidSilk();
        createChakra();
        setInterval(spawnPetal, 1000);
        for(var i=0; i<3; i++) new Dove();
        setTimeout(setupWelcome, 3000);
      }

      init();

      window.szfyIndependenceCleanup = function() {
        paused = true;
        window.removeEventListener('resize', resize);
        if (container) container.innerHTML = '';
      };
    })();
  `
};

if (typeof window !== 'undefined' && window.SeazonifyController) {
    window.SeazonifyController.injectVisualEffect(independenceDayIndiaEffect);
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = independenceDayIndiaEffect;
}
