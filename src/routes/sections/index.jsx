import { Outlet } from 'react-router';
import { lazy, Suspense } from 'react';

import { MainLayout } from 'src/layouts/main';

import { SplashScreen } from 'src/components/loading-screen';

import { authRoutes } from './auth';
import { eLearningRoutes } from './elearning';
import { componentsRoutes } from './components';

// ----------------------------------------------------------------------

const Page404 = lazy(() => import('src/pages/error/404'));

export const routesSection = [
  {
    element: (
      <Suspense fallback={<SplashScreen />}>
        <Outlet />
      </Suspense>
    ),
    children: [
      // E-learning (now serves as home page)
      ...eLearningRoutes,

      // Auth
      ...authRoutes,

      // Demo components
      ...componentsRoutes,

      // No match
      { path: '*', element: <Page404 /> },
    ],
  },
];
