import {
  Boxes, Building2, ChartColumn, Clock, FileCheck2, Landmark, LayoutDashboard, Plug, ShieldCheck, Users, Wallet, Workflow,
  type LucideProps,
} from 'lucide-react';
import type { IconName } from '@/react-app/data/site';

const map = {
  landmark: Landmark,
  building: Building2,
  workflow: Workflow,
  layout: LayoutDashboard,
  chart: ChartColumn,
  plug: Plug,
  file: FileCheck2,
  shield: ShieldCheck,
  boxes: Boxes,
  wallet: Wallet,
  users: Users,
  clock: Clock,
} satisfies Record<IconName, unknown>;

export default function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C aria-hidden="true" strokeWidth={1.75} {...props} />;
}
