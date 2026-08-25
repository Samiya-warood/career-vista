import {
  Briefcase,
  BookOpen,
  CalendarClock,
  ClipboardCheck,
  Compass,
  Cog,
  Cpu,
  FileText,
  FlaskConical,
  FolderGit2,
  Globe2,
  GraduationCap,
  LayoutList,
  MessagesSquare,
  Palette,
  Plane,
  Scale,
  Sparkles,
  Sprout,
  Stethoscope,
  TrendingUp,
  Users,
} from 'lucide-react'

const ICONS = {
  Briefcase,
  BookOpen,
  CalendarClock,
  ClipboardCheck,
  Compass,
  Cog,
  Cpu,
  FileText,
  FlaskConical,
  FolderGit2,
  Globe2,
  GraduationCap,
  LayoutList,
  MessagesSquare,
  Palette,
  Plane,
  Scale,
  Sparkles,
  Sprout,
  Stethoscope,
  TrendingUp,
  Users,
}

export function getIcon(name, fallback = Compass) {
  return ICONS[name] || fallback
}

export default getIcon
