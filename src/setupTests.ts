import "@testing-library/jest-dom/vitest";

// Setup window
const getComputedStyle = window.getComputedStyle;
window.getComputedStyle = (elt) => getComputedStyle(elt);

// Mock console error
vi.spyOn(console, "error").mockImplementation(() => vi.fn());
