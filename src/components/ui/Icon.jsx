import {
  Brain, Cloud, TrendingUp, Network, Cpu, Lightbulb, Mic, Users, GraduationCap,
  MapPin, Mail, Phone, GitBranch, Briefcase, Download, ArrowUpRight, ArrowUp, Sun, Moon,
} from 'lucide-react'

// One icon set (Lucide) for the whole site. Data files refer to icons by name.
const icons = {
  brain: Brain, cloud: Cloud, chart: TrendingUp, network: Network, cpu: Cpu, idea: Lightbulb,
  mic: Mic, users: Users, graduation: GraduationCap,
  pin: MapPin, mail: Mail, phone: Phone, github: GitBranch, linkedin: Briefcase,
  download: Download, external: ArrowUpRight, up: ArrowUp, sun: Sun, moon: Moon,
}

export default function Icon({ name, size = 18, className = '' }) {
  const Cmp = icons[name]
  return Cmp ? <Cmp size={size} strokeWidth={1.75} className={className} aria-hidden="true" /> : null
}
