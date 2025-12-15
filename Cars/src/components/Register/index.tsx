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
import { Loader2, TriangleAlert, Check, X, UserPen } from "lucide-react";
import axios from "axios";
import { cn } from "@/lib/utils";

interface FieldErrors {
  email?: string;
  userName?: string;
  displayName?: string;
  password?: string;
}

interface PasswordRequirement {
  label: string;
  regex: RegExp;
  met: boolean;
}

interface UsernameRequirement {
  label: string;
  met: boolean;
}

export const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [userName, setUserName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [usernameFocused, setUsernameFocused] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const passwordRequirements: PasswordRequirement[] = [
    {
      label: "At least 8 characters",
      regex: /.{8,}/,
      met: password.length >= 8,
    },
    {
      label: "Contains uppercase letter",
      regex: /[A-Z]/,
      met: /[A-Z]/.test(password),
    },
    {
      label: "Contains lowercase letter",
      regex: /[a-z]/,
      met: /[a-z]/.test(password),
    },
    {
      label: "Contains number",
      regex: /\d/,
      met: /\d/.test(password),
    },
  ];

  const usernameRequirements: UsernameRequirement[] = [
    {
      label: "At least 3 characters",
      met: userName.length >= 3,
    },
    {
      label: "Less than 16 characters",
      met: userName.length > 0 && userName.length <= 16,
    },
    {
      label: "Only letters, numbers, dots (.) and underscores (_)",
      met: userName.length > 0 && /^[a-zA-Z0-9._]+$/.test(userName),
    },
  ];

  const allPasswordRequirementsMet = passwordRequirements.every(
    (req) => req.met
  );

  const validateUsername = (value: string): string | null => {
    if (!value) return "Username is required";
    if (value.length < 3) return "Username must be at least 3 characters";
    if (value.length > 16) return "Username must be less than 16 characters";

    const usernameRegex = /^[a-zA-Z0-9._]+$/;
    if (!usernameRegex.test(value)) {
      return "Username can only contain letters, numbers, dots (.) and underscores (_)";
    }

    return null;
  };

  const parseBackendError = (errorMessage: string): FieldErrors => {
    const errors: FieldErrors = {};

    if (errorMessage.toLowerCase().includes("email")) {
      errors.email = errorMessage;
    } else if (errorMessage.toLowerCase().includes("username")) {
      errors.userName = errorMessage;
    } else if (errorMessage.toLowerCase().includes("password")) {
      errors.password = errorMessage;
    } else {
      errors.email = errorMessage;
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFieldErrors({});

    const errors: FieldErrors = {};

    if (!email) errors.email = "Email is required";

    const usernameError = validateUsername(userName);
    if (usernameError) errors.userName = usernameError;

    if (!displayName) errors.displayName = "Display name is required";
    if (!password) errors.password = "Password is required";
    else if (!allPasswordRequirementsMet) {
      errors.password = "Password does not meet all requirements";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setIsLoading(false);
      return;
    }

    try {
      await register(email, password, displayName, userName);
      toast.success("Registration successful!");
      navigate("/cars");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const errorMessage = error.response.data;

        if (typeof errorMessage === "string") {
          const parsedErrors = parseBackendError(errorMessage);
          setFieldErrors(parsedErrors);

          toast.error("Registration failed", {
            description: errorMessage,
          });
        }
      } else {
        toast.error("Registration failed", {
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
          <UserPen className="mx-auto mb-2 h-8 w-8 text-primary" />
          <CardTitle className="text-2xl">Create Account</CardTitle>
          <CardDescription>
            Fill in the form to create your account
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {/* Email Field */}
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
                    return newErrors;
                  });
                }}
                className={fieldErrors.email ? "border-red-500" : ""}
                disabled={isLoading}
              />
              {fieldErrors.email && (
                <div className="flex items-center gap-2">
                  <TriangleAlert className="h-4 w-4 text-red-500" />
                  <p className="text-sm text-red-500">{fieldErrors.email}</p>
                </div>
              )}
            </div>

            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="userName">Username</Label>
              <Input
                id="userName"
                type="text"
                placeholder="zako_lee.123"
                value={userName}
                onChange={(e) => {
                  setUserName(e.target.value);
                  setFieldErrors((prev) => {
                    const newErrors = { ...prev };
                    delete newErrors.userName;
                    return newErrors;
                  });
                }}
                onFocus={() => setUsernameFocused(true)}
                onBlur={() => setUsernameFocused(false)}
                className={fieldErrors.userName ? "border-red-500" : ""}
                disabled={isLoading}
              />

              {usernameFocused && (
                <div className="bg-muted p-3 rounded-md space-y-2 border mt-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Username requirements:
                  </p>
                  <ul className="space-y-1">
                    {usernameRequirements.map((requirement, index) => (
                      <li
                        key={index}
                        className={cn(
                          "flex items-center gap-2 text-sm transition-colors",
                          requirement.met
                            ? "text-green-600 dark:text-green-500"
                            : "text-muted-foreground"
                        )}
                      >
                        {requirement.met ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <X className="h-4 w-4" />
                        )}
                        <span>{requirement.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {fieldErrors.userName && !usernameFocused && (
                <div className="flex items-center gap-2">
                  <TriangleAlert className="h-4 w-4 text-red-500" />
                  <p className="text-sm text-red-500">{fieldErrors.userName}</p>
                </div>
              )}
            </div>

            {/* Display Name Field */}
            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                type="text"
                placeholder="Sigma Jarek"
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  setFieldErrors((prev) => {
                    const newErrors = { ...prev };
                    delete newErrors.displayName;
                    return newErrors;
                  });
                }}
                className={fieldErrors.displayName ? "border-red-500" : ""}
                disabled={isLoading}
              />
              {fieldErrors.displayName && (
                <div className="flex items-center gap-2">
                  <TriangleAlert className="h-4 w-4 text-red-500" />
                  <p className="text-sm text-red-500">
                    {fieldErrors.displayName}
                  </p>
                </div>
              )}
            </div>

            {/* Password Field */}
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
                    delete newErrors.password;
                    return newErrors;
                  });
                }}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                className={fieldErrors.password ? "border-red-500" : ""}
                disabled={isLoading}
              />

              {passwordFocused && (
                <div className="bg-muted p-3 rounded-md space-y-2 border mt-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Password requirements:
                  </p>
                  <ul className="space-y-1">
                    {passwordRequirements.map((requirement, index) => (
                      <li
                        key={index}
                        className={cn(
                          "flex items-center gap-2 text-sm transition-colors",
                          requirement.met
                            ? "text-green-600 dark:text-green-500"
                            : "text-muted-foreground"
                        )}
                      >
                        {requirement.met ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <X className="h-4 w-4" />
                        )}
                        <span>{requirement.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {fieldErrors.password && !passwordFocused && (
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
                  Creating account...
                </>
              ) : (
                "Register"
              )}
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline">
                Login
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};
