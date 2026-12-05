import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface GltfErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface GltfErrorBoundaryState {
  hasError: boolean;
}

class GltfErrorBoundary extends React.Component<GltfErrorBoundaryProps, GltfErrorBoundaryState> {
  constructor(props: GltfErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): GltfErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface NormalizedGltfProps {
  url: string;
  targetSize?: number;
  maxRoughness?: number;
  minRoughness?: number;
}

const NormalizedGltfAsset: React.FC<NormalizedGltfProps> = ({
  url,
  targetSize = 0.28,
  minRoughness = 0.25,
  maxRoughness = 0.78,
}) => {
  const { scene } = useGLTF(url);

  const normalizedScene = useMemo(() => {
    const cloned = scene.clone(true);

    // Compute bounding box to normalize scale and sit flush on y = 0
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const scaleFactor = targetSize / maxDim;

    cloned.scale.setScalar(scaleFactor);
    cloned.position.set(
      -center.x * scaleFactor,
      -box.min.y * scaleFactor,
      -center.z * scaleFactor
    );

    // Normalize shadows and material roughness to match dark slate & emerald lighting
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (mesh.material) {
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          materials.forEach((mat) => {
            if (mat instanceof THREE.MeshStandardMaterial) {
              mat.roughness = THREE.MathUtils.clamp(mat.roughness, minRoughness, maxRoughness);
              mat.envMapIntensity = 0.6;
            }
          });
        }
      }
    });

    return cloned;
  }, [scene, targetSize, minRoughness, maxRoughness]);

  return <primitive object={normalizedScene} />;
};

export interface GltfModelProps {
  url: string;
  fallback: React.ReactNode;
  targetSize?: number;
  minRoughness?: number;
  maxRoughness?: number;
}

/**
 * Safely loads an optional .glb model from /models/.
 * Probes availability first to prevent SPA fallback HTML parse errors,
 * and falls back cleanly to the provided procedural 3D mesh on missing/invalid files.
 */
export const GltfModel: React.FC<GltfModelProps> = ({
  url,
  fallback,
  targetSize,
  minRoughness,
  maxRoughness,
}) => {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        const isBinaryGltf =
          res.ok &&
          !contentType.includes('text/html');
        setAvailable(isBinaryGltf);
      })
      .catch(() => {
        if (active) setAvailable(false);
      });

    return () => {
      active = false;
    };
  }, [url]);

  if (!available) {
    return <>{fallback}</>;
  }

  return (
    <GltfErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <NormalizedGltfAsset
          url={url}
          targetSize={targetSize}
          minRoughness={minRoughness}
          maxRoughness={maxRoughness}
        />
      </Suspense>
    </GltfErrorBoundary>
  );
};
