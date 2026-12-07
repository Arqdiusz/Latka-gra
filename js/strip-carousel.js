// MENU AKTYWNOŚCI NA DOLE (od v0.8.276, wariant D z proto/menu, §95).
// Prosty szklany pasek od krawędzi do krawędzi, 5 widocznych ikon, środkowa
// większa = wybrana. Na środku stoi kremowe okienko, a ikony przesuwają się przez
// nie i rosną, gdy do niego wjeżdżają. Pozycje w pętli bez końca (dalsze
// wjeżdżają zza krawędzi). Przesunięcie palcem (z rozpędem), stuknięcie bocznej
// ikony → jedzie na środek, stuknięcie środkowej → uruchomienie.
// API jak dawne ArcCarousel (archive/arc-carousel.js): select, next, previous,
// measure, render, getSelected, drag, zdarzenia "arc:change" / "arc:activate".
(function (global) {
    "use strict";
    const mod = (value, n) => ((value % n) + n) % n;
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    // k kroków od środka (k = 0..3): środek ikony w poziomie (od środka ekranu) i średnica
    const XS = [0, 96, 162, 222],
        SIZES = [100, 70, 58, 50],
        FADE = [1, 1, 0.9, 0],
        FRAME = 112, // średnica kremowego okienka z ramką (v0.8.278: nie dotyka sąsiednich ikon)
        ICON_Y = 126; // środek ikon nad dolną krawędzią ekranu (v0.8.278: wyżej, nad komunikatem przeglądarki o pełnym ekranie)
    const at = (arr, d) => {
        const n = arr.length - 1;
        if (d >= n) return arr[n];
        const i = Math.floor(d);
        return arr[i] + (arr[i + 1] - arr[i]) * (d - i);
    };
    class StripCarousel {
        constructor(root, { items, selectedId = null } = {}) {
            if (!(root instanceof HTMLElement)) throw new TypeError("StripCarousel: wymagany element HTML.");
            this.root = root;
            this.items = [];
            this.position = 0;
            this.target = 0;
            this.drag = null;
            this.raf = 0;
            this.lastTime = 0;
            this.changedId = null;
            this.focusAfterSnap = false;
            this.flashTimer = 0;
            this.destroyed = false;
            this.abort = new AbortController();
            this.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
            root.classList.add("strip-menu");
            root.setAttribute("role", "group");
            if (!root.hasAttribute("aria-label")) root.setAttribute("aria-label", "Menu aktywności");
            root.replaceChildren();
            this.frame = document.createElement("div");
            this.frame.className = "strip-menu__frame";
            this.frame.setAttribute("aria-hidden", "true");
            root.append(this.frame);
            this.slots = [-3, -2, -1, 0, 1, 2, 3].map((offset) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "strip-menu__button";
                button.draggable = false;
                const icon = document.createElement("span");
                icon.className = "strip-menu__icon";
                icon.setAttribute("aria-hidden", "true");
                button.append(icon);
                root.append(button);
                return { offset, button, icon, currentId: null };
            });
            const on = (name, fn, options = {}) => root.addEventListener(name, fn, { ...options, signal: this.abort.signal });
            on("pointerdown", (e) => this.pointerDown(e));
            on("pointermove", (e) => this.pointerMove(e), { passive: false });
            on("pointerup", (e) => this.pointerUp(e));
            on("pointercancel", (e) => this.pointerCancel(e));
            on("lostpointercapture", (e) => this.pointerCancel(e));
            on("dragstart", (e) => e.preventDefault());
            // gesty obsługuje pointer…; detail=0 = klawiatura / czytnik ekranu
            on("click", (e) => {
                if (e.detail !== 0) return;
                const b = e.target.closest(".strip-menu__button");
                if (b && root.contains(b)) this.tap(Number(b.dataset.logicalIndex));
            });
            on("keydown", (e) => this.keyDown(e));
            if ("ResizeObserver" in global) {
                this.observer = new ResizeObserver(() => {
                    if (this.drag) {
                        this.drag = null;
                        root.classList.remove("is-dragging");
                        this.target = Math.round(this.position);
                    }
                    this.measure();
                    this.render();
                    this.animate();
                });
                this.observer.observe(root);
            } else global.addEventListener("resize", () => (this.measure(), this.render()), { signal: this.abort.signal });
            this.measure();
            this.setItems(items, { selectedId });
        }
        validate(items) {
            if (!Array.isArray(items) || items.length < 1) throw new TypeError("StripCarousel: podaj co najmniej jedną ikonę.");
            const seen = new Set();
            return items.map((item) => {
                if (!item || item.id == null) throw new TypeError("Każda ikona potrzebuje id.");
                const id = String(item.id);
                if (!id || seen.has(id)) throw new TypeError("Id ikon muszą być niepuste i unikalne.");
                seen.add(id);
                return { ...item, id, label: String(item.label || id), svg: String(item.svg || "") };
            });
        }
        measure() {
            // układ logiczny (bez skali #game): szerokość 384, wysokość paska z CSS
            this.width = Math.max(1, this.root.clientWidth);
            this.height = Math.max(100, this.root.clientHeight);
            this.spacing = XS[1]; // tyle przesuwa palec na jedną pozycję
            // pasek (CSS: 148 px + --menu-lift) stoi na dole ekranu, ikony wyżej niż środek paska
            this.cy = this.height - ICON_Y;
            const f = this.frame.style;
            f.width = f.height = FRAME + "px";
            f.left = this.width / 2 + "px";
            f.top = this.cy + "px";
        }
        setItems(items, { selectedId = null } = {}) {
            const parsed = this.validate(items);
            this.cancelDrag();
            this.items = parsed;
            const found = parsed.findIndex((item) => item.id === String(selectedId));
            this.position = this.target = found >= 0 ? found : 0;
            this.changedId = null;
            this.slots.forEach((slot) => {
                slot.currentId = null;
                slot.button.classList.remove("is-activated");
            });
            this.render();
            this.emitChange();
            return this;
        }
        getSelected() {
            const index = mod(Math.round(this.position), this.items.length);
            return { ...this.items[index], index };
        }
        select(id, { animate = true } = {}) {
            const index = this.items.findIndex((item) => item.id === String(id));
            if (index < 0) return false;
            this.cancelDrag();
            const n = this.items.length,
                nearest = Math.round(this.position);
            let d = mod(index - mod(nearest, n), n);
            if (d > n / 2) d -= n;
            this.target = nearest + d;
            if (!animate || this.reduced) {
                this.position = this.target;
                this.finishSnap();
            } else this.animate();
            return true;
        }
        next() {
            if (this.items.length < 2) return;
            this.cancelDrag();
            this.target = Math.round(this.target) + 1;
            this.animate();
        }
        previous() {
            if (this.items.length < 2) return;
            this.cancelDrag();
            this.target = Math.round(this.target) - 1;
            this.animate();
        }
        render() {
            if (this.destroyed || !this.items.length) return;
            const n = this.items.length,
                center = Math.round(this.position);
            for (const slot of this.slots) {
                const logical = center + slot.offset,
                    r = logical - this.position,
                    a = Math.abs(r),
                    item = this.items[mod(logical, n)];
                // przy małej liczbie pozycji ta sama ikona nie może być widoczna dwa razy
                const enabled = Math.abs(slot.offset) <= Math.floor((n - 1) / 2) || (n % 2 === 0 && slot.offset === (r < 0 ? -n / 2 : n / 2));
                const size = at(SIZES, a),
                    x = this.width / 2 + Math.sign(r) * at(XS, a),
                    opacity = enabled ? at(FADE, a) : 0;
                if (slot.currentId !== item.id) {
                    slot.icon.innerHTML = item.svg;
                    slot.currentId = item.id;
                    slot.button.classList.remove("is-activated");
                }
                const b = slot.button;
                b.dataset.id = item.id;
                b.dataset.logicalIndex = String(logical);
                b.style.width = b.style.height = size + "px";
                b.style.transform = `translate(${(x - size / 2).toFixed(2)}px,${(this.cy - size / 2).toFixed(2)}px)`;
                b.style.opacity = String(opacity);
                b.style.visibility = opacity > 0.015 ? "visible" : "hidden";
                b.style.pointerEvents = opacity > 0.1 ? "auto" : "none";
                b.style.zIndex = String(Math.round(20 - a * 4));
                b.style.setProperty("--item-color", item.color || "#e9dfbd");
                b.classList.toggle("is-mid", a < 0.5);
                b.tabIndex = slot.offset === 0 ? 0 : -1;
                b.setAttribute("aria-current", String(slot.offset === 0));
                b.setAttribute("aria-label", (slot.offset === 0 ? "Uruchom: " : "Wybierz: ") + item.label);
            }
        }
        // przelicznik: piksele ekranu → piksele układu (skala #game)
        k() {
            const r = this.root.getBoundingClientRect();
            return r.width / this.width || 1;
        }
        pointerDown(e) {
            if (e.button !== 0 || this.drag || this.destroyed) return;
            const b = e.target.closest && e.target.closest(".strip-menu__button");
            cancelAnimationFrame(this.raf);
            this.raf = 0;
            this.focusAfterSnap = false;
            this.drag = {
                id: e.pointerId,
                startX: e.clientX,
                startY: e.clientY,
                lastX: e.clientX,
                k: this.k(),
                logical: b ? Number(b.dataset.logicalIndex) : null,
                moved: false,
                lastTime: performance.now(),
                velocity: 0,
            };
            try {
                this.root.setPointerCapture(e.pointerId);
            } catch (_) {}
        }
        pointerMove(e) {
            const d = this.drag;
            if (!d || d.id !== e.pointerId) return;
            if (!d.moved) {
                if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 8) return;
                d.moved = true;
                this.root.classList.add("is-dragging");
            }
            e.preventDefault();
            if (this.items.length < 2) return;
            const now = performance.now(),
                dt = now - d.lastTime,
                dp = -(e.clientX - d.lastX) / d.k / this.spacing; // palec w lewo → kolejne z prawej
            if (dt > 0) d.velocity = 0.5 * d.velocity + 0.5 * (dp / dt);
            d.lastTime = now;
            d.lastX = e.clientX;
            this.position += dp;
            this.target = this.position;
            this.render();
        }
        pointerUp(e) {
            const d = this.drag;
            if (!d || d.id !== e.pointerId) return;
            this.drag = null;
            this.root.classList.remove("is-dragging");
            try {
                if (this.root.hasPointerCapture(e.pointerId)) this.root.releasePointerCapture(e.pointerId);
            } catch (_) {}
            if (d.moved) {
                const v = performance.now() - d.lastTime < 90 ? d.velocity : 0;
                this.target = Math.round(this.position + clamp(v * 160, -2.5, 2.5));
                this.animate();
            } else if (d.logical !== null) this.tap(d.logical);
            else {
                this.target = Math.round(this.position);
                this.animate();
            }
        }
        pointerCancel(e) {
            if (!this.drag || this.drag.id !== e.pointerId) return;
            this.drag = null;
            this.root.classList.remove("is-dragging");
            this.target = Math.round(this.position);
            this.animate();
        }
        cancelDrag() {
            if (!this.drag) return;
            const id = this.drag.id;
            this.drag = null;
            this.root.classList.remove("is-dragging");
            try {
                if (this.root.hasPointerCapture(id)) this.root.releasePointerCapture(id);
            } catch (_) {}
        }
        tap(logical) {
            if (this.destroyed) return;
            const selected = Math.round(this.position),
                settled = Math.abs(this.position - selected) < 0.035 && Math.abs(this.position - this.target) < 0.035;
            if (logical === selected && settled) {
                this.position = this.target = selected;
                this.render();
                this.activate();
            } else {
                this.target = logical;
                this.animate();
            }
        }
        midSlot() {
            return this.slots[3];
        }
        activate() {
            const detail = this.getSelected();
            clearTimeout(this.flashTimer);
            this.slots.forEach((s) => s.button.classList.remove("is-activated"));
            this.midSlot().button.classList.add("is-activated");
            this.flashTimer = setTimeout(() => this.slots.forEach((s) => s.button.classList.remove("is-activated")), 230);
            this.root.dispatchEvent(new CustomEvent("arc:activate", { detail, bubbles: true, composed: true }));
        }
        emitChange() {
            const detail = this.getSelected();
            if (detail.id === this.changedId) return;
            this.changedId = detail.id;
            this.root.dispatchEvent(new CustomEvent("arc:change", { detail, bubbles: true, composed: true }));
        }
        finishSnap() {
            this.position = this.target = mod(Math.round(this.target), this.items.length);
            this.render();
            this.emitChange();
            if (this.focusAfterSnap) {
                this.focusAfterSnap = false;
                this.midSlot().button.focus({ preventScroll: true });
            }
        }
        animate() {
            if (this.destroyed || this.drag) return;
            if (this.reduced) {
                this.finishSnap();
                return;
            }
            if (this.raf) return;
            this.lastTime = performance.now();
            const frame = (now) => {
                this.raf = 0;
                if (this.destroyed || this.drag) return;
                const dt = Math.min(0.05, (now - this.lastTime) / 1000);
                this.lastTime = now;
                this.position += (this.target - this.position) * (1 - Math.exp(-16 * dt));
                this.render();
                if (Math.abs(this.target - this.position) < 0.002) this.finishSnap();
                else this.raf = requestAnimationFrame(frame);
            };
            this.raf = requestAnimationFrame(frame);
        }
        keyDown(e) {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                this.focusAfterSnap = true;
                if (e.key === "ArrowRight") this.next();
                else this.previous();
            } else if (e.key === "Home" || e.key === "End") {
                e.preventDefault();
                this.focusAfterSnap = true;
                this.select(this.items[e.key === "Home" ? 0 : this.items.length - 1].id);
            }
        }
        destroy() {
            this.cancelDrag();
            this.destroyed = true;
            cancelAnimationFrame(this.raf);
            clearTimeout(this.flashTimer);
            this.abort.abort();
            this.observer?.disconnect();
            this.root.replaceChildren();
            this.root.classList.remove("strip-menu", "is-dragging");
        }
    }
    global.StripCarousel = StripCarousel;
})(window);
