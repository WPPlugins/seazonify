// Early Autumn (Sarat) Effect v1.0.0 for Seazonify Controller
// Iconic celebration of Sarat: The Jasmine (Shiuli) Breeze!
// Features: Falling Shiuli Phul (Jasmine) with landing physics, subtle Kashphul borders.
// Performance-optimized with device detection & high-fidelity SVG assets.
// Compatible with SeazonifyController.injectVisualEffect()

const earlyAutumnSaratEffect = {
    name: "Early Autumn (Sarat)",
    description: "A premium, iconic celebration of Early Autumn featuring the beloved Shiuli (Night Jasmine) flowers gently falling and landing on your screen. Includes swaying Kashphul (Catkin) borders and a serene blue-sky atmosphere for a truly nostalgic and high-end experience.",
    author: "Md Mim Akhtar",
    type: "visual",
    icon: "🌼",
    thumbnail: "", // Iconic Shiuli thumbnail vibe
    license: "https://seazonify.com/license",
    version: "1.0.0",
    created: "2026-03-10",
    category: "season",
    tags: ["autumn", "sarat", "shiuli", "jasmine", "kashphul", "nature", "serene", "beautiful", "premium"],
    css: `
    .szfy-sarat-container {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
      background: linear-gradient(to bottom, rgba(135, 206, 235, 0.05), transparent 40%);
    }

    /* ── Shiuli (Jasmine) Particles ── */
    .szfy-sarat-shiuli {
      position: absolute;
      pointer-events: none;
      will-change: transform, opacity;
      z-index: 100;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
    }

    /* ── Kashphul (Catkin) Border ── */
    .szfy-sarat-kash {
      position: absolute;
      bottom: -10px;
      pointer-events: none;
      will-change: transform;
      z-index: 90;
      opacity: 0.8;
      filter: drop-shadow(0 -2px 10px rgba(255,255,255,0.4));
    }

    /* ── Dragonfly ── */
    .szfy-sarat-dragonfly {
      position: absolute;
      pointer-events: none;
      will-change: transform;
      z-index: 120;
    }

    @keyframes szfySaratSway {
      0%, 100% { transform: rotate(-3deg); }
      50% { transform: rotate(3deg); }
    }

    /* ── Reduced motion ── */
    @media (prefers-reduced-motion: reduce) {
      .szfy-sarat-shiuli, .szfy-sarat-kash {
        animation: none !important;
      }
    }
  `,
    html: '<div class="szfy-sarat-container" id="szfy-sarat-container"></div>',
    js: `
    (function() {
      var container = document.getElementById('szfy-sarat-container');
      if (!container) return;

      var paused = false;
      var isMobile = window.innerWidth < 768;
      var activeShiuli = 0;
      var MAX_SHIULI = isMobile ? 12 : 25;

      /* ── SVG Assets ── */
      function getShiuliSVG() {
        // High-fidelity Shiuli: 5-6 white petals, bright orange center tube
        return \`<svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="10" fill="#FF5722" />
          <g fill="#fff">
            <path d="M50 50 C50 20 65 10 50 5 C35 10 50 20 50 50 Z" transform="rotate(0 50 50)"/>
            <path d="M50 50 C50 20 65 10 50 5 C35 10 50 20 50 50 Z" transform="rotate(60 50 50)"/>
            <path d="M50 50 C50 20 65 10 50 5 C35 10 50 20 50 50 Z" transform="rotate(120 50 50)"/>
            <path d="M50 50 C50 20 65 10 50 5 C35 10 50 20 50 50 Z" transform="rotate(180 50 50)"/>
            <path d="M50 50 C50 20 65 10 50 5 C35 10 50 20 50 50 Z" transform="rotate(240 50 50)"/>
            <path d="M50 50 C50 20 65 10 50 5 C35 10 50 20 50 50 Z" transform="rotate(300 50 50)"/>
          </g>
          <circle cx="50" cy="50" r="4" fill="#E64A19" />
        </svg>\`;
      }

      function getKashSVG() {
        return \`<svg viewBox="0 0 60 150">
          <path d="M30 150 Q30 80 30 10" stroke="#8BC34A" stroke-width="2" fill="none" />
          <path d="M30 10 C15 30 15 60 30 90 C45 60 45 30 30 10" fill="rgba(255,255,255,0.9)" />
          <g stroke="rgba(255,255,255,0.4)" stroke-width="0.5">
            <line x1="30" y1="20" x2="10" y2="40" /><line x1="30" y1="30" x2="50" y2="50" />
            <line x1="30" y1="45" x2="15" y2="65" /><line x1="30" y1="55" x2="45" y2="75" />
          </g>
        </svg>\`;
      }

      /* ── Shiuli Rain Engine ── */
      function spawnShiuli() {
        if (activeShiuli >= MAX_SHIULI || paused) return;
        activeShiuli++;
        
        var s = document.createElement('div');
        s.className = 'szfy-sarat-shiuli';
        s.innerHTML = getShiuliSVG();
        
        var size = rand(15, 28);
        s.style.width = size + 'px';
        s.style.height = size + 'px';
        
        var curX = rand(5, 95);
        var curY = -50;
        var rot = rand(0, 360);
        var rotSpeed = rand(-2, 2);
        var fallSpeed = rand(1.2, 2.5);
        var drift = rand(-0.5, 0.5);
        var driftFreq = rand(0.01, 0.03);
        var angle = 0;

        container.appendChild(s);

        function update() {
          if (paused) { requestAnimationFrame(update); return; }
          angle += driftFreq;
          curY += fallSpeed;
          curX += drift + Math.sin(angle) * 0.5;
          rot += rotSpeed;

          s.style.transform = 'translate3d(' + curX + 'vw, ' + curY + 'px, 0) rotate(' + rot + 'deg)';

          if (curY > window.innerHeight - 40) {
            // Landing physics
            s.style.transition = 'opacity 4s ease';
            s.style.opacity = '0';
            setTimeout(function() {
              if (s.parentNode) s.parentNode.removeChild(s);
              activeShiuli--;
            }, 4000);
          } else {
            requestAnimationFrame(update);
          }
        }
        update();
      }

      /* ── Kashphul Decoration ── */
      function createKashBorders() {
        var count = isMobile ? 8 : 18;
        for (var i = 0; i < count; i++) {
          var k = document.createElement('div');
          k.className = 'szfy-sarat-kash';
          k.innerHTML = getKashSVG();
          var size = rand(80, 160);
          k.style.width = (size * 0.4) + 'px';
          k.style.height = size + 'px';
          k.style.left = rand(-2, 98) + '%';
          k.style.transformOrigin = 'bottom center';
          k.style.animation = 'szfySaratSway ' + rand(3, 6) + 's ease-in-out infinite';
          k.style.animationDelay = rand(-5, 0) + 's';
          container.appendChild(k);
        }
      }

      /* ── Welcome Card ── */
      function setupWelcome() {
        var overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(255,255,255,0.1); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; z-index:20000; opacity:0; transition:opacity 1s ease;';
        
        var card = document.createElement('div');
        var cardW = isMobile ? '88%' : '480px';
        card.style.cssText = 'position:relative; width:' + cardW + '; background:#fefefe; border-radius:32px; padding:40px; text-align:center; box-shadow:0 25px 70px rgba(0,0,0,0.15); transform:translateY(30px); transition:transform 1s cubic-bezier(0.2, 0.8, 0.2, 1);';

        var img = document.createElement('img');
        img.src = 'assets/effects/visual/assets/img/asset-1772899556655.webp';
        img.style.cssText = 'width:200px; height:auto; margin-bottom:20px; display:inline-block;';

        var title = document.createElement('h1');
        title.innerText = "Sarat: The Jasmine Breeze";
        title.style.cssText = 'margin:0; font-family:"Playfair Display", serif; font-size:28px; color:#1A237E;';

        var p = document.createElement('p');
        p.innerText = "Experience the nostalgic magic of Early Autumn with the scent of Shiuli and the sway of Kashphul.";
        p.style.cssText = 'margin:15px 0 0 0; font-family:sans-serif; color:#5C6BC0; font-size:17px; line-height:1.6;';

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(p);
        overlay.appendChild(card);
        container.appendChild(overlay);

        setTimeout(function() {
          overlay.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 800);

        overlay.onclick = function() {
          overlay.style.opacity = '0';
          setTimeout(function() { if(overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 1000);
        };
      }

      function rand(a, b) { return Math.random() * (b - a) + a; }
      
      function init() {
        createKashBorders();
        setInterval(spawnShiuli, 1200);
        for(var i=0; i<5; i++) setTimeout(spawnShiuli, i*300);
        setTimeout(setupWelcome, 2500);
      }

      init();

      window.szfySaratCleanup = function() {
        paused = true;
        if (container) container.innerHTML = '';
      };
    })();
  `
};

if (typeof window !== 'undefined' && window.SeazonifyController) {
    window.SeazonifyController.injectVisualEffect(earlyAutumnSaratEffect);
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = earlyAutumnSaratEffect;
}
