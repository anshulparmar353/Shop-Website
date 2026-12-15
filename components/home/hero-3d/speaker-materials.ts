import * as THREE from "three";

/**
 * Procedural offscreen CanvasTexture generators for 3D speaker surfaces.
 * Avoids any runtime external texture network requests.
 */
export function createPerforatedGrilleTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // White = opaque steel mesh, Dark transparent = perforated acoustic holes
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);

    ctx.globalCompositeOperation = "destination-out";
    const step = 16;
    const radius = 5.4;

    for (let row = 0; row * step < size + step; row++) {
      const y = row * step * 0.866;
      const offsetX = row % 2 === 1 ? step * 0.5 : 0;
      for (let col = -1; col * step < size + step; col++) {
        const x = col * step + offsetX;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,0,0,0.88)";
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = "source-over";
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 10);
  tex.needsUpdate = true;
  return tex;
}

export function createNameplateTexture(label = "TURBO"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 64);
    grad.addColorStop(0, "#d4d4d8");
    grad.addColorStop(0.5, "#f4f4f5");
    grad.addColorStop(1, "#a1a1aa");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 64);

    ctx.strokeStyle = "#52525b";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 56);

    ctx.fillStyle = "#171717";
    ctx.font = "700 32px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 128, 34);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createLedDisplayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#0b0b0c";
    ctx.fillRect(0, 0, 512, 96);

    // Restraint-tuned warm amber/silver equalizer bars
    const heights = [24, 42, 56, 36, 64, 48, 30, 54, 66, 40, 28, 46];
    const barW = 14;
    const gap = 10;
    const startX = 112;

    heights.forEach((h, i) => {
      const x = startX + i * (barW + gap);
      const y = 78 - h;
      ctx.fillStyle = i % 3 === 0 ? "#d6b08a" : "#e5e5e5";
      ctx.fillRect(x, y, barW, h);
    });

    ctx.fillStyle = "#a3a3a3";
    ctx.font = "600 16px monospace";
    ctx.textAlign = "left";
    ctx.fillText("AUX / BT", 24, 54);

    ctx.fillStyle = "#d6b08a";
    ctx.textAlign = "right";
    ctx.fillText("TURBO", 488, 54);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createParticleGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.32, "rgba(226, 206, 184, 0.7)");
    grad.addColorStop(1, "rgba(226, 206, 184, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      4,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, "rgba(0, 0, 0, 0.72)");
    grad.addColorStop(0.5, "rgba(0, 0, 0, 0.34)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
