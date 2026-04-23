document.addEventListener('DOMContentLoaded', () => {
    const paradoxForm = document.getElementById('paradox-calculator');
    const riskDisplay = document.getElementById('risk-level');
    const timelinePulse = document.getElementById('timeline-pulse');
    const claimButtons = document.querySelectorAll('.claim-btn');
    const doppelgangerScanner = document.getElementById('dna-scanner');
    
    // Paradox Risk Calculation Logic
    if (paradoxForm) {
        paradoxForm.addEventListener('input', () => {
            const years = parseInt(document.getElementById('years-traveled').value) || 0;
            const changes = parseInt(document.getElementById('historical-alterations').value) || 0;
            const butterflyEffect = document.getElementById('butterfly-toggle').checked ? 1.5 : 1;
            
            const riskScore = Math.min(((years * 0.1) + (changes * 15)) * butterflyEffect, 100);
            
            updateRiskUI(riskScore);
        });
    }

    function updateRiskUI(score) {
        if (!riskDisplay) return;
        
        let status = "STABLE";
        let color = "#00ff88";

        if (score > 30) { status = "CAUTION"; color = "#f1c40f"; }
        if (score > 60) { status = "CRITICAL"; color = "#e67e22"; }
        if (score > 85) { status = "TIMELINE COLLAPSE IMMINENT"; color = "#e74c3c"; }

        riskDisplay.innerText = `${status} (${score.toFixed(1)}%)`;
        riskDisplay.style.color = color;
        
        if (timelinePulse) {
            timelinePulse.style.animationDuration = `${(100 - score) / 20}s`;
            timelinePulse.style.boxShadow = `0 0 20px ${color}`;
        }
    }

    // Interdimensional Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Doppelgänger Detection Simulation
    if (doppelgangerScanner) {
        doppelgangerScanner.addEventListener('click', () => {
            doppelgangerScanner.innerText = "SCANNING QUANTUM SIGNATURE...";
            doppelgangerScanner.disabled = true;
            
            setTimeout(() => {
                const results = [
                    "99.9% Match: You are the original.",
                    "Alert: Genetic Drift detected. Possible Beta-Timeline variant.",
                    "Warning: Biological signature matches a known fugitive from 2077.",
                    "Status: Temporal Echo detected. Avoid mirrors for 48 hours."
                ];
                const result = results[Math.floor(Math.random() * results.length)];
                alert(result);
                doppelgangerScanner.innerText = "RE-SCAN DNA";
                doppelgangerScanner.disabled = false;
            }, 2000);
        });
    }

    // Insurance Claim Simulation
    claimButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const coverage = e.target.dataset.type;
            const timestamp = new Date().toLocaleString('en-US', { timeZone: 'UTC' });
            
            const modal = document.createElement('div');
            modal.className = 'temporal-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <h3>Initiating Coverage</h3>
                    <p>Policy: ${coverage}</p>
                    <p>Current Nexus Point: ${timestamp} (UTC)</p>
                    <p>Status: Securing your reality...</p>
                    <button class="close-modal">Confirm Reality</button>
                </div>
            `;
            document.body.appendChild(modal);
            
            modal.querySelector('.close-modal').onclick = () => modal.remove();
        });
    });

    // Random Reality Glitch Effect
    setInterval(() => {
        if (Math.random() > 0.95) {
            document.body.style.filter = 'invert(1%) sepia(100%) saturate(500%) hue-rotate(180deg)';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 150);
        }
    }, 4000);

    // Dynamic Exchange Rates (Chronos vs USD)
    const updateRates = () => {
        const rateElements = document.querySelectorAll('.currency-rate');
        rateElements.forEach(el => {
            const flux = (Math.random() * (1.5 - 0.5) + 0.5).toFixed(4);
            el.innerText = `1 Chrono-Credit = ${flux} USD (Fluctuating)`;
        });
    };
    
    if (document.querySelector('.currency-rate')) {
        updateRates();
        setInterval(updateRates, 10000);
    }
});

// Particle field for "The Void" background
const canvas = document.getElementById('void-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.alpha = Math.random();
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }
        draw() {
            ctx.fillStyle = `rgba(100, 200, 255, ${this.alpha})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 100; i++) particles.push(new Particle());

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    };
    animate();
}
