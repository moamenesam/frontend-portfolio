import { Suspense, lazy } from 'react'

const Spline = lazy(() => import('@splinetool/react-spline'))

/** The 3D scene from his existing 3D portfolio, loaded on demand. */
export default function SplineStage({ className }: { className?: string }) {
  return (
    <Suspense fallback={null}>
      <Spline
        scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
        className={className}
      />
    </Suspense>
  )
}
