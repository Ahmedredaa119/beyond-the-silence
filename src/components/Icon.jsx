import {
  SatelliteDish, Zap, Microscope, Magnet, Disc3, Telescope, DoorOpen, Sun, Cpu, Package, Flame, Shield,
  Footprints, Rocket, Camera, ScanEye, Hand, Cog, Eye, House, Compass, Clock, Lightbulb, Info, Menu, X,
  Search, ChevronLeft, ChevronRight, ArrowRight, RotateCcw, ZoomIn, ZoomOut, Play, Pause, Sparkles, Trophy,
  Star, Target, BookOpen, Orbit, Mail, MousePointerClick, Shuffle, CircleCheck, CircleX, Award, Globe, Atom,
  Brain, Heart, GraduationCap, ArrowUp, Rotate3d, CircleHelp, ExternalLink, Satellite, Box, Wind, Plane,
  Users, Map, Move,
} from 'lucide-react';

// Brand icons (lucide no longer ships them).
const Github = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);
const Linkedin = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);
const Youtube = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
  </svg>
);

const Whatsapp = ({ size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 1 1 7.99 4.42Zm8.02-17.45A11.33 11.33 0 0 0 1.73 17.7L.1 23.65l6.08-1.6a11.3 11.3 0 0 0 5.86 1.6h.01A11.34 11.34 0 0 0 20.07 4.05Z" />
  </svg>
);

const ICONS = {
  SatelliteDish, Zap, Microscope, Magnet, Disc3, Telescope, DoorOpen, Sun, Cpu, Package, Flame, Shield,
  Footprints, Rocket, Camera, ScanEye, Hand, Cog, Eye, House, Compass, Clock, Lightbulb, Info, Menu, X,
  Search, ChevronLeft, ChevronRight, ArrowRight, RotateCcw, ZoomIn, ZoomOut, Play, Pause, Sparkles, Trophy,
  Star, Target, BookOpen, Orbit, Mail, MousePointerClick, Shuffle, CircleCheck, CircleX, Award, Globe, Atom,
  Brain, Heart, GraduationCap, ArrowUp, Rotate3d, CircleHelp, ExternalLink, Satellite, Box, Wind, Plane,
  Users, Map, Move, Github, Linkedin, Youtube, Whatsapp,
};

export default function Icon({ name, size = 20, ...rest }) {
  const C = ICONS[name] || Sparkles;
  return <C size={size} strokeWidth={1.8} aria-hidden="true" {...rest} />;
}
