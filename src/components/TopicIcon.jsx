import React from "react";
import {
  Cpu,
  Terminal,
  Boxes,
  Binary,
  Database,
  Table,
  HardDrive,
  Globe,
  Layout,
  Atom,
  Server,
  Layers,
  Leaf,
  FileCode2,
  Building2,
  Wrench,
  Clock,
  ShieldCheck,
  Rocket,
  Zap,
  Users,
  Code2,
} from "lucide-react";

const ICON_MAP = {
  cpp: Cpu,
  c: Terminal,
  oops: Boxes,
  dsa: Binary,
  dbms: Database,
  sql: Table,
  os: HardDrive,
  networks: Globe,
  webdev: Layout,
  react: Atom,
  backend: Server,
  backenddata: Layers,
  mongodb: Leaf,
  python: FileCode2,
  systemDesign: Building2,
  devopsTools: Wrench,
  distributedTaskScheduler: Clock,
  securevault: ShieldCheck,
  innerlift: Rocket,
  mixedTech: Zap,
  hr: Users,

  // Also support name identifiers
  cpu: Cpu,
  terminal: Terminal,
  boxes: Boxes,
  binary: Binary,
  database: Database,
  table: Table,
  harddrive: HardDrive,
  globe: Globe,
  layout: Layout,
  atom: Atom,
  server: Server,
  layers: Layers,
  leaf: Leaf,
  filecode: FileCode2,
  building: Building2,
  wrench: Wrench,
  clock: Clock,
  shield: ShieldCheck,
  rocket: Rocket,
  zap: Zap,
  users: Users,
};

export default function TopicIcon({ topicKey, name, className = "w-6 h-6" }) {
  const IconComponent =
    (topicKey && ICON_MAP[topicKey]) ||
    (name && ICON_MAP[name.toLowerCase()]) ||
    Code2;

  return <IconComponent className={className} aria-hidden="true" />;
}
