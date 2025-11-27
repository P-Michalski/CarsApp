import { Outlet } from "react-router-dom";
import { NavigationBar } from "./components/NavigationBar/NavigationBar";
import { Toaster } from "@/components/ui/sonner";
import ClickSpark from "@/components/ClickSpark";
import { ThemeProvider } from "./components/theme-provider";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <ClickSpark sparkColor="orange">
        <NavigationBar />
        <Outlet />
        <Toaster />
      </ClickSpark>
    </ThemeProvider>
  );
}

export default App;
