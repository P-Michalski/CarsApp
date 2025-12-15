import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, TriangleAlert, User } from "lucide-react";
import axios from "axios";

interface FieldErrors {
  email?: string;
  password?: string;
}

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFieldErrors({});

    const errors: FieldErrors = {};

    if (!email) errors.email = "Email is required";
    if (!password) errors.password = "Password is required";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setIsLoading(false);
      return;
    }

    try {
      await login(email, password);
      toast.success("Login successful!");
      navigate("/cars");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const errorMessage = error.response.data;

        setFieldErrors({
          email:
            typeof errorMessage === "string"
              ? errorMessage
              : "Invalid credentials",
          password: " ", // Pusty string aby pokazać border
        });

        toast.error("Login failed", {
          description:
            typeof errorMessage === "string"
              ? errorMessage
              : "Invalid email or password",
        });
      } else {
        toast.error("Login failed", {
          description: "An unexpected error occurred",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <User className="mx-auto mb-2 h-8 w-8 text-primary" />
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setFieldErrors((prev) => {
                    const newErrors = { ...prev };
                    delete newErrors.email;
                    delete newErrors.password;
                    return newErrors;
                  });
                }}
                className={fieldErrors.email ? "border-red-500" : ""}
                disabled={isLoading}
              />
              {fieldErrors.email && fieldErrors.email !== " " && (
                <div className="flex items-center gap-2">
                  <TriangleAlert className="h-4 w-4 text-red-500" />
                  <p className="text-sm text-red-500">{fieldErrors.email}</p>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setFieldErrors((prev) => {
                    const newErrors = { ...prev };
                    delete newErrors.email;
                    delete newErrors.password;
                    return newErrors;
                  });
                }}
                className={fieldErrors.password ? "border-red-500" : ""}
                disabled={isLoading}
              />
              {fieldErrors.password && fieldErrors.password !== " " && (
                <div className="flex items-center gap-2">
                  <TriangleAlert className="h-4 w-4 text-red-500" />
                  <p className="text-sm text-red-500">{fieldErrors.password}</p>
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 mt-8">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/register" className="text-primary hover:underline">
                Register
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};
