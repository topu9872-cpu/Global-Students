import { LazyLoader } from '@/COMPONENTS/Shere/LazyLoder';

const TodaySchedulePage = LazyLoader(
  () => import('@/DASHBOARDCOMPONENTS/Learning-Plan.TodaySchedule'),
  { label: "Loading today's schedule" },
);

const Page = () => <TodaySchedulePage />;

export default Page;
