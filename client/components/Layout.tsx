import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  MessageSquare,
  Truck,
  Warehouse,
  UserCheck,
  GraduationCap,
  BarChart3,
  Settings,
  Menu,
  LogOut,
  User,
  Bell,
  Clock,
  DollarSign,
  Shield,
  CreditCard,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface NavigationItem {
  title: string;
  href: string;
  icon: any;
  badge?: string;
}

const navigation: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Quản lý đơn hàng",
    href: "/orders",
    icon: ShoppingCart,
    badge: "12",
  },
  {
    title: "Quản lý sản phẩm",
    href: "/products",
    icon: Package,
  },
  {
    title: "Quản lý người dùng",
    href: "/users",
    icon: Users,
  },
  {
    title: "Chấm công",
    href: "/attendance",
    icon: Clock,
  },
  {
    title: "Lương & Thưởng",
    href: "/payroll",
    icon: DollarSign,
  },
  {
    title: "Tài xế",
    href: "/drivers",
    icon: Truck,
  },
  {
    title: "Tin nhắn & Chat",
    href: "/messages",
    icon: MessageSquare,
    badge: "3",
  },
  {
    title: "Nhà cung cấp",
    href: "/suppliers",
    icon: Truck,
  },
  {
    title: "Quản lý kho",
    href: "/inventory",
    icon: Warehouse,
  },
  {
    title: "Quản lý nhân sự",
    href: "/staff",
    icon: UserCheck,
  },
  {
    title: "Voucher & Vòng quay",
    href: "/vouchers",
    icon: CreditCard,
  },
  {
    title: "Đào tạo",
    href: "/training",
    icon: GraduationCap,
  },
  {
    title: "Báo cáo",
    href: "/reports",
    icon: BarChart3,
  },
  {
    title: "Cài đặt",
    href: "/settings",
    icon: Settings,
  },
];

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center border-b px-6">
        <div className="flex items-center gap-2 font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Package className="h-4 w-4" />
          </div>
          <span className="text-lg">QuanLy Pro</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon className="h-4 w-4" />
              {item.title}
              {item.badge && (
                <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

        </div>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      {user ? (
        <div className="hidden w-64 flex-col border-r bg-card lg:flex">
          <SidebarContent />
        </div>
      ) : null}

      {/* Mobile Sidebar */}
      {user ? (
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="w-64 p-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      ) : null}

      {/* Main Content */}
      <div
        className={`flex flex-1 flex-col overflow-hidden ${!user ? "items-center justify-center" : ""}`}
      >
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b bg-card px-6 w-full">
          <div className="flex items-center gap-4">
            {user ? (
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="lg:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 p-0">
                  <SidebarContent />
                </SheetContent>
              </Sheet>
            ) : (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 font-semibold">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Package className="h-4 w-4" />
                  </div>
                  <span className="text-lg">QuanLy Pro</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            {user ? (
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-xs text-destructive-foreground flex items-center justify-center">
                  2
                </span>
              </Button>
            ) : null}

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src="/placeholder-avatar.jpg"
                        alt={user?.name || "User"}
                      />
                      <AvatarFallback>
                        {user?.name?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user?.name}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user?.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/users")}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Hồ sơ</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/settings")}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Cài đặt</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => {
                      logout();
                    }}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Đăng xuất</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={() => navigate("/login")}>Đăng nhập</Button>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6 w-full">{children}</main>
      </div>
    </div>
  );
}
