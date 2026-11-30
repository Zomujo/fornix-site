import {
  Activity,
  Building2,
  Cpu,
  Factory,
  FlaskConical,
  GraduationCap,
  Landmark,
  MonitorDot,
  Pill,
  Truck,
  Wrench,
  type LucideProps,
} from "lucide-react";

const map = { Activity, Building2, Cpu, Factory, FlaskConical, GraduationCap, Landmark, MonitorDot, Pill, Truck, Wrench };

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name as keyof typeof map] ?? Activity;
  return <C strokeWidth={1.8} aria-hidden {...props} />;
}
