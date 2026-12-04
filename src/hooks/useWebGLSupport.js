import { useMemo } from "react";

// Three.js r163+ requires WebGL2, so that is what we test for.
export function useWebGLSupport() {
  return useMemo(() => {
    try {
      const canvas = document.createElement("canvas");
      return Boolean(window.WebGL2RenderingContext && canvas.getContext("webgl2"));
    } catch {
      return false;
    }
  }, []);
}
