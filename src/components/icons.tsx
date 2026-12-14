// The app's icon set (lucide-react, the same icons oncue-web uses), so the
// landing page and the app look like one product.
import { Building2, Sprout, UserRound } from "lucide-react";

export {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  CircleAlert,
  Download,
  Hourglass,
  Link2,
  MapPin,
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
