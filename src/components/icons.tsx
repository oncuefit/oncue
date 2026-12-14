// The app's icon set (lucide-react, the same icons oncue-web uses), so the
// landing page and the app look like one product.
import { Building2, Sprout, UserRound } from "lucide-react";

export {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Check,
  CircleAlert,
  Download,
  Hourglass,
  Link2,
  MapPin,
  MessageCircle,
  Search,
  Share2,
  Sprout,
} from "lucide-react";

// Same icons as the app's role picker (src/app/(app)/role-selection).
export const roleIcons = {
  future_instructor: Sprout,
  instructor: UserRound,
  studio: Building2,
} as const;
