import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getImageAsset } from '../data/imageRegistry';

interface MirrorRevealHeroProps {
  showOverlay?: boolean;
  heroActionRef?: React.RefObject<HTMLDivElement | null>;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uProgress;
  uniform vec2 uCenter;
  uniform vec2 uRadius;
  uniform float uAngle;

  void main() {
    vec2 delta = vUv - uCenter;
    float c = cos(uAngle);
    float s = sin(uAngle);
    vec2 rotated = vec2(delta.x * c - delta.y * s, delta.x * s + delta.y * c);
    vec2 norm = rotated / uRadius;
    float dist = dot(norm, norm);

    // Soft elliptical mask matching the hand mirror glass
    float mirrorMask = 1.0 - smoothstep(0.76, 1.0, dist);

    // Narrow diagonal light sweep across the mirror glass
    float diag = (norm.x * 0.78 + norm.y * 0.62);
    float sweepPos = mix(-1.45, 1.45, uProgress);
    float band = exp(-pow((diag - sweepPos) * 5.2, 2.0));

    // Gentle fade in/out over the 700ms sweep
    float envelope = sin(clamp(uProgress, 0.0, 1.0) * 3.14159265);
    float alpha = mirrorMask * band * envelope * 0.42;

    // Warm ivory-steel reflected highlight
    vec3 highlight = vec3(1.0, 0.985, 0.955);
    gl_FragColor = vec4(highlight * alpha, alpha);
  }
`;

export const MirrorRevealHero: React.FC<MirrorRevealHeroProps> = ({
  showOverlay = false,
  heroActionRef,
}) => {
  const desktopAsset = getImageAsset('IMG-H001');
  const mobileAsset = getImageAsset('IMG-V001');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    if (!imageLoaded || hasPlayed) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHasPlayed(true);
      return;
    }

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const activeAsset = isMobile ? mobileAsset : desktopAsset;
    if (!activeAsset?.hasMirrorMask || !activeAsset.mirrorMask) {
      setHasPlayed(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let rafId = 0;

    // Dynamically import Three.js only after the hero image has loaded
    import('three')
      .then((THREE) => {
        if (cancelled || !canvas) return;

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: 'low-power',
          });
        } catch {
          // Graceful static fallback if WebGL 2/1 is unavailable
          setHasPlayed(true);
          return;
        }

        const handleContextLost = (e: Event) => {
          e.preventDefault();
          cancelAnimationFrame(rafId);
        };
        canvas.addEventListener('webglcontextlost', handleContextLost, false);

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || 600, false);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        const mask = activeAsset.mirrorMask!;
        const uniforms = {
          uProgress: { value: 0 },
          uCenter: { value: new THREE.Vector2(mask.cx, mask.cy) },
          uRadius: { value: new THREE.Vector2(mask.rx, mask.ry) },
          uAngle: { value: mask.angleRad },
        };

        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms,
          transparent: true,
          depthWrite: false,
        });

        const quad = new THREE.Mesh(geometry, material);
        scene.add(quad);

        const durationMs = 700;
        const startTime = performance.now();

        const tick = (now: number) => {
          if (cancelled) return;
          const elapsed = now - startTime;
          const t = Math.min(elapsed / durationMs, 1);
          // Ease out cubic
          uniforms.uProgress.value = 1 - Math.pow(1 - t, 3);
          renderer.render(scene, camera);

          if (t < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            // Clear and dispose GPU resources once the single reveal finishes
            renderer.clear();
            geometry.dispose();
            material.dispose();
            renderer.dispose();
            canvas.removeEventListener('webglcontextlost', handleContextLost);
            setHasPlayed(true);
          }
        };

        rafId = requestAnimationFrame(tick);
      })
      .catch(() => {
        setHasPlayed(true);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [imageLoaded, hasPlayed, desktopAsset, mobileAsset]);

  return (
    <section className="hero-mirror on-dark" aria-labelledby="hero-headline">
      <div className="hero-stage">
        <div className="hero-media-layer">
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={mobileAsset?.src || '/images/slots/IMG-V001.webp'}
              type="image/webp"
            />
            <img
              src={desktopAsset?.src || '/images/slots/IMG-H001.webp'}
              alt={
                desktopAsset?.alt ||
                'Client in three-quarter profile with barber holding a hand mirror showing a fresh low taper'
              }
              width={desktopAsset?.actualDimensions?.width || 1920}
              height={desktopAsset?.actualDimensions?.height || 1080}
              fetchPriority="high"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
            />
          </picture>
          {!hasPlayed && (
            <canvas
              ref={canvasRef}
              className="hero-webgl-canvas"
              aria-hidden="true"
            />
          )}
          <div className="hero-scrim" aria-hidden="true" />
          {showOverlay && (
            <span className="asset-dev-badge">
              Desktop: IMG-H001 · Mobile: IMG-V001
            </span>
          )}
        </div>

        <div className="container hero-content">
          <div className="hero-copy">
            <img
              src="/images/brand/LogoReStyle.png"
              alt="Re-Style Barbers Exeter"
              className="hero-brand-logo"
              fetchPriority="high"
              decoding="async"
            />
            <p className="eyebrow" style={{ marginBottom: '0.45rem' }}>
              Re-Style Barbers — Men’s Barber in Exeter
            </p>
            <h1 id="hero-headline" className="display-xl hero-headline">
              LOOKING SHARP,
              <br />
              EXETER.
            </h1>
            <p className="hero-support">
              Independent men’s barbershop on Iron Bridge in Exeter, Devon.
            </p>
            <div className="hero-actions" ref={heroActionRef}>
              <Link className="btn btn-light" to="/cuts">
                Explore the cuts
              </Link>
              <Link className="btn btn-outline-light" to="/lookbook">
                Explore the lookbook
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
