import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import axios from "axios";

interface User {
  displayName: string;
  userName: string;
}

interface UserDto {
  displayName: string;
  userName: string;
  token: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    displayName: string,
    userName: string
  ) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser && storedUser !== "undefined") {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        axios.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${storedToken}`;
      } catch (error) {
        console.error("Error parsing stored user data:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
    setIsLoading(false);
  }, []);

  const register = async (
    email: string,
    password: string,
    displayName: string,
    userName: string
  ) => {
    try {
      const response = await axios.post<UserDto>(
        "https://localhost:7115/api/account/register",
        {
          email,
          password,
          displayName,
          userName,
        }
      );

      const {
        token,
        displayName: returnedDisplayName,
        userName: returnedUserName,
      } = response.data;

      const userData: User = {
        displayName: returnedDisplayName,
        userName: returnedUserName,
      };

      setToken(token);
      setUser(userData);

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } catch (error) {
      console.error("Register error:", error);

      if (axios.isAxiosError(error) && error.response) {
        throw error;
      }

      throw new Error("Problem registering user");
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post<UserDto>(
        "https://localhost:7115/api/account/login",
        {
          email,
          password,
        }
      );

      const { token, displayName, userName } = response.data;

      const userData: User = {
        displayName,
        userName,
      };

      setToken(token);
      setUser(userData);

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } catch (error) {
      console.error("Login error:", error);

      if (axios.isAxiosError(error) && error.response) {
        throw error;
      }

      throw new Error("Invalid email or password");
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete axios.defaults.headers.common["Authorization"];
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, register, logout, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
