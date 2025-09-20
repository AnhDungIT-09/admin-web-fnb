import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Users as UsersIcon,
  Shield,
  Star,
  Phone,
  Mail,
  MapPin,
  Gift,
  Lock,
  Unlock,
  RefreshCw,
  History,
  Crown,
} from "lucide-react";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  dateJoined: string;
  lastOrder: string;
  totalOrders: number;
  totalSpent: number;
  points: number;
  isVip: boolean;
  status: "active" | "inactive" | "banned";
  avatar?: string;
}

interface Admin {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "super_admin" | "manager" | "staff";
  branch: string;
  permissions: string[];
  status: "active" | "inactive";
  lastLogin: string;
  createdAt: string;
  avatar?: string;
}

const mockCustomers: Customer[] = [
  {
    id: "CUST-001",
    name: "Nguyễn Văn An",
    email: "nva@email.com",
    phone: "0901234567",
    address: "123 Nguyễn Huệ, Q1, TP.HCM",
    dateJoined: "2024-01-15",
    lastOrder: "2024-01-20",
    totalOrders: 15,
    totalSpent: 2450000,
    points: 245,
    isVip: true,
    status: "active",
  },
  {
    id: "CUST-002",
    name: "Trần Thị Bình",
    email: "ttb@email.com",
    phone: "0912345678",
    address: "456 Lê Lợi, Q3, TP.HCM",
    dateJoined: "2024-01-10",
    lastOrder: "2024-01-19",
    totalOrders: 8,
    totalSpent: 1200000,
    points: 120,
    isVip: false,
    status: "active",
  },
  {
    id: "CUST-003",
    name: "Lê Văn Cường",
    email: "lvc@email.com",
    phone: "0923456789",
    address: "789 Hai Bà Trưng, Q1, TP.HCM",
    dateJoined: "2023-12-01",
    lastOrder: "2024-01-18",
    totalOrders: 25,
    totalSpent: 3750000,
    points: 375,
    isVip: true,
    status: "active",
  },
  {
    id: "CUST-004",
    name: "Phạm Thị Diễm",
    email: "ptd@email.com",
    phone: "0934567890",
    address: "321 Võ Văn Tần, Q3, TP.HCM",
    dateJoined: "2024-01-05",
    lastOrder: "2023-12-30",
    totalOrders: 3,
    totalSpent: 450000,
    points: 45,
    isVip: false,
    status: "inactive",
  },
];

const mockAdmins: Admin[] = [
  {
    id: "ADMIN-001",
    name: "Quản trị viên",
    email: "admin@restaurant.vn",
    phone: "0900000001",
    role: "super_admin",
    branch: "Tất cả",
    permissions: ["all"],
    status: "active",
    lastLogin: "2024-01-20 14:30",
    createdAt: "2023-01-01",
  },
  {
    id: "ADMIN-002",
    name: "Nguyễn Thị Mai",
    email: "mai.nt@restaurant.vn",
    phone: "0900000002",
    role: "manager",
    branch: "Chi nhánh Quận 1",
    permissions: ["orders", "products", "reports"],
    status: "active",
    lastLogin: "2024-01-20 13:15",
    createdAt: "2023-06-15",
  },
  {
    id: "ADMIN-003",
    name: "Trần Văn Đức",
    email: "duc.tv@restaurant.vn",
    phone: "0900000003",
    role: "staff",
    branch: "Chi nhánh Quận 3",
    permissions: ["orders", "inventory"],
    status: "active",
    lastLogin: "2024-01-20 12:45",
    createdAt: "2023-09-20",
  },
];

const roleConfig = {
  super_admin: { label: "Super Admin", color: "destructive", icon: Crown },
  manager: { label: "Quản lý", color: "default", icon: Shield },
  staff: { label: "Nhân viên", color: "secondary", icon: UsersIcon },
};

