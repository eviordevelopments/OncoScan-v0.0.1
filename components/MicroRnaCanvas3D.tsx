"use client";

import { useEffect, useRef } from "react";

interface Particle3D {
  // Stage 1: MicroRNA double-strand hairpin
  hX: number;
  hY: number;
  hZ: number;
  // Stage 2: Microfluidic laminar channels
  channelIdx: number;
  laneY: number;
  laneZ: number;
  flowOffset: number;
  flowSpeed: number;
  // Stage 3: Quantum Dots + Optical capture chamber
  qX: number;
  qY: number;
  qZ: number;
  qCluster: number;
  qColor: string;
  // Stage 4: Spectrophotometric optical spectrum + AI classification
  sX: number;
  sY: number;
  sZ: number;
  sColor: string;
  // Base properties
  color: string;
  size: number;
  type: "backbone" | "base" | "loop" | "aura";
  phase: number;
}

interface MicroRnaCanvas3DProps {
  scrollProgress: number; // 0 to 1
  theme?: "light" | "dark";
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function gaussian(x: number, mu: number, sigma: number): number {
  const d = (x - mu) / sigma;
  return Math.exp(-0.5 * d * d);
}

export function MicroRnaCanvas3D({ scrollProgress, theme = "light" }: MicroRnaCanvas3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollRef = useRef<number>(scrollProgress);
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.parentElement?.clientWidth || 800;
    let height = canvas.parentElement?.clientHeight || 600;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Core Palette (Apple × Ultrahuman × Neuralink Biotech)
    const colorBlue = "#0052FF";
    const colorCobalt = "#1832C7";
    const colorRed = "#EF4444";
    const colorCyan = "#06B6D4";
    const colorEmerald = "#10B981";
    const colorBlueSoft = "#38BDF8";
    const colorRedSoft = "#F87171";

    // Quantum Dot cluster centers for Stage 3
    const qdCenters = [
      { x: 0, y: 0, z: 0, color: colorCyan },
      { x: -96, y: -64, z: 42, color: colorBlue },
      { x: 92, y: -74, z: -34, color: colorRed },
      { x: -86, y: 76, z: -44, color: colorEmerald },
      { x: 98, y: 68, z: 40, color: colorCyan },
      { x: 0, y: -118, z: 24, color: colorBlue },
      { x: 0, y: 116, z: -24, color: colorRed },
    ];

    // Deterministic pseudo-random helper for consistent geometry
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const particles: Particle3D[] = [];
    const stemLength = 34;
    const helixRadius = 54;
    const pitch = 14;
    const numChannels = 7;

    const addParticle = (
      hX: number,
      hY: number,
      hZ: number,
      color: string,
      size: number,
      type: Particle3D["type"],
      idx: number
    ) => {
      // Stage 2: Assign to microfluidic laminar channel
      const channelIdx = idx % numChannels;
      const laneNorm = (channelIdx / (numChannels - 1)) * 2 - 1; // -1 to 1
      const laneY = laneNorm * 130;
      const laneZ = ((idx % 3) - 1) * 12;
      // Poiseuille laminar flow: center channels move faster than edge channels
      const laminarFactor = 1.25 - 0.55 * laneNorm * laneNorm;
      const flowSpeed = (0.75 + rand() * 0.25) * laminarFactor;
      const flowOffset = rand();

      // Stage 3: Assign to Quantum Dot capture cluster
      const qCluster = idx % qdCenters.length;
      const center = qdCenters[qCluster];
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const isCore = type === "backbone" && idx % 4 === 0;
      const r = isCore ? 8 + rand() * 14 : 24 + rand() * 36;
      const qX = center.x + r * Math.sin(phi) * Math.cos(theta);
      const qY = center.y + r * Math.sin(phi) * Math.sin(theta);
      const qZ = center.z + r * Math.cos(phi);

      // Stage 4: Spectrophotometric 3-band optical spectrum curve
      const band = idx % 3; // 0: primary miR-21 peak, 1: QD-585 peak, 2: ref peak
      const tNorm = ((idx * 0.6180339887) % 1); // Golden-ratio even spread across wavelength X
      const sX = (tNorm - 0.5) * 390;
      const sZ = (band - 1) * 56;
      const peakAmp =
        band === 0
          ? 185 * gaussian(tNorm, 0.34, 0.085) + 54 * gaussian(tNorm, 0.68, 0.1)
          : band === 1
          ? 160 * gaussian(tNorm, 0.56, 0.09) + 46 * gaussian(tNorm, 0.28, 0.09)
          : 140 * gaussian(tNorm, 0.76, 0.075) + 36 * gaussian(tNorm, 0.45, 0.11);
      const baselineY = 104;
      const sY = baselineY - peakAmp - (type === "aura" ? rand() * 16 : 0);
      const sColor = band === 0 ? colorBlue : band === 1 ? colorCyan : colorRed;

      particles.push({
        hX,
        hY,
        hZ,
        channelIdx,
        laneY,
        laneZ,
        flowOffset,
        flowSpeed,
        qX,
        qY,
        qZ,
        qCluster,
        qColor: center.color,
        sX,
        sY,
        sZ,
        sColor,
        color,
        size,
        type,
        phase: rand() * Math.PI * 2,
      });
    };

    let pIdx = 0;

    // 1. Helix Stem (Blue & Red complementary strands + base pairs)
    for (let i = 0; i < stemLength; i++) {
      const angle = i * 0.44;
      const y = (i - stemLength / 2) * pitch;

      addParticle(Math.cos(angle) * helixRadius, y, Math.sin(angle) * helixRadius, colorBlue, 3.4, "backbone", pIdx++);
      addParticle(
        Math.cos(angle + Math.PI) * helixRadius,
        y,
        Math.sin(angle + Math.PI) * helixRadius,
        colorRed,
        3.4,
        "backbone",
        pIdx++
      );

      for (let s = 1; s <= 3; s++) {
        const factor = s / 4;
        const bx = Math.cos(angle) * helixRadius * (1 - factor) + Math.cos(angle + Math.PI) * helixRadius * factor;
        const bz = Math.sin(angle) * helixRadius * (1 - factor) + Math.sin(angle + Math.PI) * helixRadius * factor;
        addParticle(bx, y, bz, s <= 2 ? colorBlueSoft : colorRedSoft, 2.0, "base", pIdx++);
      }
    }

    // 2. Hairpin Loop
    const loopSteps = 20;
    const apexY = (stemLength / 2) * pitch;
    const loopRadius = helixRadius * 0.95;
    for (let j = 0; j <= loopSteps; j++) {
      const theta = (j / loopSteps) * Math.PI;
      const lx = Math.cos(theta) * loopRadius;
      const ly = apexY + Math.sin(theta) * loopRadius * 1.25;
      const lz = Math.sin(theta * 2) * 16;
      addParticle(lx, ly, lz, j <= loopSteps / 2 ? colorBlue : colorRed, 3.3, "loop", pIdx++);
    }

    // 3. Molecular Aura
    for (let k = 0; k < 120; k++) {
      const u = rand() * Math.PI * 2;
      const v = (rand() - 0.5) * stemLength * pitch * 1.3;
      const rad = helixRadius * 1.15 + rand() * 44;
      addParticle(
        Math.cos(u) * rad,
        v,
        Math.sin(u) * rad,
        k % 2 === 0 ? colorBlue : colorRed,
        rand() * 2.1 + 1.2,
        "aura",
        pIdx++
      );
    }

    let baseTime = 0;

    // 3D Projection helper
    const projectPoint = (
      x: number,
      y: number,
      z: number,
      cosX: number,
      sinX: number,
      cosY: number,
      sinY: number,
      cosZ: number,
      sinZ: number,
      cameraZ: number,
      panY: number,
      fov: number,
      centerX: number,
      centerY: number
    ) => {
      const y1 = y * cosX - z * sinX;
      const z1 = y * sinX + z * cosX;

      const x2 = x * cosY + z1 * sinY;
      const z2 = -x * sinY + z1 * cosY;

      const x3 = x2 * cosZ - y1 * sinZ;
      const y3 = x2 * sinZ + y1 * cosZ + panY;

      const totalZ = z2 + cameraZ;
      const scale = fov / Math.max(totalZ, 60);
      return {
        sx: x3 * scale + centerX,
        sy: y3 * scale + centerY,
        scale,
        totalZ,
      };
    };

    const render = () => {
      baseTime += 0.015;
      ctx.clearRect(0, 0, width, height);

      const prog = scrollRef.current;

      // Smooth 4-stage blend weights (always sum to 1.0)
      const t12 = smoothstep(0.35, 0.47, prog); // 01 Biomarcador -> 02 Microfluidos
      const t23 = smoothstep(0.59, 0.70, prog); // 02 Microfluidos -> 03 Puntos Cuánticos y Óptica
      const t34 = smoothstep(0.81, 0.90, prog); // 03 Puntos Cuánticos -> 04 Espectro Óptico + IA

      const wHelix = 1 - t12;
      const wMicro = t12 * (1 - t23);
      const wQdot = t23 * (1 - t34);
      const wSpec = t34;

      // Stage-aware camera angles for maximum readability of each mechanism
      const helixRotY = baseTime * 0.42 + prog * Math.PI * 2.4;
      const helixRotX = Math.sin(baseTime * 0.25) * 0.14;
      const helixRotZ = -0.36 + Math.cos(baseTime * 0.2) * 0.06;

      const microRotY = -0.32 + Math.sin(baseTime * 0.3) * 0.12;
      const microRotX = 0.42 + Math.cos(baseTime * 0.25) * 0.06;
      const microRotZ = -0.1;

      const qdotRotY = baseTime * 0.32;
      const qdotRotX = 0.18 + Math.sin(baseTime * 0.28) * 0.08;
      const qdotRotZ = 0.0;

      const specRotY = -0.28 + Math.sin(baseTime * 0.26) * 0.12;
      const specRotX = 0.28 + Math.cos(baseTime * 0.22) * 0.04;
      const specRotZ = 0.0;

      const rotY = helixRotY * wHelix + microRotY * wMicro + qdotRotY * wQdot + specRotY * wSpec;
      const rotX = helixRotX * wHelix + microRotX * wMicro + qdotRotX * wQdot + specRotX * wSpec;
      const rotZ = helixRotZ * wHelix + microRotZ * wMicro + qdotRotZ * wQdot + specRotZ * wSpec;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);

      const isDesktop = width >= 768;
      const stageW = width >= 1024 ? width * 0.54 : isDesktop ? width * 0.62 : width * 0.88;
      const stageH = height * 0.82;
      const targetSpan = Math.min(stageW, stageH * 1.15);

      // Guaranteed full-lateral scale across all viewports (1280px -> 2560px)
      const cameraZ = 520;
      const stageZoom = 0.56 * wHelix + 0.92 * wMicro + 0.90 * wQdot + 0.90 * wSpec;
      const fov = (targetSpan / 340) * cameraZ * stageZoom;
      const panY = -10 * wSpec;

      const centerX = width >= 1024 ? width * 0.70 : isDesktop ? width * 0.66 : width * 0.54;
      const centerY = height * 0.53;

      const proj = (x: number, y: number, z: number) =>
        projectPoint(x, y, z, cosX, sinX, cosY, sinY, cosZ, sinZ, cameraZ, panY, fov, centerX, centerY);

      // ============================================================
      // STAGE 2 BACKGROUND GEOMETRY: MICROFLUIDIC CHIP & CHANNELS
      // ============================================================
      if (wMicro > 0.02) {
        ctx.save();
        const chipHalfW = 205;
        const chipHalfH = 154;
        const chipZ = 22;

        // Subtle glass chip slab outline (top & bottom planes)
        const drawChipRect = (zPos: number, strokeAlpha: number, fillAlpha: number) => {
          const c1 = proj(-chipHalfW, -chipHalfH, zPos);
          const c2 = proj(chipHalfW, -chipHalfH, zPos);
          const c3 = proj(chipHalfW, chipHalfH, zPos);
          const c4 = proj(-chipHalfW, chipHalfH, zPos);

          ctx.beginPath();
          ctx.moveTo(c1.sx, c1.sy);
          ctx.lineTo(c2.sx, c2.sy);
          ctx.lineTo(c3.sx, c3.sy);
          ctx.lineTo(c4.sx, c4.sy);
          ctx.closePath();
          if (fillAlpha > 0) {
            ctx.fillStyle = `rgba(24, 50, 199, ${fillAlpha * wMicro})`;
            ctx.fill();
          }
          ctx.strokeStyle = `rgba(24, 50, 199, ${strokeAlpha * wMicro})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        };

        drawChipRect(-chipZ, 0.22, 0.04);
        drawChipRect(chipZ, 0.34, 0.03);

        // Parallel laminar microchannel guide rails
        for (let c = 0; c < numChannels; c++) {
          const laneNorm = (c / (numChannels - 1)) * 2 - 1;
          const ly = laneNorm * 130;
          const pStart = proj(-chipHalfW + 12, ly, 0);
          const pEnd = proj(chipHalfW - 12, ly, 0);

          ctx.beginPath();
          ctx.moveTo(pStart.sx, pStart.sy);
          ctx.lineTo(pEnd.sx, pEnd.sy);
          ctx.strokeStyle =
            c === 3
              ? `rgba(0, 82, 255, ${0.48 * wMicro})`
              : `rgba(56, 189, 248, ${0.32 * wMicro})`;
          ctx.lineWidth = c === 3 ? 2.4 : 1.5;
          ctx.stroke();

          // Inlet / Outlet port rings
          ctx.beginPath();
          ctx.arc(pStart.sx, pStart.sy, 4.2 * pStart.scale, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(24, 50, 199, ${0.45 * wMicro})`;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(pEnd.sx, pEnd.sy, 4.2 * pEnd.scale, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(239, 68, 68, ${0.45 * wMicro})`;
          ctx.stroke();
        }
        ctx.restore();
      }

      // ============================================================
      // STAGE 3 BACKGROUND GEOMETRY: EXCITATION LASER & PHOTON WAVES
      // ============================================================
      if (wQdot > 0.02) {
        ctx.save();
        const origin = proj(0, 0, 0);
        const laserSrc = proj(-260, -160, 50);
        const detectorPt = proj(235, 0, 0);

        // Excitation laser beam cone hitting central optical chamber
        const beamGrad = ctx.createLinearGradient(laserSrc.sx, laserSrc.sy, origin.sx, origin.sy);
        beamGrad.addColorStop(0, `rgba(0, 82, 255, ${0.03 * wQdot})`);
        beamGrad.addColorStop(0.6, `rgba(6, 182, 212, ${0.28 * wQdot})`);
        beamGrad.addColorStop(1, `rgba(0, 82, 255, ${0.52 * wQdot})`);

        ctx.beginPath();
        ctx.moveTo(laserSrc.sx, laserSrc.sy);
        ctx.lineTo(origin.sx - 26, origin.sy + 26);
        ctx.lineTo(origin.sx + 26, origin.sy - 26);
        ctx.closePath();
        ctx.fillStyle = beamGrad;
        ctx.fill();

        // Central core excitation ray
        ctx.beginPath();
        ctx.moveTo(laserSrc.sx, laserSrc.sy);
        ctx.lineTo(origin.sx, origin.sy);
        ctx.strokeStyle = `rgba(0, 82, 255, ${0.62 * wQdot})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Spectrophotometric emission rays from Quantum Dots toward detector
        for (let q = 0; q < qdCenters.length; q++) {
          const qc = proj(qdCenters[q].x, qdCenters[q].y, qdCenters[q].z);
          ctx.beginPath();
          ctx.moveTo(qc.sx, qc.sy);
          ctx.lineTo(detectorPt.sx, detectorPt.sy);
          ctx.strokeStyle = `rgba(6, 182, 212, ${0.18 * wQdot})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          // Pulsing fluorescent ring around each Quantum Dot
          const pulse = (baseTime * 0.9 + q * 0.37) % 1;
          const ringR = (14 + pulse * 46) * qc.scale;
          ctx.beginPath();
          ctx.arc(qc.sx, qc.sy, ringR, 0, Math.PI * 2);
          ctx.strokeStyle =
            q % 2 === 0
              ? `rgba(6, 182, 212, ${(1 - pulse) * 0.52 * wQdot})`
              : `rgba(239, 68, 68, ${(1 - pulse) * 0.44 * wQdot})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }

        // Detector sensor arc on the right
        ctx.beginPath();
        ctx.arc(origin.sx, origin.sy, 215 * origin.scale, -0.48, 0.48);
        ctx.strokeStyle = `rgba(24, 50, 199, ${0.42 * wQdot})`;
        ctx.lineWidth = 3.2;
        ctx.stroke();

        ctx.restore();
      }

      // ============================================================
      // STAGE 4 BACKGROUND GEOMETRY: OPTICAL SPECTRUM & AI LATTICE
      // ============================================================
      if (wSpec > 0.02) {
        ctx.save();
        const baselineY = 104;

        // Subtle 3D spectral grid floor
        for (let gz = -76; gz <= 76; gz += 38) {
          const pL = proj(-200, baselineY, gz);
          const pR = proj(200, baselineY, gz);
          ctx.beginPath();
          ctx.moveTo(pL.sx, pL.sy);
          ctx.lineTo(pR.sx, pR.sy);
          ctx.strokeStyle = `rgba(148, 163, 184, ${0.32 * wSpec})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        for (let gx = -195; gx <= 195; gx += 48.75) {
          const pF = proj(gx, baselineY, -76);
          const pB = proj(gx, baselineY, 76);
          ctx.beginPath();
          ctx.moveTo(pF.sx, pF.sy);
          ctx.lineTo(pB.sx, pB.sy);
          ctx.strokeStyle = `rgba(148, 163, 184, ${0.26 * wSpec})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        // 3 Continuous spectrophotometric curves + shaded area under peak
        const bands = [
          {
            z: -56,
            stroke: `rgba(0, 82, 255, ${0.82 * wSpec})`,
            fill: `rgba(0, 82, 255, ${0.1 * wSpec})`,
            fn: (t: number) =>
              185 * gaussian(t, 0.34, 0.085) * (1 + Math.sin(baseTime * 1.8) * 0.04) +
              54 * gaussian(t, 0.68, 0.1),
            peakT: 0.34,
          },
          {
            z: 0,
            stroke: `rgba(6, 182, 212, ${0.8 * wSpec})`,
            fill: `rgba(6, 182, 212, ${0.09 * wSpec})`,
            fn: (t: number) =>
              160 * gaussian(t, 0.56, 0.09) * (1 + Math.cos(baseTime * 1.6) * 0.04) +
              46 * gaussian(t, 0.28, 0.09),
            peakT: 0.56,
          },
          {
            z: 56,
            stroke: `rgba(239, 68, 68, ${0.78 * wSpec})`,
            fill: `rgba(239, 68, 68, ${0.08 * wSpec})`,
            fn: (t: number) =>
              140 * gaussian(t, 0.76, 0.075) * (1 + Math.sin(baseTime * 1.4 + 1) * 0.04) +
              36 * gaussian(t, 0.45, 0.11),
            peakT: 0.76,
          },
        ];

        const steps = 52;
        for (const b of bands) {
          ctx.beginPath();
          const firstBase = proj(-195, baselineY, b.z);
          ctx.moveTo(firstBase.sx, firstBase.sy);
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const x = (t - 0.5) * 390;
            const y = baselineY - b.fn(t);
            const pt = proj(x, y, b.z);
            ctx.lineTo(pt.sx, pt.sy);
          }
          const lastBase = proj(195, baselineY, b.z);
          ctx.lineTo(lastBase.sx, lastBase.sy);
          ctx.closePath();
          ctx.fillStyle = b.fill;
          ctx.fill();

          // Curve top stroke
          ctx.beginPath();
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const x = (t - 0.5) * 390;
            const y = baselineY - b.fn(t);
            const pt = proj(x, y, b.z);
            if (s === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.strokeStyle = b.stroke;
          ctx.lineWidth = 2.8;
          ctx.stroke();

          // AI Peak Detection marker & drop line
          const pkX = (b.peakT - 0.5) * 390;
          const pkTop = proj(pkX, baselineY - b.fn(b.peakT), b.z);
          const pkBot = proj(pkX, baselineY, b.z);
          ctx.beginPath();
          ctx.setLineDash([5, 5]);
          ctx.moveTo(pkTop.sx, pkTop.sy);
          ctx.lineTo(pkBot.sx, pkBot.sy);
          ctx.strokeStyle = b.stroke;
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.arc(pkTop.sx, pkTop.sy, 6.0 * pkTop.scale, 0, Math.PI * 2);
          ctx.fillStyle = b.stroke;
          ctx.fill();
        }

        ctx.restore();
      }

      // ============================================================
      // MORPHED 3D PARTICLES ACROSS ALL 4 STAGES
      // ============================================================
      const expansion = Math.sin(Math.min(prog * 2.2, 1) * Math.PI) * 0.45 * wHelix;

      const projected = particles.map((p) => {
        // Stage 1 position (MicroRNA double helix)
        const wave = Math.sin(baseTime * 2 + p.hY * 0.03) * 3.8;
        let x1 = p.hX + wave;
        const y1 = p.hY;
        let z1 = p.hZ;
        if (p.type === "backbone" || p.type === "base") {
          x1 *= 1 + expansion * 0.25;
          z1 *= 1 + expansion * 0.25;
        }

        // Stage 2 position (Continuous laminar microfluidic flow)
        const flowPhase = (p.flowOffset + baseTime * 0.11 * p.flowSpeed) % 1;
        const x2 = (flowPhase - 0.5) * 385;
        const y2 = p.laneY + Math.sin(baseTime * 2.2 + p.phase) * 2.6;
        const z2 = p.laneZ;

        // Stage 3 position (Quantum Dot capture clusters vibrating with excitation energy)
        const excite = Math.sin(baseTime * 3.2 + p.phase) * 3.0;
        const x3 = p.qX + excite;
        const y3 = p.qY + Math.cos(baseTime * 2.8 + p.phase) * 3.0;
        const z3 = p.qZ;

        // Stage 4 position (Optical spectrum curve points)
        const specPulse = Math.sin(baseTime * 1.8 + p.sX * 0.02) * 3.5;
        const x4 = p.sX;
        const y4 = p.sY + specPulse;
        const z4 = p.sZ;

        // Blend 3D coordinates smoothly across stages
        const px = x1 * wHelix + x2 * wMicro + x3 * wQdot + x4 * wSpec;
        const py = y1 * wHelix + y2 * wMicro + y3 * wQdot + y4 * wSpec;
        const pz = z1 * wHelix + z2 * wMicro + z3 * wQdot + z4 * wSpec;

        const pt = proj(px, py, pz);
        const alpha = Math.min(Math.max((pt.totalZ / 620) * 0.95, 0.32), 1);

        // Dominant stage color
        const activeColor =
          wSpec > 0.5
            ? p.sColor
            : wQdot > 0.5
            ? p.qColor
            : wMicro > 0.5
            ? p.channelIdx === 3
              ? colorBlue
              : p.color
            : p.color;

        const sizeBoost = 1.12 + wMicro * 0.18 + wQdot * 0.35 + wSpec * 0.05;

        return {
          screenX: pt.sx,
          screenY: pt.sy,
          scale: pt.scale,
          totalZ: pt.totalZ,
          alpha,
          color: activeColor,
          size: Math.max(p.size * pt.scale * sizeBoost, 1.0),
          type: p.type,
        };
      });

      projected.sort((a, b) => b.totalZ - a.totalZ);

      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        if (pt.screenX < -24 || pt.screenX > width + 24 || pt.screenY < -24 || pt.screenY > height + 24) {
          continue;
        }

        ctx.beginPath();
        ctx.arc(pt.screenX, pt.screenY, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = pt.alpha;
        ctx.fill();

        if (pt.size > 2.4) {
          ctx.beginPath();
          ctx.arc(pt.screenX, pt.screenY, pt.size * (2.2 + wQdot * 1.1), 0, Math.PI * 2);
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = pt.alpha * (0.17 + wQdot * 0.12);
          ctx.fill();
        }
      }

      // Highlight Quantum Dot cores in Stage 3
      if (wQdot > 0.05) {
        for (let q = 0; q < qdCenters.length; q++) {
          const c = qdCenters[q];
          const qc = proj(c.x, c.y, c.z);
          const coreR = 9.5 * qc.scale;
          ctx.beginPath();
          ctx.arc(qc.sx, qc.sy, coreR * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = c.color;
          ctx.globalAlpha = 0.24 * wQdot;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(qc.sx, qc.sy, coreR, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFFFF";
          ctx.globalAlpha = 0.94 * wQdot;
          ctx.fill();
          ctx.strokeStyle = c.color;
          ctx.lineWidth = 2.6;
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full pointer-events-none block"
      style={{ willChange: "transform" }}
    />
  );
}
