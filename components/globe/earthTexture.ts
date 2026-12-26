import { geoEquirectangular, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import land from "world-atlas/land-110m.json";

/**
 * Draws a stylised "dotted" Earth onto a canvas (no image download needed).
 * Real country outlines come from the world-atlas package.
 */
export function createDottedEarthCanvas(width: number, dotColor = "#38d9f5"): HTMLCanvasElement {
  const W = width;
  const H = width / 2;

  // 1) Paint the land in white on a hidden "mask" canvas
  const mask = document.createElement("canvas");
  mask.width = W;
  mask.height = H;
  const m = mask.getContext("2d", { willReadFrequently: true })!;
  const projection = geoEquirectangular().scale(W / (2 * Math.PI)).translate([W / 2, H / 2]);
  const path = geoPath(projection, m);
  const topo = land as unknown as Topology<{ land: GeometryCollection }>;
  const landGeo = feature(topo, topo.objects.land);
  m.fillStyle = "#fff";
  m.beginPath();
  path(landGeo);
  m.fill();
  const maskData = m.getImageData(0, 0, W, H).data;
  const isLand = (x: number, y: number) => {
    const xi = Math.min(W - 1, Math.max(0, Math.round(x)));
    const yi = Math.min(H - 1, Math.max(0, Math.round(y)));
    return maskData[(yi * W + xi) * 4] > 128;
  };

  // 2) Final texture: deep-blue ocean + soft land glow + evenly spaced dots
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  const ocean = ctx.createLinearGradient(0, 0, 0, H);
  ocean.addColorStop(0, "#0a1a3a");
  ocean.addColorStop(0.5, "#0b2148");
  ocean.addColorStop(1, "#0a1a3a");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, W, H);

  ctx.globalAlpha = 0.16;
  ctx.drawImage(mask, 0, 0);
  ctx.globalAlpha = 1;

  const stepDeg = 1.15; // smaller = more dots
  const r = (W / 2048) * 2.1;
  ctx.fillStyle = dotColor;
  for (let lat = -84; lat <= 84; lat += stepDeg) {
    const cosLat = Math.max(Math.cos((lat * Math.PI) / 180), 0.12);
    const lonStep = stepDeg / cosLat;
    const y = ((90 - lat) / 180) * H;
    for (let lon = -180; lon < 180; lon += lonStep) {
      const x = ((lon + 180) / 360) * W;
      if (!isLand(x, y)) continue;
      ctx.beginPath();
      ctx.ellipse(x, y, r / cosLat, r, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return c;
}

/** Converts latitude/longitude into a 3D point on a sphere (matches three.js sphere UVs). */
export function latLonToXYZ(lat: number, lon: number, radius = 1): [number, number, number] {
  const phi = ((lon + 180) / 360) * Math.PI * 2;
  const theta = ((90 - lat) * Math.PI) / 180;
  return [
    -radius * Math.cos(phi) * Math.sin(theta),
    radius * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}
