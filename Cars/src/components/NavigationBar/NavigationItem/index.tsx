import {
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export const NavItem = ({
  to,
  children,
  end = false,
}: {
  to: string;
  children: React.ReactNode;
  end?: boolean;
}) => {
  const location = useLocation();
  const isActive = end
    ? location.pathname === to
    : location.pathname.startsWith(to + "/") || location.pathname === to;

  return (
    <NavigationMenuItem>
      <NavigationMenuLink
        asChild
        className={cn(
          navigationMenuTriggerStyle(),
          isActive && "border-b-2 border-primary"
        )}
      >
        <NavLink to={to}>{children}</NavLink>
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};