export default function Users() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [admins, setAdmins] = useState<Admin[]>(mockAdmins);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );
  const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null);

  const [customerSearchTerm, setCustomerSearchTerm] = useState("");
  const [adminSearchTerm, setAdminSearchTerm] = useState("");
  const [customerStatusFilter, setCustomerStatusFilter] = useState("all");
  const [adminRoleFilter, setAdminRoleFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("customers");

  const [showCreateCustomerDialog, setShowCreateCustomerDialog] =
    useState(false);
  const [showCreateAdminDialog, setShowCreateAdminDialog] = useState(false);
  const [showEditCustomerDialog, setShowEditCustomerDialog] = useState(false);
  const [showEditAdminDialog, setShowEditAdminDialog] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);

  // Form states
  const [customerForm, setCustomerForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    isVip: false,
  });

  const [adminForm, setAdminForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "staff" as Admin["role"],
    branch: "",
    permissions: [] as string[],
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const filteredCustomers = customers.filter((customer) => {
    return (
      (customerSearchTerm === "" ||
        customer.name
          .toLowerCase()
          .includes(customerSearchTerm.toLowerCase()) ||
        customer.email
          .toLowerCase()
          .includes(customerSearchTerm.toLowerCase()) ||
        customer.phone.includes(customerSearchTerm)) &&
      (customerStatusFilter === "all" ||
        customer.status === customerStatusFilter)
    );
  });

  const filteredAdmins = admins.filter((admin) => {
    return (
      (adminSearchTerm === "" ||
        admin.name.toLowerCase().includes(adminSearchTerm.toLowerCase()) ||
        admin.email.toLowerCase().includes(adminSearchTerm.toLowerCase())) &&
      (adminRoleFilter === "all" || admin.role === adminRoleFilter)
    );
  });

  const toggleCustomerStatus = (customerId: string) => {
    setCustomers(
      customers.map((customer) =>
        customer.id === customerId
          ? {
              ...customer,
              status: customer.status === "active" ? "inactive" : "active",
            }
          : customer,
      ),
    );
  };

  const toggleCustomerVip = (customerId: string) => {
    setCustomers(
      customers.map((customer) =>
        customer.id === customerId
          ? { ...customer, isVip: !customer.isVip }
          : customer,
      ),
    );
  };

  const resetPassword = (userId: string, userType: "customer" | "admin") => {
    alert(
      `Đặt lại mật khẩu cho ${userType === "customer" ? "khách hàng" : "quản trị viên"} ${userId}`,
    );
  };

  // Customer CRUD
  const createCustomer = () => {
    if (!customerForm.name || !customerForm.email || !customerForm.phone) {
      alert("Vui lòng điền đầy đủ thông tin khách hàng!");
      return;
    }

    const newCustomer: Customer = {
      id: `CUST-${String(customers.length + 1).padStart(3, "0")}`,
      name: customerForm.name,
      email: customerForm.email,
      phone: customerForm.phone,
      address: customerForm.address,
      dateJoined: new Date().toISOString().split("T")[0],
      lastOrder: "",
      totalOrders: 0,
      totalSpent: 0,
      points: 0,
      isVip: customerForm.isVip,
      status: "active",
    };

    setCustomers([...customers, newCustomer]);
    setShowCreateCustomerDialog(false);
    resetCustomerForm();
  };

  const editCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setCustomerForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      isVip: customer.isVip,
    });
    setShowEditCustomerDialog(true);
  };

  const updateCustomer = () => {
    if (
      !editingCustomer ||
      !customerForm.name ||
      !customerForm.email ||
      !customerForm.phone
    ) {
      alert("Vui lòng điền đầy đủ thông tin khách hàng!");
      return;
    }

    const updatedCustomer: Customer = {
      ...editingCustomer,
      name: customerForm.name,
      email: customerForm.email,
      phone: customerForm.phone,
      address: customerForm.address,
      isVip: customerForm.isVip,
    };

    setCustomers(
      customers.map((c) => (c.id === editingCustomer.id ? updatedCustomer : c)),
    );
    setShowEditCustomerDialog(false);
    setEditingCustomer(null);
    resetCustomerForm();
  };

  const deleteCustomer = (customerId: string) => {
    setCustomers(customers.filter((c) => c.id !== customerId));
  };

  const resetCustomerForm = () => {
    setCustomerForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      isVip: false,
    });
  };

  // Admin CRUD
  const createAdmin = () => {
    if (
      !adminForm.name ||
      !adminForm.email ||
      !adminForm.phone ||
      !adminForm.branch
    ) {
      alert("Vui lòng điền đầy đủ thông tin quản trị viên!");
      return;
    }

    const newAdmin: Admin = {
      id: `ADMIN-${String(admins.length + 1).padStart(3, "0")}`,
      name: adminForm.name,
      email: adminForm.email,
      phone: adminForm.phone,
      role: adminForm.role,
      branch: adminForm.branch,
      permissions: adminForm.permissions,
      status: "active",
      lastLogin: "",
      createdAt: new Date().toISOString().split("T")[0],
    };

    setAdmins([...admins, newAdmin]);
    setShowCreateAdminDialog(false);
    resetAdminForm();
  };

  const editAdmin = (admin: Admin) => {
    setEditingAdmin(admin);
    setAdminForm({
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      role: admin.role,
      branch: admin.branch,
      permissions: admin.permissions,
    });
    setShowEditAdminDialog(true);
  };

  const updateAdmin = () => {
    if (
      !editingAdmin ||
      !adminForm.name ||
      !adminForm.email ||
      !adminForm.phone
    ) {
      alert("Vui lòng điền đầy đủ thông tin qu��n trị viên!");
      return;
    }

    const updatedAdmin: Admin = {
      ...editingAdmin,
      name: adminForm.name,
      email: adminForm.email,
      phone: adminForm.phone,
      role: adminForm.role,
      branch: adminForm.branch,
      permissions: adminForm.permissions,
    };

    setAdmins(admins.map((a) => (a.id === editingAdmin.id ? updatedAdmin : a)));
    setShowEditAdminDialog(false);
    setEditingAdmin(null);
    resetAdminForm();
  };

  const deleteAdmin = (adminId: string) => {
    const admin = admins.find((a) => a.id === adminId);
    if (admin?.role === "super_admin") {
      alert("Không thể xóa tài khoản Super Admin!");
      return;
    }
    setAdmins(admins.filter((a) => a.id !== adminId));
  };

  const resetAdminForm = () => {
    setAdminForm({
      name: "",
      email: "",
      phone: "",
      role: "staff",
      branch: "",
      permissions: [],
    });
  };

  const CustomerDetailDialog = () =>
    selectedCustomer && (
      <Dialog
        open={!!selectedCustomer}
        onOpenChange={(open) => {
          if (!open) setSelectedCustomer(null);
        }}
      >
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={selectedCustomer.avatar} />
                <AvatarFallback>
                  {selectedCustomer.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              Chi tiết khách hàng: {selectedCustomer.name}
              {selectedCustomer.isVip && (
                <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600">
                  <Crown className="h-3 w-3 mr-1" />
                  VIP
                </Badge>
              )}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Customer Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin cá nhân</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <strong>Mã KH:</strong> {selectedCustomer.id}
                  </div>
                  <div className="flex items-center gap-2">
                    <strong>Trạng thái:</strong>
                    <Badge
                      variant={
                        selectedCustomer.status === "active"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {selectedCustomer.status === "active"
                        ? "Hoạt động"
                        : "Tạm dừng"}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {selectedCustomer.email}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {selectedCustomer.phone}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {selectedCustomer.address}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Ngày tham gia:</strong>{" "}
                    {selectedCustomer.dateJoined}
                  </div>
                  <div>
                    <strong>Đơn hàng gần nhất:</strong>{" "}
                    {selectedCustomer.lastOrder}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thống kê đặt hàng</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {selectedCustomer.totalOrders}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Tổng đơn hàng
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(selectedCustomer.totalSpent)}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Tổng chi tiêu
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">
                      {selectedCustomer.points}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Điểm tích lũy
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {formatCurrency(
                        selectedCustomer.totalSpent /
                          selectedCustomer.totalOrders,
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Giá trị TB/đơn
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thao tác</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    onClick={() => toggleCustomerVip(selectedCustomer.id)}
                  >
                    <Star className="h-4 w-4 mr-2" />
                    {selectedCustomer.isVip ? "Hủy VIP" : "Nâng cấp VIP"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => toggleCustomerStatus(selectedCustomer.id)}
                  >
                    {selectedCustomer.status === "active" ? (
                      <>
                        <Lock className="h-4 w-4 mr-2" />
                        Khóa tài khoản
                      </>
                    ) : (
                      <>
                        <Unlock className="h-4 w-4 mr-2" />
                        Kích ho��t
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() =>
                      resetPassword(selectedCustomer.id, "customer")
                    }
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Đặt lại mật khẩu
                  </Button>
                  <Button variant="outline">
                    <History className="h-4 w-4 mr-2" />
                    Lịch sử đặt hàng
                  </Button>
                  <Button variant="outline">
                    <Gift className="h-4 w-4 mr-2" />
                    Tặng điểm thưởng
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => setSelectedCustomer(null)}>Đóng</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );

  const AdminDetailDialog = () =>
    selectedAdmin && (
      <Dialog
        open={!!selectedAdmin}
        onOpenChange={(open) => {
          if (!open) setSelectedAdmin(null);
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={selectedAdmin.avatar} />
                <AvatarFallback>{selectedAdmin.name.charAt(0)}</AvatarFallback>
              </Avatar>
              Chi tiết quản trị viên: {selectedAdmin.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Admin Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin cá nhân</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <strong>Mã:</strong> {selectedAdmin.id}
                  </div>
                  <div className="flex items-center gap-2">
                    <strong>Vai trò:</strong>
                    <Badge
                      variant={roleConfig[selectedAdmin.role].color as any}
                    >
                      {roleConfig[selectedAdmin.role].label}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {selectedAdmin.email}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {selectedAdmin.phone}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Chi nhánh:</strong> {selectedAdmin.branch}
                  </div>
                  <div>
                    <strong>Đăng nhập gần nhất:</strong>{" "}
                    {selectedAdmin.lastLogin}
                  </div>
                </div>
                <div>
                  <strong>Ngày tạo:</strong> {selectedAdmin.createdAt}
                </div>
              </CardContent>
            </Card>

            {/* Permissions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quyền hạn</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {selectedAdmin.permissions.includes("all") ? (
                    <Badge variant="destructive">Toàn quyền hệ thống</Badge>
                  ) : (
                    selectedAdmin.permissions.map((permission) => (
                      <Badge key={permission} variant="outline">
                        {permission === "orders" && "Quản lý đơn hàng"}
                        {permission === "products" && "Quản lý sản phẩm"}
                        {permission === "reports" && "Xem báo cáo"}
                        {permission === "inventory" && "Quản lý kho"}
                        {permission === "users" && "Quản lý người dùng"}
                      </Badge>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => resetPassword(selectedAdmin.id, "admin")}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Đặt lại mật khẩu
              </Button>
              <Button onClick={() => setSelectedAdmin(null)}>Đóng</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );

  const CreateCustomerDialog = () => (
    <Dialog
      open={showCreateCustomerDialog}
      onOpenChange={(open) => {
        setShowCreateCustomerDialog(open);
        if (!open) resetCustomerForm();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm khách hàng mới</DialogTitle>
          <DialogDescription>Tạo tài khoản khách hàng mới</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="customerName">Họ và tên</Label>
            <Input
              id="customerName"
              placeholder="Nhập họ và tên"
              value={customerForm.name}
              onChange={(e) =>
                setCustomerForm((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="customerEmail">Email</Label>
              <Input
                id="customerEmail"
                type="email"
                placeholder="email@example.com"
                value={customerForm.email}
                onChange={(e) =>
                  setCustomerForm((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="customerPhone">Số điện thoại</Label>
              <Input
                id="customerPhone"
                placeholder="0900000000"
                value={customerForm.phone}
                onChange={(e) =>
                  setCustomerForm((prev) => ({
                    ...prev,
                    phone: e.target.value,
                  }))
                }
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="customerAddress">Địa chỉ</Label>
            <Input
              id="customerAddress"
              placeholder="Nhập địa chỉ"
              value={customerForm.address}
              onChange={(e) =>
                setCustomerForm((prev) => ({
                  ...prev,
                  address: e.target.value,
                }))
              }
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="isVip"
              checked={customerForm.isVip}
              onCheckedChange={(checked) =>
                setCustomerForm((prev) => ({ ...prev, isVip: checked }))
              }
            />
            <Label htmlFor="isVip">Khách hàng VIP</Label>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => setShowCreateCustomerDialog(false)}
          >
            Hủy
          </Button>
          <Button onClick={createCustomer}>Tạo tài khoản</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const CreateAdminDialog = () => (
    <Dialog
      open={showCreateAdminDialog}
      onOpenChange={setShowCreateAdminDialog}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm quản trị viên</DialogTitle>
          <DialogDescription>Tạo tài khoản quản trị viên mới</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="adminName">Họ và tên</Label>
            <Input id="adminName" placeholder="Nhập họ và tên" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="adminEmail">Email</Label>
              <Input
                id="adminEmail"
                type="email"
                placeholder="admin@restaurant.vn"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="adminPhone">Số điện thoại</Label>
              <Input id="adminPhone" placeholder="0900000000" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Vai trò</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn vai trò" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manager">Quản lý</SelectItem>
                  <SelectItem value="staff">Nhân viên</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Chi nhánh</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn chi nh��nh" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="branch1">Chi nhánh Quận 1</SelectItem>
                  <SelectItem value="branch3">Chi nhánh Quận 3</SelectItem>
                  <SelectItem value="branch7">Chi nhánh Quận 7</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Quyền hạn</Label>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="perm_orders" />
                <label htmlFor="perm_orders" className="text-sm">
                  Quản lý đơn hàng
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="perm_products" />
                <label htmlFor="perm_products" className="text-sm">
                  Quản lý sản phẩm
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="perm_inventory" />
                <label htmlFor="perm_inventory" className="text-sm">
                  Quản lý kho
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="perm_reports" />
                <label htmlFor="perm_reports" className="text-sm">
                  Xem báo cáo
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => setShowCreateAdminDialog(false)}
          >
            Hủy
          </Button>
          <Button onClick={() => setShowCreateAdminDialog(false)}>
            Tạo tài khoản
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Quản Lý Người Dùng
          </h1>
          <p className="text-muted-foreground">
            Quản lý khách hàng và tài khoản quản trị
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tổng khách hàng
            </CardTitle>
            <UsersIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customers.length}</div>
            <p className="text-xs text-muted-foreground">
              {customers.filter((c) => c.status === "active").length} đang hoạt
              động
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Khách hàng VIP
            </CardTitle>
            <Crown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {customers.filter((c) => c.isVip).length}
            </div>
            <p className="text-xs text-muted-foreground">
              {(
                (customers.filter((c) => c.isVip).length / customers.length) *
                100
              ).toFixed(1)}
              % tổng số KH
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quản trị viên</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{admins.length}</div>
            <p className="text-xs text-muted-foreground">
              {admins.filter((a) => a.status === "active").length} đang hoạt
              động
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng chi tiêu</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(
                customers.reduce((sum, c) => sum + c.totalSpent, 0),
              )}
            </div>
            <p className="text-xs text-muted-foreground">Từ khách hàng</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="customers">Khách hàng</TabsTrigger>
          <TabsTrigger value="admins">Quản trị viên</TabsTrigger>
        </TabsList>

        {/* Customers Tab */}
        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Danh sách khách hàng</CardTitle>
                <Button onClick={() => setShowCreateCustomerDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm khách hàng
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3 mb-6">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm khách hàng..."
                    value={customerSearchTerm}
                    onChange={(e) => setCustomerSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select
                  value={customerStatusFilter}
                  onValueChange={setCustomerStatusFilter}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả trạng thái</SelectItem>
                    <SelectItem value="active">Hoạt động</SelectItem>
                    <SelectItem value="inactive">Tạm dừng</SelectItem>
                    <SelectItem value="banned">Bị khóa</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Khách hàng</TableHead>
                    <TableHead>Liên hệ</TableHead>
                    <TableHead>Thống kê</TableHead>
                    <TableHead>Loại</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={customer.avatar} />
                            <AvatarFallback>
                              {customer.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{customer.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {customer.id}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            <span className="text-sm">{customer.phone}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            <span className="text-sm">{customer.email}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">
                            {customer.totalOrders} đơn hàng
                          </div>
                          <div className="text-sm font-medium text-green-600">
                            {formatCurrency(customer.totalSpent)}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {customer.isVip ? (
                          <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600">
                            <Crown className="h-3 w-3 mr-1" />
                            VIP
                          </Badge>
                        ) : (
                          <Badge variant="outline">Thường</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            customer.status === "active"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {customer.status === "active"
                            ? "Hoạt động"
                            : "Tạm dừng"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedCustomer(customer)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleCustomerStatus(customer.id)}
                          >
                            {customer.status === "active" ? (
                              <Lock className="h-4 w-4" />
                            ) : (
                              <Unlock className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Admins Tab */}
        <TabsContent value="admins" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">
                  Danh sách quản trị viên
                </CardTitle>
                <Button onClick={() => setShowCreateAdminDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm quản trị viên
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3 mb-6">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm quản trị viên..."
                    value={adminSearchTerm}
                    onChange={(e) => setAdminSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select
                  value={adminRoleFilter}
                  onValueChange={setAdminRoleFilter}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Vai trò" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả vai trò</SelectItem>
                    <SelectItem value="super_admin">Super Admin</SelectItem>
                    <SelectItem value="manager">Quản lý</SelectItem>
                    <SelectItem value="staff">Nhân viên</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Quản trị viên</TableHead>
                    <TableHead>Liên hệ</TableHead>
                    <TableHead>Vai trò</TableHead>
                    <TableHead>Chi nhánh</TableHead>
                    <TableHead>Đăng nhập gần nhất</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAdmins.map((admin) => (
                    <TableRow key={admin.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={admin.avatar} />
                            <AvatarFallback>
                              {admin.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{admin.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {admin.id}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            <span className="text-sm">{admin.phone}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            <span className="text-sm">{admin.email}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={roleConfig[admin.role].color as any}>
                          {(() => {
                            const IconComponent = roleConfig[admin.role].icon;
                            return <IconComponent className="h-3 w-3 mr-1" />;
                          })()}
                          {roleConfig[admin.role].label}
                        </Badge>
                      </TableCell>
                      <TableCell>{admin.branch}</TableCell>
                      <TableCell>{admin.lastLogin}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedAdmin(admin)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          {admin.role !== "super_admin" && (
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <CustomerDetailDialog />
      <AdminDetailDialog />
      <CreateCustomerDialog />
      <CreateAdminDialog />
    </div>
  );
}
