import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/lib/auth";
import { Link } from "wouter";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Check,
  Facebook,
  Chrome // Using Chrome as Google proxy or just text
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Exact SVG from design for Google/Facebook if possible, but Lucide is fine.
// The design used Remix Icons. I'll stick to Lucide for consistency but style them.

const signUpSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  accountType: z.enum(["buyer", "seller"]),
  terms: z.boolean().refine((val) => val === true, "You must accept the terms"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

export default function AuthPage() {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      accountType: "buyer",
      terms: false,
    },
  });

  const onSubmit = (data: SignUpFormValues) => {
    // Simulate login
    login(data.email, data.accountType);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header Section - matching design */}
      <header className="w-full bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Back Link */}
            <div className="flex items-center space-x-6">
              <h1 className="text-2xl font-display text-primary">ImageMarket</h1>
              <Link href="/">
                <a className="text-gray-600 hover:text-primary transition-colors text-sm font-medium flex items-center space-x-1 cursor-pointer">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                  <span>Back to Home</span>
                </a>
              </Link>
            </div>
            {/* Sign In Link */}
            <div className="flex items-center">
              <span className="text-gray-600 text-sm mr-2">Already have an account?</span>
              <Button variant="link" className="text-primary hover:text-blue-600 p-0 h-auto font-medium">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          {/* Sign Up Form Container */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            {/* Form Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h2>
              <p className="text-gray-600">Join thousands of creators and buyers in our marketplace</p>
            </div>

            {/* Social Login Options */}
            <div className="space-y-3 mb-6">
              <Button variant="outline" className="w-full py-6 rounded-lg border-gray-300 hover:bg-gray-50 text-gray-700 font-medium">
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26+1.81-1.58z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Continue with Google
              </Button>
              <Button variant="outline" className="w-full py-6 rounded-lg border-gray-300 hover:bg-gray-50 text-gray-700 font-medium">
                <Facebook className="w-5 h-5 mr-3 text-blue-600 fill-current" />
                Continue with Facebook
              </Button>
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">OR</span>
              </div>
            </div>

            {/* Registration Form */}
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</Label>
                  <Input
                    {...form.register("firstName")}
                    placeholder="John"
                    className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  {form.formState.errors.firstName && (
                    <p className="text-red-500 text-xs mt-1">{form.formState.errors.firstName.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</Label>
                  <Input
                    {...form.register("lastName")}
                    placeholder="Doe"
                    className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  {form.formState.errors.lastName && (
                    <p className="text-red-500 text-xs mt-1">{form.formState.errors.lastName.message}</p>
                  )}
                </div>
              </div>

              {/* Email Field */}
              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</Label>
                <Input
                  {...form.register("email")}
                  type="email"
                  placeholder="john.doe@example.com"
                  className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                {form.formState.errors.email && (
                  <p className="text-red-500 text-xs mt-1">{form.formState.errors.email.message}</p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <Label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</Label>
                <div className="relative">
                  <Input
                    {...form.register("password")}
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    className="w-full pr-10 rounded-lg border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {form.formState.errors.password && (
                  <p className="text-red-500 text-xs mt-1">{form.formState.errors.password.message}</p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <Label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</Label>
                <div className="relative">
                  <Input
                    {...form.register("confirmPassword")}
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    className="w-full pr-10 rounded-lg border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {form.formState.errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">{form.formState.errors.confirmPassword.message}</p>
                )}
              </div>

              {/* Account Type Selection */}
              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-3">Account Type</Label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="relative cursor-pointer">
                    <input
                      type="radio"
                      value="buyer"
                      {...form.register("accountType")}
                      className="sr-only peer"
                    />
                    <div className="flex items-center p-3 border-2 border-gray-300 rounded-lg peer-checked:border-primary peer-checked:bg-blue-50 transition-colors h-full">
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300 peer-checked:border-primary peer-checked:bg-primary relative mr-3 flex-shrink-0">
                         <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100"></div>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Buyer</div>
                        <div className="text-xs text-gray-600">Purchase images</div>
                      </div>
                    </div>
                  </label>
                  <label className="relative cursor-pointer">
                    <input
                      type="radio"
                      value="seller"
                      {...form.register("accountType")}
                      className="sr-only peer"
                    />
                    <div className="flex items-center p-3 border-2 border-gray-300 rounded-lg peer-checked:border-primary peer-checked:bg-blue-50 transition-colors h-full">
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300 peer-checked:border-primary peer-checked:bg-primary relative mr-3 flex-shrink-0">
                         <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100"></div>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Seller</div>
                        <div className="text-xs text-gray-600">Sell your images</div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Terms Acceptance */}
              <div className="flex items-start space-x-3 pt-2">
                <label className="relative cursor-pointer flex-shrink-0 mt-0.5">
                   <input 
                      type="checkbox" 
                      {...form.register("terms")}
                      className="sr-only peer"
                   />
                   <div className="w-5 h-5 border-2 border-gray-300 rounded peer-checked:border-primary peer-checked:bg-primary transition-colors flex items-center justify-center">
                     <Check className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" />
                   </div>
                </label>
                <div className="text-sm text-gray-600">
                  I agree to the <a href="#" className="text-primary hover:text-blue-600 underline">Terms of Service</a> and <a href="#" className="text-primary hover:text-blue-600 underline">Privacy Policy</a>
                </div>
              </div>
               {form.formState.errors.terms && (
                  <p className="text-red-500 text-xs">{form.formState.errors.terms.message}</p>
               )}

              {/* Sign Up Button */}
              <Button 
                type="submit" 
                className="w-full bg-primary text-white py-6 rounded-lg hover:bg-blue-600 transition-colors font-medium mt-6 text-base"
                disabled={form.formState.isSubmitting}
              >
                Create Account
              </Button>
            </form>

            {/* Sign In Link Bottom */}
            <div className="text-center mt-6 pt-6 border-t border-gray-200">
              <span className="text-gray-600 text-sm">Already have an account? </span>
              <Button variant="link" className="text-primary hover:text-blue-600 font-medium p-0 h-auto">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
