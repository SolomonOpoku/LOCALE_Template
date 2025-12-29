import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Camera, LogOut, ShoppingCart, Upload, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const { user, logout } = useAuth();
  const [location] = useLocation();

  // Don't show navbar on auth page if you want to strictly follow the design which has its own header
  // But for better UX in a SPA, we might want a consistent nav or a variation.
  // The design has a specific header for Sign Up. Let's make this the "App" navbar.
  const isAuthPage = location === "/auth";
  const isAdminPage = location === "/admin";

  if (isAuthPage || isAdminPage) return null;

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center space-x-2 cursor-pointer group">
              <Camera className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              <h1 className="text-2xl font-display text-primary">ImageMarket</h1>
            </div>
          </Link>

          <div className="flex items-center space-x-4">
            {user?.type === "seller" && (
              <Link href="/upload">
                <Button variant="ghost" className="hidden sm:flex items-center space-x-2">
                  <Upload className="w-4 h-4" />
                  <span>Upload</span>
                </Button>
              </Link>
            )}

            {user ? (
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon">
                  <ShoppingCart className="w-5 h-5 text-gray-600" />
                </Button>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center space-x-2 pl-2 pr-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {user.name[0].toUpperCase()}
                      </div>
                      <span className="hidden sm:block text-sm font-medium">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={logout} className="text-red-600">
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/auth">
                  <Button variant="ghost" className="text-gray-600 font-medium">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth">
                  <Button className="font-medium bg-primary hover:bg-blue-600">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <footer className="bg-white border-t border-gray-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-display text-xl text-primary mb-4">ImageMarket</h3>
              <p className="text-sm text-gray-500">
                The world's best marketplace for high-quality photography.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Buyers</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary">Explore</a></li>
                <li><a href="#" className="hover:text-primary">Collections</a></li>
                <li><a href="#" className="hover:text-primary">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Sellers</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary">Sell your photos</a></li>
                <li><a href="#" className="hover:text-primary">Creator Hub</a></li>
                <li><a href="#" className="hover:text-primary">Guidelines</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary">Help Center</a></li>
                <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-500">
            © 2024 ImageMarket. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
