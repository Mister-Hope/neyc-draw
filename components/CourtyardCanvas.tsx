import React, { useEffect, useRef, useState } from "react";
import {
  CourtyardSceneController,
  SceneCallbacks,
  SceneStateInput,
} from "../scene/courtyardScene";

interface CourtyardCanvasProps {
  sceneState: SceneStateInput;
  callbacks: SceneCallbacks;
}

export const CourtyardCanvas: React.FC<CourtyardCanvasProps> = ({
  sceneState,
  callbacks,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<CourtyardSceneController | null>(null);
  const callbacksRef = useRef<SceneCallbacks>(callbacks);
  const [webglFallback, setWebglFallback] = useState(false);

  callbacksRef.current = callbacks;

  // Mount WebGL canvas once in an isolated ref container
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    try {
      const controller = new CourtyardSceneController(el, {
        onGateOpened: () => callbacksRef.current.onGateOpened?.(),
        onCardLock: (idx) => callbacksRef.current.onCardLock?.(idx),
        onDrawAnimationComplete: () =>
          callbacksRef.current.onDrawAnimationComplete?.(),
        onContextLost: () => {
          setWebglFallback(true);
          callbacksRef.current.onContextLost?.();
        },
      });
      controllerRef.current = controller;
      controller.updateState(sceneState);

      return () => {
        controller.dispose();
        controllerRef.current = null;
      };
    } catch {
      setWebglFallback(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Push reactive scene phase changes without recreating the WebGL context
  useEffect(() => {
    controllerRef.current?.updateState(sceneState);
  }, [sceneState]);

  if (webglFallback) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, #682124 0%, #311521 56%, #180c17 100%)",
        }}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 w-full h-full overflow-hidden"
    />
  );
};
