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
import { Textarea } from "@/components/ui/textarea";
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
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Truck,
  Phone,
  Mail,
  MapPin,
  Calendar,
  TrendingUp,
  DollarSign,
  Package,
  FileText,
  Star,
  AlertTriangle,
  CheckCircle,
  Clock,
  CreditCard,
} from "lucide-react";

interface Supplier {
  id: string;
  name: string;
  type: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  taxCode: string;
  bankInfo: string;
  status: "active" | "inactive" | "suspended";
  rating: number;
  totalPurchases: number;
  currentDebt: number;
  creditLimit: number;
  paymentTerms: number; // days
  lastOrderDate: string;
  createdAt: string;
  products: string[];
}

interface PurchaseOrder {
  id: string;
  supplierId: string;
  supplierName: string;
  orderDate: string;
  expectedDate: string;
  receivedDate?: string;
  status: "pending" | "confirmed" | "partial" | "received" | "cancelled";
  totalAmount: number;
  paidAmount: number;
  items: PurchaseItem[];
}

interface PurchaseItem {
  id: string;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  receivedQuantity?: number;
}

interface Payment {
  id: string;
  supplierId: string;
  orderIds: string[];
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  status: "completed" | "pending" | "failed";
  note?: string;
}

const mockSuppliers: Supplier[] = [
  {
    id: "SUP-001",
    name: "Công ty Thịt Sạch Việt Nam",
    type: "Thịt & Hải sản",
    contactPerson: "Nguyễn Văn A",
    phone: "0901111111",
    email: "contact@thitsach.vn",
    address: "123 Đường ABC, Q.1, TP.HCM",
    taxCode: "0123456789",
    bankInfo: "Vietcombank - 1234567890",
    status: "active",
    rating: 4.5,
    totalPurchases: 15420000,
    currentDebt: 2500000,
    creditLimit: 10000000,
    paymentTerms: 30,
    lastOrderDate: "2024-01-18",
    createdAt: "2023-01-15",
    products: ["Thịt bò", "Thịt heo", "Tôm tươi", "Cá"],
  },
  {
    id: "SUP-002",
    name: "Nhà Phân Phối Rau Củ Đà Lạt",
    type: "Rau củ quả",
    contactPerson: "Trần Thị B",
    phone: "0902222222",
    email: "info@raucu-dalat.vn",
    address: "456 Đường XYZ, Đà Lạt",
    taxCode: "0987654321",
    bankInfo: "Techcombank - 0987654321",
    status: "active",
    rating: 4.8,
    totalPurchases: 8750000,
    currentDebt: 1200000,
    creditLimit: 5000000,
    paymentTerms: 15,
    lastOrderDate: "2024-01-19",
    createdAt: "2023-03-20",
    products: ["Rau xanh", "Củ quả", "Nấm tươi", "Gia vị"],
  },
  {
    id: "SUP-003",
    name: "Công ty Gia Vị Việt",
    type: "Gia vị & Nguyên liệu",
    contactPerson: "Lê Văn C",
    phone: "0903333333",
    email: "sales@giavi.vn",
    address: "789 Đường DEF, Q.7, TP.HCM",
    taxCode: "0369258147",
    bankInfo: "ACB - 1472583690",
    status: "active",
    rating: 4.2,
    totalPurchases: 6890000,
    currentDebt: 0,
    creditLimit: 3000000,
    paymentTerms: 20,
    lastOrderDate: "2024-01-15",
    createdAt: "2023-06-10",
    products: ["Nước mắm", "Nước tương", "Gia vị khô", "Dầu ăn"],
  },
  {
    id: "SUP-004",
    name: "Cửa Hàng Bánh Mì Tươi",
    type: "Bánh mì & Ngũ cốc",
    contactPerson: "Phạm Thị D",
    phone: "0904444444",
    email: "banhmi@fresh.vn",
    address: "321 Đường GHI, Q.3, TP.HCM",
    taxCode: "0741852963",
    bankInfo: "Sacombank - 7418529630",
    status: "inactive",
    rating: 3.8,
    totalPurchases: 2450000,
    currentDebt: 350000,
    creditLimit: 2000000,
    paymentTerms: 7,
    lastOrderDate: "2024-01-10",
    createdAt: "2023-09-05",
    products: ["Bánh mì", "Bún tươi", "Phở khô", "Bánh phở"],
  },
];

