import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

/* Paper shaders need WebGL; jsdom has none. Stub for unit/gallery tests. */
vi.mock("@paper-design/shaders-react", () => ({
  GrainGradient: () => null,
  grainGradientPresets: [],
}));

// jsdom gaps that Radix and our components touch.
class RO { observe() {} unobserve() {} disconnect() {} }
(globalThis as any).ResizeObserver ??= RO;
(globalThis as any).IntersectionObserver ??= class { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } };
window.matchMedia ??= ((q: string) => ({ matches: false, media: q, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false })) as any;
Element.prototype.scrollIntoView ??= function () {};
Element.prototype.hasPointerCapture ??= () => false;
Element.prototype.releasePointerCapture ??= () => {};
