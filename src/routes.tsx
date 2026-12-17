import { Navigate, Route, Routes } from 'react-router-dom';
import { forceDesktop, useIsPhone } from '@/lib/device';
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

/** "/" is the Showcase on desktop; phones go straight to the app */
function Home() {
  const phone = useIsPhone();
  return phone && !forceDesktop() ? <Navigate to="/app" replace /> : <Showcase />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/app">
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
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