const mockPurchaseOrders: PurchaseOrder[] = [
  {
    id: "PO-2024-001",
    supplierId: "SUP-001",
    supplierName: "Công ty Thịt Sạch Việt Nam",
    orderDate: "2024-01-18",
    expectedDate: "2024-01-20",
    status: "confirmed",
    totalAmount: 2500000,
    paidAmount: 0,
    items: [
      {
        id: "1",
        productName: "Thịt bò",
        quantity: 10,
        unit: "kg",
        unitPrice: 200000,
        totalPrice: 2000000,
      },
      {
        id: "2",
        productName: "Thịt heo",
        quantity: 5,
        unit: "kg",
        unitPrice: 100000,
        totalPrice: 500000,
      },
    ],
  },
  {
    id: "PO-2024-002",
    supplierId: "SUP-002",
    supplierName: "Nhà Phân Phối Rau Củ Đà Lạt",
    orderDate: "2024-01-19",
    expectedDate: "2024-01-21",
    receivedDate: "2024-01-21",
    status: "received",
    totalAmount: 1200000,
    paidAmount: 1200000,
    items: [
      {
        id: "3",
        productName: "Rau xanh",
        quantity: 20,
        unit: "kg",
        unitPrice: 30000,
        totalPrice: 600000,
        receivedQuantity: 20,
      },
      {
        id: "4",
        productName: "Củ quả",
        quantity: 15,
        unit: "kg",
        unitPrice: 40000,
        totalPrice: 600000,
        receivedQuantity: 15,
      },
    ],
  },
];

