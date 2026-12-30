import { Component, Suspense, lazy, type ReactNode } from 'react'

const Spline = lazy(() => import('@splinetool/react-spline'))

/** If the browser cannot start WebGL, drop the scene instead of taking the page down with it. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

/** The 3D scene from his existing 3D portfolio, loaded on demand. */
export default function SplineStage({ className }: { className?: string }) {
  return (
    <SceneBoundary>
      <Suspense fallback={null}>
        <Spline
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className={className}
        />
      </Suspense>
    </SceneBoundary>
  )
}
