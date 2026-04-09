// Simple SVG icons to avoid external icon fonts
window.initMap = function() {}; // Blank initMap to satisfy async maps API

const icons = {
  menu: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  close: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  sun: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
};

// --- Sisu Header Component ---
class SisuHeader extends HTMLElement {
  connectedCallback() {
    const currentPath = window.location.pathname;
    const isHome = currentPath === '/' || currentPath.endsWith('index.html');
    const isSolar = currentPath.includes('solar');
    const isStorage = currentPath.includes('storage');
    const isPartners = currentPath.includes('partnerships');
    const isContact = currentPath.includes('contact');

    this.innerHTML = `
      <header class="header">
        <div class="container flex" style="align-items: center; justify-content: space-between;">
          <a href="index.html" class="logo" style="text-transform: none; letter-spacing: -0.02em; font-weight: 700; gap: 0.75rem; font-size: 1.85rem;">
            <img src="assets/sisu-icon.png" alt="Sisu" style="height: 36px; width: auto;">
            <span>Sisu Home</span>
          </a>
          
          <nav class="nav-links">
            <a href="index.html" class="${isHome ? 'active' : ''}">Home</a>
            <a href="solar.html" class="${isSolar ? 'active' : ''}">Solar</a>
            <a href="storage.html" class="${isStorage ? 'active' : ''}">Storage</a>
            <a href="partnerships.html" class="${isPartners ? 'active' : ''}">Partnerships</a>
            <a href="contact.html" class="${isContact ? 'active' : ''}">Contact</a>
            <button class="btn btn-primary ml-4" onclick="openConsultModal()">Schedule Consult</button>
          </nav>
          
          <button class="mobile-menu-btn" id="mobile-toggle" aria-label="Toggle menu">
            ${icons.menu}
          </button>
        </div>
      </header>

      <div class="mobile-menu" id="mobile-menu">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
          <a href="index.html" class="logo" style="text-transform: none; letter-spacing: -0.02em; font-weight: 700; gap: 0.75rem; font-size: 1.65rem;">
            <img src="assets/sisu-icon.png" alt="Sisu" style="height: 32px; width: auto;">
            <span>Sisu Home</span>
          </a>
          <button class="mobile-menu-btn" id="mobile-close" aria-label="Close menu">
            ${icons.close}
          </button>
        </div>
        <a href="index.html">Home</a>
        <a href="solar.html">Solar</a>
        <a href="storage.html">Storage</a>
        <a href="partnerships.html">Partnerships</a>
        <a href="contact.html">Contact</a>
        <button class="btn btn-primary" style="margin-top: 2rem; width: 100%;" onclick="openConsultModal()">Schedule Your Consultation</button>
      </div>

      <!-- Booking Modal -->
      <div id="consult-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background: rgba(0,0,0,0.9); z-index: 1000; align-items: center; justify-content: center; backdrop-filter: blur(8px);">
        <div style="background: var(--color-bg-light); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-lg); width: 95%; max-width: 1000px; height: 90vh; position: relative; display: flex; flex-direction: column; overflow: hidden; box-shadow: var(--shadow-glow);">
          <div style="padding: var(--space-4) var(--space-6); border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center;">
            <h3 style="margin: 0;">Schedule Your Consultation</h3>
            <button onclick="closeConsultModal()" style="background: rgba(255,255,255,0.05); border: none; color: white; cursor: pointer; padding: 8px; border-radius: 50%; display: flex; transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='rgba(255,255,255,0.05)'">
              ${icons.close}
            </button>
          </div>
          <div style="flex: 1; position: relative; background: #fff;">
            <div id="calendar-loading" style="position: absolute; top:0; left:0; right:0; bottom:0; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 5;">
              <div style="width: 40px; height: 40px; border: 3px solid var(--color-primary); border-top-color: transparent; border-radius: 50%; animation: spin 1s linear infinite;"></div>
              <p style="color: #666; margin-top: 1rem; font-size: 0.875rem;">Connecting to Google Secure Booking...</p>
            </div>
            <iframe 
              src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ1r7RKLwrodQ0HkdjKCqeFhQprf_U9klXUZxU8pe8bazJ9clYtm3lhU0sbOQY18QhB-KyD6RKf1?gv=true" 
              style="width: 100%; height: 100%; border: none;"
              onload="document.getElementById('calendar-loading').style.display='none'"
            ></iframe>
          </div>
        </div>
      </div>
      
      <style>
        @keyframes spin { to { transform: rotate(360deg); } }
      </style>
    `;

    // Mobile menu logic
    const toggleBtn = this.querySelector('#mobile-toggle');
    const closeBtn = this.querySelector('#mobile-close');
    const menu = this.querySelector('#mobile-menu');

    toggleBtn.addEventListener('click', () => {
      menu.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', () => {
      menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
}

// --- Sisu Footer Component ---
class SisuFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div style="padding-right: var(--space-4);">
              <a href="index.html" class="logo mb-4" style="text-transform: none; letter-spacing: -0.02em; font-weight: 700; gap: 0.75rem; font-size: 1.65rem;">
                <img src="assets/sisu-icon.png" alt="Sisu" style="height: 32px; width: auto;">
                <span>Sisu Home</span>
              </a>
              <p style="color: var(--text-secondary); font-size: 0.875rem;">
                Empowering homeowners with clean energy, reliable backup power, and a future-ready living experience.
              </p>
            </div>
            
            <div>
              <h4>Solutions</h4>
              <ul class="footer-links">
                <li><a href="solar.html">Solar Installation</a></li>
                <li><a href="storage.html">Energy Storage</a></li>
                <li><a href="index.html#how-it-works">How It Works</a></li>
              </ul>
            </div>
            
            <div>
              <h4>Company</h4>
              <ul class="footer-links">
                <li><a href="partnerships.html">Partnerships</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4>Get Started</h4>
              <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: var(--space-4);">
                Take control of your power today.
              </p>
              <button class="btn btn-primary" style="width: 100%;" onclick="openConsultModal()">Schedule Consult</button>
            </div>
          </div>
          
          <div class="footer-bottom">
            &copy; ${new Date().getFullYear()} Sisu Home. All rights reserved. Built with precision and care.
          </div>
        </div>
      </footer>
    `;
  }
}

// Register custom elements
customElements.define('sisu-header', SisuHeader);
customElements.define('sisu-footer', SisuFooter);

// Global modal functions
window.openConsultModal = () => {
  const modal = document.getElementById('consult-modal');
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
};

window.closeConsultModal = () => {
  const modal = document.getElementById('consult-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
};

// Trigger fade-in animations on scroll
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.scroll-animate').forEach(el => {
    el.style.opacity = '0'; // reset for observer
    el.classList.remove('animate-fade-in');
    observer.observe(el);
  });

  // Solar API Integration
  const analyzeBtn = document.getElementById('solar-analyze-btn');
  const addressInput = document.getElementById('solar-address');
  const resultsContainer = document.getElementById('solar-results');

  if (analyzeBtn && addressInput && resultsContainer) {
    analyzeBtn.addEventListener('click', async () => {
      const address = addressInput.value.trim();
      if (!address) {
        alert("Please enter a valid address.");
        return;
      }

      // Show loading state
      const originalText = analyzeBtn.innerText;
      analyzeBtn.innerText = "Analyzing...";
      analyzeBtn.disabled = true;
      resultsContainer.style.display = 'block';
      resultsContainer.innerHTML = '<div style="text-align: center; padding: 2rem;"><span class="text-accent" style="font-weight:bold;">Locating & Analyzing Roof...</span><br><small style="color: var(--text-secondary)">Connecting to Google Solar APIs</small></div>';

      try {
        const response = await fetch('/api/solar-estimate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ address })
        });

        const result = await response.json();

        if (result.success) {
          const data = result.data.solarPotential;
          const bounds = result.data.boundingBox;
          const lat = result.location.lat;
          const lng = result.location.lng;
          
           // Re-structure HTML
           resultsContainer.innerHTML = `
             <div style="margin-bottom: var(--space-6); text-align: center;">
               <h3 style="color: var(--color-primary); margin-bottom: var(--space-2);">Fine-tune your information to find out how much you could save.</h3>
             </div>
             
             <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: var(--space-4); margin-bottom: var(--space-6);">
               
               <!-- Card 1: Bill Estimator -->
               <div style="background: rgba(255,255,255,0.02); padding: var(--space-6); border-radius: var(--radius-md); border: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; justify-content: center;">
                 <div style="font-size: 0.875rem; text-transform: uppercase; font-weight: bold; margin-bottom: var(--space-4);">Average Monthly Bill</div>
                 <select id="monthly-bill-select" class="form-control" style="background: rgba(0,0,0,0.5); font-size: 1.5rem; padding: 0.5rem; text-align: center;">
                   <option value="50">$50</option>
                   <option value="100">$100</option>
                   <option value="150">$150</option>
                   <option value="200" selected>$200</option>
                   <option value="250">$250</option>
                   <option value="300">$300</option>
                   <option value="350">$350</option>
                   <option value="400">$400</option>
                 </select>
                 <p style="color: var(--text-secondary); font-size: 0.75rem; margin-top: var(--space-4);">Adjust based on your utility usage.</p>
               </div>
 
               <!-- Card 2: Recommended Size -->
               <div style="background: rgba(255,255,255,0.02); padding: var(--space-6); border-radius: var(--radius-md); border: 1px solid rgba(255,255,255,0.1); text-align: center; display: flex; flex-direction: column; justify-content: center;">
                 <div style="font-size: 0.875rem; text-transform: uppercase; font-weight: bold; margin-bottom: var(--space-4);">Recommended Installation</div>
                 
                 <div id="solar-recommendation-display">
                   <!-- Big Blue Offset will go here -->
                   <div style="font-size: 3rem; color: var(--color-primary); font-family: var(--font-display); font-weight: bold; line-height: 1;">--% <span style="font-size: 1.25rem;">Offset</span></div>
                   <div style="color: var(--text-secondary); font-size: 0.875rem; margin-top: 4px;">-- Panels | -- kW</div>
                 </div>

                 <div style="margin-top: var(--space-6); font-size: 0.7rem; color: var(--text-secondary); line-height: 1.4; font-style: italic; opacity: 0.8;">
                   *This estimate is built off of 440W panels and is subject to change.
                 </div>
               </div>

               <!-- Card 3: Max Capacity -->
               <div style="background: rgba(255,255,255,0.02); padding: var(--space-6); border-radius: var(--radius-md); border: 1px solid rgba(255,255,255,0.1); text-align: center; display: flex; flex-direction: column; justify-content: center;">
                 <div style="font-size: 0.875rem; text-transform: uppercase; font-weight: bold; margin-bottom: var(--space-4);">Maximum Roof Capacity</div>
                 <div id="solar-max-capacity-display">
                   <div style="font-size: 2.5rem; font-family: var(--font-display); font-weight: bold; line-height: 1;">-- Panels</div>
                   <div style="color: var(--color-accent); font-size: 1.25rem; font-weight: bold; margin-top: 8px;">-- kW max</div>
                   <div style="color: var(--text-secondary); font-size: 0.875rem;">up to -- kWh AC / yr</div>
                 </div>
               </div>
             </div>

            <!-- Map Container -->
            <div id="solar-map-container" style="width: 100%; height: 450px; border-radius: var(--radius-lg); overflow: hidden; position: relative;">
               <div id="solar-map" style="width: 100%; height: 100%; background: #000;"></div>
               <div id="map-loading" style="position: absolute; top:0; left:0; right:0; bottom:0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 10;">
                 <span class="text-accent" style="font-weight:bold;">Generating Heat Map...</span>
               </div>
            </div>
            
            <div style="margin-top: var(--space-6); text-align: center;">
              <button class="btn btn-secondary" style="width: 100%; max-width: 400px;" onclick="openConsultModal()">Review With Engineer</button>
            </div>
          `;

          // Dynamic Bill Logic
          const selectEl = document.getElementById('monthly-bill-select');
          const displayEl = document.getElementById('solar-recommendation-display');
          const maxDisplayEl = document.getElementById('solar-max-capacity-display');

          // Reference for bill-based closest config
          let currentAnalysis = data.financialAnalyses[0];
          
          // Initial Max Capacity Calc
          const maxConfig = data.solarPanelConfigs[data.solarPanelConfigs.length - 1];
          const maxPanels = maxConfig.panelsCount;
          const maxKw = (maxPanels * 0.440).toFixed(1);
          const maxGeneration = Math.round(maxConfig.yearlyEnergyDcKwh);

          const renderRecommendation = (panelCount) => {
            // Find the closest real configuration to the requested count
            let bestConfig = data.solarPanelConfigs[0];
            let minDiff = Infinity;
            data.solarPanelConfigs.forEach(c => {
               const diff = Math.abs(c.panelsCount - panelCount);
               if (diff < minDiff) { minDiff = diff; bestConfig = c; }
            });

            // Calculate Metrics
            const kw = (panelCount * 0.440).toFixed(1);
            const annualConsumption = parseFloat(currentAnalysis.averageKwhPerMonth) * 12 || 12000;
            const offsetPct = Math.round((bestConfig.yearlyEnergyDcKwh / annualConsumption) * 100);
            const displayPct = offsetPct > 100 ? 100 : offsetPct;

            displayEl.innerHTML = `
              <div style="font-size: 3rem; color: var(--color-primary); font-family: var(--font-display); font-weight: bold; line-height: 1;">${displayPct}% <span style="font-size: 1.25rem;">Offset</span></div>
              <div style="color: #fff; font-size: 1rem; font-weight: 500; margin-top: 8px;">${panelCount} Panels | <span style="color: var(--text-secondary);">${kw} kW</span></div>
            `;
          };

          const updateRecommendation = () => {
            const selectedBill = selectEl.value;
            const analyses = data.financialAnalyses;
            let bestAnalysis = analyses[0];
            let minDiff = Infinity;
            analyses.forEach(a => {
              if (a.monthlyBill && a.monthlyBill.units) {
                const diff = Math.abs(parseFloat(a.monthlyBill.units) - parseFloat(selectedBill));
                if (diff < minDiff) { minDiff = diff; bestAnalysis = a; }
              }
            });
            currentAnalysis = bestAnalysis;
            
            if (currentAnalysis.panelConfigIndex > -1) {
              const config = data.solarPanelConfigs[currentAnalysis.panelConfigIndex];
              renderRecommendation(config.panelsCount);
            }
          };

          // Render Max Card (Static per address)
          maxDisplayEl.innerHTML = `
             <div style="font-size: 2.5rem; font-family: var(--font-display); font-weight: bold; line-height: 1;">${maxPanels} <span style="font-size: 1rem; color: #fff;">Panels</span></div>
             <div style="color: var(--color-accent); font-size: 1.25rem; font-weight: bold; margin-top: 8px;">${maxKw} kW max</div>
             <div style="color: var(--text-secondary); font-size: 0.875rem;">up to ${maxGeneration.toLocaleString()} kWh AC / yr</div>
          `;

          selectEl.addEventListener('change', updateRecommendation);
          updateRecommendation(); // run on load

          // Fetch Geometric Layers & Render Map
          try {
            const layerRes = await fetch('/api/solar-layers', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ lat, lng })
            });
            const layerResult = await layerRes.json();
            
            if (layerResult.success && window.google) {
              const map = new google.maps.Map(document.getElementById("solar-map"), {
                center: { lat, lng },
                zoom: 20,
                mapTypeId: "satellite",
                disableDefaultUI: true,
                tilt: 0
              });

              // GeoTIFF Logic via CDN (annualFluxUrl + maskUrl)
              const fluxUrl = layerResult.data.annualFluxUrl;
              const maskUrl = layerResult.data.maskUrl;

              if (fluxUrl && maskUrl && window.GeoTIFF) {
                const [fluxBuffer, maskBuffer] = await Promise.all([
                   fetch(fluxUrl).then(r => r.arrayBuffer()),
                   fetch(maskUrl).then(r => r.arrayBuffer())
                ]);

                const tiffFlux = await GeoTIFF.fromArrayBuffer(fluxBuffer);
                const tiffMask = await GeoTIFF.fromArrayBuffer(maskBuffer);
                
                const imageFlux = await tiffFlux.getImage();
                const imageMask = await tiffMask.getImage();
                
                const dataFlux = (await imageFlux.readRasters())[0];
                const dataMask = (await imageMask.readRasters())[0];
                
                const width = imageFlux.getWidth();
                const height = imageFlux.getHeight();
                
                const canvas = document.createElement("canvas");
                canvas.width = width; canvas.height = height;
                const ctx = canvas.getContext("2d");
                const imgData = ctx.createImageData(width, height);

                let maxFlux = 0;
                for (let i = 0; i < dataFlux.length; i++) {
                    if (dataFlux[i] > maxFlux) maxFlux = dataFlux[i];
                }

                // Project Sunroof thermal palette mapper
                for (let i = 0; i < dataFlux.length; i++) {
                    const val = dataFlux[i];
                    const mask = dataMask[i];
                    if (mask === 0 || val <= 0) {
                        imgData.data[i*4+3] = 0; // transparent
                        continue;
                    }
                    const ratio = val / maxFlux;
                    let r, g, b;
                    if (ratio < 0.5) { // Purple to Orange
                        const pct = ratio * 2;
                        r = Math.floor(50 + (255 - 50) * pct);
                        g = Math.floor(0 + (100 - 0) * pct);
                        b = Math.floor(100 + (0 - 100) * pct);
                    } else { // Orange to Yellow
                        const pct = (ratio - 0.5) * 2;
                        r = 255;
                        g = Math.floor(100 + (255 - 100) * pct);
                        b = 0;
                    }
                    imgData.data[i*4] = r;
                    imgData.data[i*4+1] = g;
                    imgData.data[i*4+2] = b;
                    imgData.data[i*4+3] = 200; // 80% opacity
                }
                ctx.putImageData(imgData, 0, 0);

                const tiffBounds = imageFlux.getBoundingBox();
                // Google Solar API GeoTIFFs return bounds in UTM meters (e.g. EPSG:32610).
                // Because we know the map is exactly centered at (lat, lng), we can convert the 
                // physical dimensions back to geographical Lat/Lng boundaries via standard spherical math.
                const meterWidth = tiffBounds[2] - tiffBounds[0];
                const meterHeight = tiffBounds[3] - tiffBounds[1];

                const dLat = (meterHeight / 2) / 111320;
                const dLng = (meterWidth / 2) / (111320 * Math.cos(lat * Math.PI / 180));

                const mapBounds = new google.maps.LatLngBounds(
                    new google.maps.LatLng(lat - dLat, lng - dLng),
                    new google.maps.LatLng(lat + dLat, lng + dLng)
                );

                new google.maps.GroundOverlay(canvas.toDataURL("image/png"), mapBounds).setMap(map);
                document.getElementById('map-loading').style.display = 'none';
              }
            }
          } catch(e) {
            console.error("Map layer error", e);
            document.getElementById('map-loading').innerHTML = '<span style="color:var(--color-primary)">Map Unavailable</span>';
          }

        } else {
          resultsContainer.innerHTML = `
            <div style="color: var(--color-accent); font-weight: bold; margin-bottom: 8px;">Analysis Failed</div>
            <div style="color: var(--text-secondary); font-size: 0.875rem;">${result.error || "Unable to retrieve data for this address."}</div>
          `;
        }
      } catch (err) {
        resultsContainer.innerHTML = `
          <div style="color: var(--color-accent); font-weight: bold; margin-bottom: 8px;">Technical Connection Error</div>
          <div style="color: var(--text-secondary); font-size: 0.875rem;">Failed to connect to the Sisu Home API. 
            <br><br>• <strong>Locally:</strong> Run <code>python server.py</code> in your terminal.
            <br>• <strong>Production:</strong> Ensure this site is deployed to Netlify with your <code>GOOGLE_API_KEY</code> environment variable set.</div>
        `;
      } finally {
        analyzeBtn.innerText = originalText;
        analyzeBtn.disabled = false;
      }
    });
  }

  // --- Contact Form Handling (Zapier Integration) ---
  const contactForm = document.getElementById('sisu-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerText;
      
      // Gathering data
      const formData = {
        inquiry_type: document.getElementById('inquiry-type').value,
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
      };

      try {
        // 1. Loading State
        submitBtn.innerText = 'Sending...';
        submitBtn.disabled = true;

        // 2. Zapier POST (Note: Zapier's catch-hook expects JSON and returns 200)
        // We use mode: 'no-cors' if CORS issues occur, but standard fetch should work for catch hooks.
        const response = await fetch('https://hooks.zapier.com/hooks/catch/27085087/unv96b5/', {
          method: 'POST',
          body: JSON.stringify(formData)
        });

        // 3. Success State
        contactForm.innerHTML = `
          <div style="text-align: center; padding: var(--space-8);">
            <div style="font-size: 3rem; margin-bottom: var(--space-4);">✓</div>
            <h3 style="color: var(--color-primary); margin-bottom: var(--space-2);">Message Sent!</h3>
            <p class="text-secondary">Thank you, ${formData.name}. Our team has received your inquiry and will be in touch shortly.</p>
            <button class="btn btn-secondary mt-6" onclick="window.location.reload()">Send Another Message</button>
          </div>
        `;
      } catch (err) {
        console.error("Form Submission Error:", err);
        submitBtn.innerText = 'Submission Failed. Try Again?';
        submitBtn.disabled = false;
        
        // Revert text after 3 seconds
        setTimeout(() => {
          if (submitBtn.innerText.includes('Failed')) {
            submitBtn.innerText = originalBtnText;
          }
        }, 3000);
      }
    });
  }
});
