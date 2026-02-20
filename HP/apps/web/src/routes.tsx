import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router';
import { RootLayout } from './components/layouts/root-layout';

const HomePage = lazy(() => import('./features/home/home-page'));
const VisualizerPage = lazy(() => import('./features/visualizer/visualizer-page'));
const NotFoundPage = lazy(() => import('./features/errors/not-found-page'));

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route
          index
          element={
            <Suspense fallback={null}>
              <HomePage />
            </Suspense>
          }
        />
        <Route
          path="visualizer"
          element={
            <Suspense fallback={null}>
              <VisualizerPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={null}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}
