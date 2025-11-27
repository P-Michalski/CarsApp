import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { useIsMobile } from "@/hooks/use-mobile";
import { ModeToggle } from "../mode-toggle";
import { NavItem } from "./NavigationItem";

export const NavigationBar = () => {
  const isMobile = useIsMobile();

  return (
    <div className="flex items-center justify-between w-full p-4 pb-0">
      <div className="w-10" />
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
      <ModeToggle />
    </div>
  );
};
