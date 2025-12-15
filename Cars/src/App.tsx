import { Outlet } from "react-router-dom";
import { NavigationBar } from "./components/NavigationBar/NavigationBar";
import { Toaster } from "@/components/ui/sonner";
import ClickSpark from "@/components/ClickSpark";
import { ThemeProvider } from "./components/theme-provider";
import { AuthProvider } from "./contexts/AuthContext";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <AuthProvider>
        <ClickSpark sparkColor="orange">
          <NavigationBar />
          <Outlet />
          <Toaster />
        </ClickSpark>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
