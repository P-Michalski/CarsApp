import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { useIsMobile } from "@/hooks/use-mobile";
import { ModeToggle } from "../mode-toggle";
import { NavItem } from "./NavigationItem";
import { useAuth } from "@/contexts/AuthContext";
import { UserAvatar } from "@/components/UserCard";

export const NavigationBar = () => {
  const isMobile = useIsMobile();
  const { user } = useAuth();

  return (
    <div className="container mx-auto p-4 pb-0">
      <div className="flex items-center justify-between w-full">
        <div className="w-10">
          <UserAvatar />
        </div>

        {user && (
          <NavigationMenu
            viewport={isMobile}
            className="flex flex-1 justify-center"
          >
            <NavigationMenuList>
              <NavItem to="/" end>
                Home
              </NavItem>
              <NavItem to="/cars">Cars</NavItem>
              <NavItem to="/add">Add Car</NavItem>
            </NavigationMenuList>
          </NavigationMenu>
        )}

        <div className="flex items-center gap-2">
          <ModeToggle />
        </div>
      </div>
    </div>
  );
};
