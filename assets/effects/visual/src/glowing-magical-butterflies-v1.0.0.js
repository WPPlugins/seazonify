// Glowing Magical Butterflies Effect for Seazonify Controller
// Pure CSS 3D glowing realistic butterflies with organic flight physics
// Compatible with SeazonifyController.injectVisualEffect()
// Usage: SeazonifyController.injectVisualEffect(glowingButterfliesEffect);

const glowingButterfliesEffect = {
  name: "Glowing Magical Butterflies",
  description: "Bioluminescent, highly realistic butterflies fluttering organically across your screen in 3D space, adding a purely magical and enchanting atmosphere.",
  author: "Md Mim Akhtar",
  type: "visual",
  icon: "🦋",
  thumbnail: "",
  license: "https://seazonify.com/license",
  version: "1.0.0",
  created: "2026-08-23",
  category: "magical",
  tags: ["butterflies", "glowing", "magical", "enchanting", "3d", "organic", "realistic"],
  css: `
    .szfy-glowing-butterflies {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
      perspective: 1200px;
    }
    
    .szfy-butterfly {
      position: absolute;
      width: 45px;
      height: 45px;
      transform-style: preserve-3d;
      will-change: transform, opacity;
      opacity: 0;
      transition: opacity 2s ease-in;
    }
    
    .szfy-wing-left-svg {
      transform-origin: 0 0;
      animation: szfy-flap-left var(--szfy-flap-speed, 0.15s) ease-in-out infinite alternate;
      filter: drop-shadow(0 0 6px var(--szfy-bf-glow));
      will-change: transform;
    }
    
    .szfy-wing-right-svg {
      transform-origin: 0 0;
      animation: szfy-flap-right var(--szfy-flap-speed, 0.15s) ease-in-out infinite alternate;
      filter: drop-shadow(0 0 6px var(--szfy-bf-glow));
      will-change: transform;
    }
    
    /* Sitting animations */
    .szfy-sitting .szfy-wing-left-svg {
      animation: szfy-flap-sit-left 3s ease-in-out infinite alternate;
    }
    .szfy-sitting .szfy-wing-right-svg {
      animation: szfy-flap-sit-right 3s ease-in-out infinite alternate;
    }
    
    @keyframes szfy-flap-left {
      0% { transform: rotateY(0deg); }
      100% { transform: rotateY(70deg); }
    }
    
    @keyframes szfy-flap-right {
      0% { transform: rotateY(0deg); }
      100% { transform: rotateY(-70deg); }
    }
    
    @keyframes szfy-flap-sit-left {
      0% { transform: rotateY(15deg); }
      100% { transform: rotateY(55deg); }
    }
    
    @keyframes szfy-flap-sit-right {
      0% { transform: rotateY(-15deg); }
      100% { transform: rotateY(-55deg); }
    }
    
    /* Performance optimization for mobile GPUs */
    @media (max-width: 768px) {
      .szfy-wing-left-svg, .szfy-wing-right-svg {
        filter: none;
      }
    }
  `,
  html: `
    <div class="szfy-glowing-butterflies" id="szfy-glowing-butterflies-container">
      <!-- 3D realistic SVG butterflies injected here via JS -->
    </div>
  `,
  js: `
    (function() {
      const container = document.getElementById('szfy-glowing-butterflies-container');
      if (!container) return;
      
      let maxButterflies = window.innerWidth < 768 ? 8 : 18;
      const butterflies = [];
      let animationId = null;
      let lastTime = 0;
      
      // Idle element targeting
      let possibleElements = [];
      const occupiedElements = new Set();
      let activeSittingCount = 0;
      let maxSeating = window.innerWidth < 768 ? 2 : 5;
      let updateElementsInterval;
      
      function updatePossibleElements() {
        if (document.hidden) return;
        const els = document.querySelectorAll('a, button, h1, h2, h3, p, span, img, .card');
        possibleElements = Array.from(els).filter(el => {
          if (el.classList.contains('szfy-butterfly') || el.closest('#szfy-glowing-butterflies-container')) return false;
          const rect = el.getBoundingClientRect();
          return rect.width > 20 && rect.height > 20 && rect.top < window.innerHeight && rect.bottom > 0;
        });
      }
      
      const palettes = [
        { c: 'rgba(0, 255, 255, 0.9)', g: 'rgba(0, 255, 255, 0.6)' }, // Cyan/Teal
        { c: 'rgba(255, 105, 180, 0.9)', g: 'rgba(255, 105, 180, 0.6)' }, // Hot Pink
        { c: 'rgba(147, 112, 219, 0.9)', g: 'rgba(147, 112, 219, 0.6)' }, // Mystic Purple
        { c: 'rgba(255, 215, 0, 0.9)', g: 'rgba(255, 215, 0, 0.6)' }, // Gold
        { c: 'rgba(0, 250, 154, 0.9)', g: 'rgba(0, 250, 154, 0.6)' } // Spring Green
      ];
      
      const butterflyTypes = [
        // Type 1: Swallowtail (Precision & Elegant)
        function(c) {
          return \`
            <g class="szfy-wing-left-svg">
              <path d="M -1 -4 Q -18 -18 -22 -2 Q -15 10 -1 3 Z" fill="\${c}" stroke="rgba(255,255,255,0.7)" stroke-width="0.5"/>
              <path d="M -1 3 Q -15 8 -12 18 Q -4 15 -1 5 Z" fill="\${c}" stroke="rgba(255,255,255,0.5)" stroke-width="0.5"/>
            </g>
            <g class="szfy-wing-right-svg">
              <path d="M 1 -4 Q 18 -18 22 -2 Q 15 10 1 3 Z" fill="\${c}" stroke="rgba(255,255,255,0.7)" stroke-width="0.5"/>
              <path d="M 1 3 Q 15 8 12 18 Q 4 15 1 5 Z" fill="\${c}" stroke="rgba(255,255,255,0.5)" stroke-width="0.5"/>
            </g>
          \`;
        },
        // Type 2: Broad/Morpho (Rounded & Large)
        function(c) {
          return \`
            <g class="szfy-wing-left-svg">
              <path d="M -1 -2 C -20 -15 -25 5 -1 6 Z" fill="\${c}" stroke="rgba(255,255,255,0.7)" stroke-width="0.5"/>
              <path d="M -1 6 C -15 15 -10 22 -1 8 Z" fill="\${c}" stroke="rgba(255,255,255,0.5)" stroke-width="0.5"/>
            </g>
            <g class="szfy-wing-right-svg">
              <path d="M 1 -2 C 20 -15 25 5 1 6 Z" fill="\${c}" stroke="rgba(255,255,255,0.7)" stroke-width="0.5"/>
              <path d="M 1 6 C 15 15 10 22 1 8 Z" fill="\${c}" stroke="rgba(255,255,255,0.5)" stroke-width="0.5"/>
            </g>
          \`;
        }
      ];
      
      function random(min, max) {
        return min + Math.random() * (max - min);
      }
      
      class Butterfly3D {
        constructor() {
          this.element = null;
          this.init();
        }
        
        init() {
          this.element = document.createElement('div');
          this.element.className = 'szfy-butterfly';
          
          const palette = palettes[Math.floor(Math.random() * palettes.length)];
          this.element.style.setProperty('--szfy-bf-color', palette.c);
          this.element.style.setProperty('--szfy-bf-glow', palette.g);
          
          // Randomize flap speed
          const flapSpeed = random(0.12, 0.22);
          this.element.style.setProperty('--szfy-flap-speed', flapSpeed + 's');
          
          // Select random realistic shape
          const shapeType = butterflyTypes[Math.floor(Math.random() * butterflyTypes.length)];
          const svgContent = shapeType(palette.c);
          
          const svgHTML = \`
            <svg viewBox="-25 -25 50 50" style="width:100%; height:100%; overflow:visible;">
              \${svgContent}
              <g class="szfy-body-svg">
                <!-- Layered ellipses simulate glow without expensive SVG filters -->
                <ellipse cx="0" cy="2" rx="3" ry="10" fill="#fff" opacity="0.3"/>
                <ellipse cx="0" cy="2" rx="1.5" ry="8" fill="#fff"/>
                <path d="M -1 -6 Q -3 -12 -6 -15" fill="none" stroke="#fff" stroke-width="0.7" opacity="0.9"/>
                <path d="M 1 -6 Q 3 -12 6 -15" fill="none" stroke="#fff" stroke-width="0.7" opacity="0.9"/>
              </g>
            </svg>
          \`;
          
          this.element.innerHTML = svgHTML;
          
          // Physics Configuration for Natural Steering
          const screenScale = Math.max(0.6, window.innerWidth / 1600);
          this.speedMax = random(2.5, 4.5) * screenScale; 
          this.accel = random(0.1, 0.2) * screenScale;
          
          // Flight initialization
          const startEdge = Math.floor(Math.random() * 3);
          const spread = 100;
          if (startEdge === 0) {
            this.x = -spread;
            this.y = random(50, window.innerHeight - 50);
            this.vx = random(1, 3); // Initial push right
            this.vy = random(-1, 1);
          } else if (startEdge === 1) {
            this.x = window.innerWidth + spread;
            this.y = random(50, window.innerHeight - 50);
            this.vx = random(-3, -1); // Initial push left
            this.vy = random(-1, 1);
          } else {
            this.x = random(50, window.innerWidth - 50);
            this.y = window.innerHeight + spread;
            this.vx = random(-1, 1);
            this.vy = random(-3, -1); // Initial push up
          }
          this.z = random(-300, 300);
          this.vz = random(-1, 1);
          
          const mobileScale = window.innerWidth < 768 ? 0.8 : 1;
          this.baseScale = random(0.8, 1.5) * mobileScale;
          
          this.age = 0;
          this.life = 1.0;
          this.pitch = random(-15, 15); 
          this.jitterFactor = random(0.6, 1.2);
          
          // State Machine: flying, seeking, sitting
          this.state = 'flying';
          this.targetElement = null;
          this.sitTimer = 0;
          
          this.pickNewTarget();
          
          this.updateTransform();
          container.appendChild(this.element);
          
          setTimeout(() => {
            if(this.element) this.element.style.opacity = '1';
          }, 100);
        }
        
        pickNewTarget() {
          // Directional steering: pick a completely random heading angle
          const angle = random(0, Math.PI * 2);
          const zAngle = random(-Math.PI/8, Math.PI/8); // Very subtle pitch up/down to prevent huge Z changes
          
          // Target a random velocity vector instead of a position
          const targetSpeed = random(this.speedMax * 0.5, this.speedMax);
          this.targetVx = Math.cos(angle) * targetSpeed;
          this.targetVy = Math.sin(angle) * targetSpeed;
          this.targetVz = Math.sin(zAngle) * targetSpeed;
          
          this.targetTimer = random(2000, 6000);
        }
        
        updateTransform() {
          let angle;
          if (this.state === 'sitting') {
            angle = this.sitAngle; // Keep rotation stable while sitting
          } else {
            angle = Math.atan2(this.vy, this.vx) * (180 / Math.PI) + 90;
          }
          // CSS perspective automatically handles visual scaling based on this.z!
          // We use baseScale so we don't accidentally double-scale.
          const transform = \`translate3d(\${this.x}px, \${this.y}px, \${this.z}px) rotateZ(\${angle}deg) rotateX(\${this.pitch}deg) scale(\${this.baseScale})\`;
          this.element.style.transform = transform;
        }
        
        update(deltaTime) {
          if (this.state === 'sitting') {
            this.sitTimer -= deltaTime;
            if (this.sitTimer <= 0) {
              // Take off!
              this.state = 'flying';
              this.element.classList.remove('szfy-sitting');
              if (this.targetElement) occupiedElements.delete(this.targetElement);
              this.targetElement = null;
              activeSittingCount--;
              
              this.pickNewTarget();
              // Burst of speed upwards
              this.vy = random(-5, -2);
              this.vx = random(-3, 3);
              this.vz = random(-1, 1);
            } else if (this.targetElement) {
              // Stay pinned to the element even if user scrolls
              const rect = this.targetElement.getBoundingClientRect();
              this.x = rect.left + rect.width * this.offX;
              this.y = rect.top + rect.height * this.offY;
              this.z = 0; // Sit exactly on the surface layer
              this.updateTransform();
            }
            return true;
          }
          
          this.age += deltaTime;
          this.targetTimer -= deltaTime;
          
          if (this.targetTimer <= 0 && this.state !== 'seeking') {
            this.pickNewTarget();
          }
          
          const timeScale = deltaTime * 0.05;
          
          if (this.state === 'seeking' && this.targetElement) {
            // POSITIONAL STEERING (Landing)
            const rect = this.targetElement.getBoundingClientRect();
            const tx = rect.left + rect.width * this.offX;
            const ty = rect.top + rect.height * this.offY;
            const tz = 0; // target the surface
            
            const dx = tx - this.x;
            const dy = ty - this.y;
            const dz = tz - this.z;
            const dist = Math.sqrt(dx*dx + dy*dy + dz*dz) || 1;
            
            if (dist < 30) {
              this.state = 'sitting';
              this.element.classList.add('szfy-sitting');
              activeSittingCount++;
              this.sitTimer = random(3000, 8000);
              this.vx = 0; this.vy = 0; this.vz = 0;
              this.pitch = random(-5, 5);
              this.sitAngle = random(-45, 45);
              this.updateTransform();
              return true;
            }
            
            // Accelerate towards element
            this.vx += (dx / dist) * this.accel * timeScale;
            this.vy += (dy / dist) * this.accel * timeScale;
            this.vz += (dz / dist) * this.accel * timeScale;
            
            // Friction is needed in positional steering to prevent orbiting the target
            this.vx *= 0.96;
            this.vy *= 0.96;
            this.vz *= 0.96;
            
          } else {
            // DIRECTIONAL STEERING (Free flight)
            // Smoothly steer velocity towards the target velocity (wander)
            this.vx += (this.targetVx - this.vx) * (this.accel * 0.05) * timeScale;
            this.vy += (this.targetVy - this.vy) * (this.accel * 0.05) * timeScale;
            this.vz += (this.targetVz - this.vz) * (this.accel * 0.05) * timeScale;
          }
          
          // Decide to seek an element if we aren't already
          const LANDING_CHANCE = 0.005;
          if (this.state === 'flying' && activeSittingCount < maxSeating && Math.random() < LANDING_CHANCE && possibleElements.length > 0) {
            for (let i = 0; i < 5; i++) {
              const el = possibleElements[Math.floor(Math.random() * possibleElements.length)];
              if (!occupiedElements.has(el)) {
                const rect = el.getBoundingClientRect();
                const ex = rect.left + rect.width / 2;
                const ey = rect.top + rect.height / 2;
                const d = Math.sqrt((this.x - ex)**2 + (this.y - ey)**2);
                if (d < 500) { // If there's an element reasonably nearby, seek it
                  this.targetElement = el;
                  occupiedElements.add(el);
                  this.state = 'seeking';
                  this.offX = random(0.2, 0.8);
                  this.offY = random(0.2, 0.8);
                  break;
                }
              }
            }
          }
          
          // Erratic organic fluttering (Jitter)
          this.vx += (Math.random() - 0.5) * this.jitterFactor * timeScale;
          this.vy += (Math.random() - 0.5) * this.jitterFactor * timeScale;
          
          // Speed limits
          const speed = Math.sqrt(this.vx*this.vx + this.vy*this.vy);
          if (speed > this.speedMax) {
            this.vx = (this.vx / speed) * this.speedMax;
            this.vy = (this.vy / speed) * this.speedMax;
          }
          
          // Apply velocity
          this.x += this.vx * timeScale;
          this.y += this.vy * timeScale;
          this.z += this.vz * timeScale;
          
          // Hard clamp Z so they NEVER get too close to the camera (prevents them from getting visually huge via CSS perspective)
          if (this.z > 250) this.z = 250; 
          
          // Subtle pitch wobble based on flight rhythm
          this.pitch = Math.sin(this.age * 0.003) * 20;
          
          this.updateTransform();
          
          if (this.x < -400 || this.x > window.innerWidth + 400 || 
              this.y < -400 || this.y > window.innerHeight + 400 || 
              this.z < -800) {
            this.life -= deltaTime * 0.001;
            this.element.style.opacity = Math.max(0, this.life);
            if (this.life <= 0) {
              this.destroy();
              return false;
            }
          }
          
          return true;
        }
        
        destroy() {
          if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
          }
          if (this.targetElement) {
            occupiedElements.delete(this.targetElement);
          }
        }
      }
      
      function spawnButterfly() {
        if (butterflies.length < maxButterflies) {
          butterflies.push(new Butterfly3D());
        }
      }
      
      function animate(currentTime) {
        let deltaTime = currentTime - (lastTime || currentTime);
        if (deltaTime > 50) deltaTime = 16;
        lastTime = currentTime;
        
        for (let i = butterflies.length - 1; i >= 0; i--) {
          if (!butterflies[i].update(deltaTime)) {
            butterflies.splice(i, 1);
          }
        }
        
        if (Math.random() < 0.02 && butterflies.length < maxButterflies) {
          spawnButterfly();
        }
        
        animationId = requestAnimationFrame(animate);
      }
      
      let resizeTimeout;
      function handleResize() {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          maxButterflies = window.innerWidth < 768 ? 8 : 18;
          maxSeating = window.innerWidth < 768 ? 2 : 5;
        }, 250);
      }
      
      function handleVisibilityChange() {
        if (document.hidden) {
          if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
          }
        } else {
          if (!animationId) {
            lastTime = performance.now();
            animationId = requestAnimationFrame(animate);
          }
        }
      }
      
      // Start polling for elements
      updateElementsInterval = setInterval(updatePossibleElements, 2000);
      setTimeout(updatePossibleElements, 500);
      
      for (let i = 0; i < Math.min(6, maxButterflies); i++) {
        setTimeout(() => spawnButterfly(), i * 300);
      }
      
      animationId = requestAnimationFrame(animate);
      
      window.addEventListener('resize', handleResize);
      document.addEventListener('visibilitychange', handleVisibilityChange);
      
      window.szfyGlowingButterfliesCleanup = function() {
        if (animationId) cancelAnimationFrame(animationId);
        if (updateElementsInterval) clearInterval(updateElementsInterval);
        butterflies.forEach(b => b.destroy());
        butterflies.length = 0;
        if (container) container.innerHTML = '';
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      };
    })();
  `
};

if (typeof window !== 'undefined' && window.SeazonifyController) {
  window.SeazonifyController.injectVisualEffect(glowingButterfliesEffect);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = glowingButterfliesEffect;
}