const mockPayments: Payment[] = [
  {
    id: "PAY-001",
    supplierId: "SUP-002",
    orderIds: ["PO-2024-002"],
    amount: 1200000,
    paymentDate: "2024-01-21",
    paymentMethod: "Chuyển khoản",
    status: "completed",
  },
];

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [purchaseOrders, setPurchaseOrders] =
    useState<PurchaseOrder[]>(mockPurchaseOrders);
  const [payments, setPayments] = useState<Payment[]>(mockPayments);

  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("suppliers");

  const [showCreateSupplierDialog, setShowCreateSupplierDialog] =
    useState(false);
  const [showCreateOrderDialog, setShowCreateOrderDialog] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const filteredSuppliers = suppliers.filter((supplier) => {
    return (
      (searchTerm === "" ||
        supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supplier.contactPerson
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        supplier.phone.includes(searchTerm)) &&
      (statusFilter === "all" || supplier.status === statusFilter) &&
      (typeFilter === "all" || supplier.type === typeFilter)
    );
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge variant="default">Hoạt động</Badge>;
      case "inactive":
        return <Badge variant="secondary">Tạm dừng</Badge>;
      case "suspended":
        return <Badge variant="destructive">Đình chỉ</Badge>;
      case "confirmed":
        return <Badge variant="default">Đã xác nhận</Badge>;
      case "pending":
        return <Badge variant="secondary">Chờ xử lý</Badge>;
      case "received":
        return <Badge variant="default">Đã nhận</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Đã hủy</Badge>;
      case "completed":
        return <Badge variant="default">Hoàn thành</Badge>;
      case "failed":
        return <Badge variant="destructive">Thất bại</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
      />
    ));
  };

  const totalDebt = suppliers.reduce(
    (sum, supplier) => sum + supplier.currentDebt,
    0,
  );
  const totalPurchases = suppliers.reduce(
    (sum, supplier) => sum + supplier.totalPurchases,
    0,
  );

  const SupplierDetailDialog = () =>
    selectedSupplier && (
      <Dialog
        open={!!selectedSupplier}
        onOpenChange={(open) => {
          if (!open) setSelectedSupplier(null);
        }}
      >
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Chi tiết nhà cung cấp: {selectedSupplier.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin cơ bản</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Loại:</strong> {selectedSupplier.type}
                  </div>
                  <div>
                    <strong>Người liên hệ:</strong>{" "}
                    {selectedSupplier.contactPerson}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    {selectedSupplier.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {selectedSupplier.email}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {selectedSupplier.address}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Mã số thuế:</strong> {selectedSupplier.taxCode}
                  </div>
                  <div>
                    <strong>Thông tin ngân hàng:</strong>{" "}
                    {selectedSupplier.bankInfo}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <strong>Đánh giá:</strong>
                  <div className="flex">
                    {getRatingStars(selectedSupplier.rating)}
                  </div>
                  <span>({selectedSupplier.rating}/5)</span>
                </div>
              </CardContent>
            </Card>

            {/* Financial Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin tài chính</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(selectedSupplier.totalPurchases)}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Tổng mua hàng
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">
                      {formatCurrency(selectedSupplier.currentDebt)}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Công nợ hiện tại
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {formatCurrency(selectedSupplier.creditLimit)}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Hạn mức tín dụng
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {selectedSupplier.paymentTerms} ngày
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Điều kiện thanh toán
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Products */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sản phẩm cung cấp</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selectedSupplier.products.map((product, index) => (
                    <Badge key={index} variant="outline">
                      {product}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button variant="outline">
                <Edit className="h-4 w-4 mr-2" />
                Chỉnh sửa
              </Button>
              <Button onClick={() => setSelectedSupplier(null)}>Đóng</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );

  const CreateSupplierDialog = () => (
    <Dialog
      open={showCreateSupplierDialog}
      onOpenChange={setShowCreateSupplierDialog}
    >
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Thêm nh�� cung cấp mới</DialogTitle>
          <DialogDescription>Nhập thông tin nhà cung cấp mới</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="supplierName">Tên nhà cung cấp</Label>
              <Input id="supplierName" placeholder="Nhập tên nhà cung cấp" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="supplierType">Loại hàng hóa</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn loại" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="meat">Thịt & Hải sản</SelectItem>
                  <SelectItem value="vegetables">Rau củ quả</SelectItem>
                  <SelectItem value="spices">Gia vị & Nguyên liệu</SelectItem>
                  <SelectItem value="grains">Bánh mì & Ngũ cốc</SelectItem>
                  <SelectItem value="others">Khác</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="contactPerson">Người liên hệ</Label>
              <Input id="contactPerson" placeholder="Nhập tên ng��ời liên hệ" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Số điện thoại</Label>
              <Input id="phone" placeholder="Nhập số điện thoại" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="Nhập email" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="address">Địa chỉ</Label>
            <Textarea id="address" placeholder="Nhập địa chỉ đầy đủ" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="taxCode">Mã số thuế</Label>
              <Input id="taxCode" placeholder="Nhập mã số thuế" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="bankInfo">Thông tin ngân hàng</Label>
              <Input id="bankInfo" placeholder="Tên ngân hàng - Số tài khoản" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="creditLimit">Hạn mức tín dụng</Label>
              <Input
                id="creditLimit"
                type="number"
                placeholder="Nhập hạn mức"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="paymentTerms">Điều kiện thanh toán (ngày)</Label>
              <Input id="paymentTerms" type="number" placeholder="Số ngày" />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => setShowCreateSupplierDialog(false)}
          >
            Hủy
          </Button>
          <Button onClick={() => setShowCreateSupplierDialog(false)}>
            Thêm nhà cung cấp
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
            Quản Lý Nhà Cung Cấp
          </h1>
          <p className="text-muted-foreground">
            Quản lý nhà cung cấp và nguồn nguyên liệu
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng NCC</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{suppliers.length}</div>
            <p className="text-xs text-muted-foreground">
              {suppliers.filter((s) => s.status === "active").length} đang hoạt
              động
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng mua hàng</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalPurchases)}
            </div>
            <p className="text-xs text-muted-foreground">Tháng này</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng công nợ</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(totalDebt)}
            </div>
            <p className="text-xs text-muted-foreground">Cần thanh toán</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đơn hàng</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchaseOrders.length}</div>
            <p className="text-xs text-muted-foreground">
              {purchaseOrders.filter((po) => po.status === "pending").length}{" "}
              chờ xử lý
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="suppliers">Nhà cung cấp</TabsTrigger>
          <TabsTrigger value="orders">Đơn mua hàng</TabsTrigger>
          <TabsTrigger value="payments">Thanh toán</TabsTrigger>
        </TabsList>

        {/* Suppliers Tab */}
        <TabsContent value="suppliers" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">
                  Danh sách nhà cung cấp
                </CardTitle>
                <Button onClick={() => setShowCreateSupplierDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm NCC
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4 mb-6">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm NCC..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="active">Hoạt động</SelectItem>
                    <SelectItem value="inactive">Tạm dừng</SelectItem>
                    <SelectItem value="suspended">Đình chỉ</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Loại hàng hóa" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả loại</SelectItem>
                    <SelectItem value="Thịt & Hải sản">
                      Thịt & Hải sản
                    </SelectItem>
                    <SelectItem value="Rau củ quả">Rau củ quả</SelectItem>
                    <SelectItem value="Gia vị & Nguyên liệu">
                      Gia vị & Nguyên liệu
                    </SelectItem>
                    <SelectItem value="Bánh mì & Ngũ cốc">
                      Bánh mì & Ngũ cốc
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nhà cung cấp</TableHead>
                    <TableHead>Loại</TableHead>
                    <TableHead>Liên hệ</TableHead>
                    <TableHead>Đánh giá</TableHead>
                    <TableHead>Tổng mua</TableHead>
                    <TableHead>Công nợ</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSuppliers.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{supplier.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {supplier.contactPerson}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{supplier.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            <span className="text-sm">{supplier.phone}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            <span className="text-sm">{supplier.email}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {getRatingStars(supplier.rating)}
                          <span className="text-sm">({supplier.rating})</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-green-600">
                        {formatCurrency(supplier.totalPurchases)}
                      </TableCell>
                      <TableCell className="font-medium text-red-600">
                        {formatCurrency(supplier.currentDebt)}
                      </TableCell>
                      <TableCell>{getStatusBadge(supplier.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedSupplier(supplier)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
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

        {/* Purchase Orders Tab */}
        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Đơn mua hàng</CardTitle>
                <Button onClick={() => setShowCreateOrderDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Tạo đơn mua
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mã đơn</TableHead>
                    <TableHead>Nhà cung cấp</TableHead>
                    <TableHead>Ngày đặt</TableHead>
                    <TableHead>Ngày dự kiến</TableHead>
                    <TableHead>Tổng tiền</TableHead>
                    <TableHead>Đã thanh toán</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchaseOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.supplierName}</TableCell>
                      <TableCell>{order.orderDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {order.expectedDate}
                        </div>
                      </TableCell>
                      <TableCell className="font-bold">
                        {formatCurrency(order.totalAmount)}
                      </TableCell>
                      <TableCell className="text-green-600">
                        {formatCurrency(order.paidAmount)}
                      </TableCell>
                      <TableCell>{getStatusBadge(order.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <FileText className="h-4 w-4" />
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

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">
                  Thanh toán nhà cung cấp
                </CardTitle>
                <Button onClick={() => setShowPaymentDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thanh toán
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mã thanh toán</TableHead>
                    <TableHead>Nhà cung cấp</TableHead>
                    <TableHead>Số tiền</TableHead>
                    <TableHead>Ngày thanh toán</TableHead>
                    <TableHead>Phương thức</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => {
                    const supplier = suppliers.find(
                      (s) => s.id === payment.supplierId,
                    );
                    return (
                      <TableRow key={payment.id}>
                        <TableCell className="font-medium">
                          {payment.id}
                        </TableCell>
                        <TableCell>{supplier?.name}</TableCell>
                        <TableCell className="font-bold text-green-600">
                          {formatCurrency(payment.amount)}
                        </TableCell>
                        <TableCell>{payment.paymentDate}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {payment.paymentMethod}
                          </Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(payment.status)}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <FileText className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <SupplierDetailDialog />
      <CreateSupplierDialog />
    </div>
  );
}
