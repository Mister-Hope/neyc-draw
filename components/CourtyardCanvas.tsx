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
  const [fontsReady, setFontsReady] = useState(false);

  callbacksRef.current = callbacks;

  // Canvas 贴图在创建时会直接按字体名绘制文字；先等本地字体就绪，避免首屏贴图回退到系统字体
  useEffect(() => {
    let cancelled = false;
    const sample = "东北育才新年联欢";

    const waitForFonts = async () => {
      try {
        await Promise.all([
          document.fonts.load('400 16px "Noto Sans SC"', sample),
          document.fonts.load('700 16px "Noto Sans SC"', sample),
          document.fonts.load('400 16px "Noto Serif SC"', sample),
          document.fonts.load('700 66px "Noto Serif SC"', sample),
        ]);
      } catch {
        // 字体加载失败时保留系统回退字体，不阻塞场景初始化
      }
      if (!cancelled) setFontsReady(true);
    };

    void waitForFonts();
    return () => {
      cancelled = true;
    };
  }, []);

  // Mount WebGL canvas once in an isolated ref container
  useEffect(() => {
    const el = mountRef.current;
    if (!el || !fontsReady) return;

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
  }, [fontsReady]);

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
