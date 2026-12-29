// Mobile nav toggle
    const navToggle = document.getElementById("navToggle");
    const navInner = document.getElementById("navInner");

    navToggle.addEventListener("click", () => {
      const isOpen = navInner.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navInner.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navInner.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Interactive 10-band EQ preview
    const bands = ["31Hz", "62Hz", "125Hz", "250Hz", "500Hz", "1kHz", "2kHz", "4kHz", "8kHz", "16kHz"];
    const presets = {
      flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      vocal: [-2, -1, 0, 2, 4, 4, 3, 1, 0, -1],
      bass: [6, 5, 4, 2, 0, 0, 0, 1, 2, 2],
      acoustic: [2, 1, 0, 1, 2, 1, 3, 3, 2, 1],
    };

    const eqBandsEl = document.getElementById("eqBands");
    const eqLine = document.getElementById("eqLine");
    const eqArea = document.getElementById("eqArea");
    const presetButtons = document.querySelectorAll(".preset-btn");

    const sliders = [];
    const valLabels = [];

    bands.forEach((label, idx) => {
      const bandDiv = document.createElement("div");
      bandDiv.className = "eq-band";

      const valSpan = document.createElement("span");
      valSpan.className = "eq-val";
      valSpan.textContent = "0";

      const wrap = document.createElement("div");
      wrap.className = "eq-slider-wrap";

      const input = document.createElement("input");
      input.type = "range";
      input.min = "-12";
      input.max = "12";
      input.step = "1";
      input.value = "0";
      input.className = "eq-slider";
      input.setAttribute("aria-label", `EQ ${label}`);

      input.addEventListener("input", () => {
        valSpan.textContent = input.value > 0 ? `+${input.value}` : input.value;
        presetButtons.forEach((b) => b.classList.remove("active"));
        drawCurve();
      });

      const freqSpan = document.createElement("span");
      freqSpan.className = "eq-freq";
      freqSpan.textContent = label;

      wrap.appendChild(input);
      bandDiv.appendChild(valSpan);
      bandDiv.appendChild(wrap);
      bandDiv.appendChild(freqSpan);
      eqBandsEl.appendChild(bandDiv);

      sliders.push(input);
      valLabels.push(valSpan);
    });

    function drawCurve() {
      const width = 400;
      const midY = 90;
      const scaleY = 64 / 12;
      const pts = sliders.map((s, i) => ({
        x: 14 + (i / (sliders.length - 1)) * (width - 28),
        y: midY - Number(s.value) * scaleY,
      }));

      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length - 2; i++) {
        const xc = (pts[i].x + pts[i + 1].x) / 2;
        const yc = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q ${pts[i].x} ${pts[i].y}, ${xc} ${yc}`;
      }
      const pen = pts[pts.length - 2];
      const last = pts[pts.length - 1];
      d += ` Q ${pen.x} ${pen.y}, ${last.x} ${last.y}`;

      eqLine.setAttribute("d", d);
      eqArea.setAttribute("d", `${d} L ${last.x} 180 L ${pts[0].x} 180 Z`);
    }

    presetButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const values = presets[btn.dataset.preset];
        if (!values) return;
        presetButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        values.forEach((v, i) => {
          sliders[i].value = String(v);
          valLabels[i].textContent = v > 0 ? `+${v}` : String(v);
        });
        drawCurve();
      });
    });

    drawCurve();