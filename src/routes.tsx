import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppFrame } from '@/components/app/AppFrame';
import { FlowLayout } from '@/components/app/FlowLayout';
import type { Navigation } from '@/components/app/Layer';
import { PlainLayout } from '@/components/app/PlainLayout';
import { PushLayout } from '@/components/app/PushLayout';
import { TabLayout } from '@/components/app/TabLayout';
import { forceDesktop, useIsPhone } from '@/lib/device';
import { screenFor } from '@/lib/screens';
import CheckIn from '@/pages/CheckIn';
import Dev from '@/pages/Dev';
import HabitDetail from '@/pages/HabitDetail';
import Habits from '@/pages/Habits';
import Insights from '@/pages/Insights';
import Journal from '@/pages/Journal';
import NewHabit from '@/pages/NewHabit';
import NotFound from '@/pages/NotFound';
import Showcase from '@/pages/Showcase';
import Today from '@/pages/Today';
import Welcome from '@/pages/Welcome';

const LAYOUTS = { plain: PlainLayout, tab: TabLayout, push: PushLayout, flow: FlowLayout };

/** "/" is the Showcase on desktop; phones go straight to the app */
function Home() {
  const phone = useIsPhone();
  return phone && !forceDesktop() ? <Navigate to="/app" replace /> : <Showcase />;
}

/** Everything under /app: a stack of screens that animate over each other */
function AppScreens() {
  const location = useLocation();
  const { kind, key } = screenFor(location.pathname);
  const Layout = LAYOUTS[kind];

  // Remember the move that led here, so both screens know which way to animate
  const [nav, setNav] = useState<Navigation & { key: string }>({ key, from: null, to: kind });
  if (nav.key !== key) setNav({ key, from: nav.to, to: kind });

  return (
    <AppFrame>
      <AnimatePresence custom={nav}>
        <Layout key={key} nav={nav} pathname={location.pathname}>
          {/* An explicit location keeps a screen on its own route while it animates out */}
          <Routes location={location}>
            <Route index element={<Welcome />} />
            <Route path="today" element={<Today />} />
            <Route path="check-in" element={<CheckIn />} />
            <Route path="journal" element={<Journal />} />
            <Route path="insights" element={<Insights />} />
            <Route path="habits" element={<Habits />} />
            <Route path="habits/new" element={<NewHabit />} />
            <Route path="habits/:id" element={<HabitDetail />} />
            {/* Temporary */}
            <Route path="dev" element={<Dev />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </AnimatePresence>
    </AppFrame>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/app/*" element={<AppScreens />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
