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
import { Progress } from "@/components/ui/progress";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Warehouse,
  Package,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Truck,
  FileText,
  Download,
  Upload,
  Calendar,
  MapPin,
} from "lucide-react";

interface Material {
  id: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  minThreshold: number;
  maxThreshold: number;
  unitPrice: number;
  lastUpdated: string;
  supplier: string;
  location: string;
  expiryDate?: string;
}

interface StockMovement {
  id: string;
  materialId: string;
  materialName: string;
  type: "import" | "export" | "transfer" | "adjustment";
  quantity: number;
  fromLocation?: string;
  toLocation?: string;
  reason: string;
  createdBy: string;
  createdAt: string;
  status: "pending" | "approved" | "completed" | "cancelled";
}

interface StockRequest {
  id: string;
  fromBranch: string;
  toBranch: string;
  requestedBy: string;
  requestDate: string;
  expectedDate: string;
  status: "pending" | "approved" | "shipped" | "received" | "cancelled";
  items: RequestItem[];
  notes?: string;
}

interface RequestItem {
  materialId: string;
  materialName: string;
  requestedQuantity: number;
  approvedQuantity?: number;
  unit: string;
}

interface StockAlert {
  id: string;
  materialId: string;
  materialName: string;
  currentStock: number;
  minThreshold: number;
  location: string;
  severity: "low" | "critical" | "expired";
  createdAt: string;
}

import { mockMaterials } from "@/data/materials";

const mockStockMovements: StockMovement[] = [
  {
    id: "MOV-001",
    materialId: "MAT-001",
    materialName: "Thịt bò",
    type: "import",
    quantity: 50,
    toLocation: "Kho tổng",
    reason: "Nhập hàng từ nhà cung cấp",
    createdBy: "Nguyễn Văn A",
    createdAt: "2024-01-20 14:30",
    status: "completed",
  },
  {
    id: "MOV-002",
    materialId: "MAT-002",
    materialName: "Bún tươi",
    type: "transfer",
    quantity: 10,
    fromLocation: "Kho tổng",
    toLocation: "Chi nhánh Q1",
    reason: "Chuyển kho theo yêu cầu",
    createdBy: "Trần Thị B",
    createdAt: "2024-01-20 13:45",
    status: "completed",
  },
  {
    id: "MOV-003",
    materialId: "MAT-004",
    materialName: "Nước mắm",
    type: "export",
    quantity: 3,
    fromLocation: "Chi nhánh Q3",
    reason: "Sử dụng cho sản xuất",
    createdBy: "Lê Văn C",
    createdAt: "2024-01-20 11:30",
    status: "completed",
  },
];

const mockStockRequests: StockRequest[] = [
  {
    id: "REQ-001",
    fromBranch: "Chi nhánh Quận 1",
    toBranch: "Kho tổng",
    requestedBy: "Nguyễn Thị Mai",
    requestDate: "2024-01-20",
    expectedDate: "2024-01-22",
    status: "pending",
    items: [
      {
        materialId: "MAT-001",
        materialName: "Thịt bò",
        requestedQuantity: 20,
        unit: "kg",
      },
      {
        materialId: "MAT-003",
        materialName: "Rau xanh",
        requestedQuantity: 15,
        unit: "kg",
      },
    ],
    notes: "Cần gấp cho đơn hàng cuối tuần",
  },
  {
    id: "REQ-002",
    fromBranch: "Chi nhánh Quận 3",
    toBranch: "Kho tổng",
    requestedBy: "Trần Văn Đức",
    requestDate: "2024-01-19",
    expectedDate: "2024-01-21",
    status: "approved",
    items: [
      {
        materialId: "MAT-004",
        materialName: "Nước mắm",
        requestedQuantity: 10,
        approvedQuantity: 8,
        unit: "lít",
      },
    ],
  },
];

const mockStockAlerts: StockAlert[] = [
  {
    id: "ALERT-001",
    materialId: "MAT-002",
    materialName: "Bún tươi",
    currentStock: 8,
    minThreshold: 15,
    location: "Chi nhánh Q1",
    severity: "low",
    createdAt: "2024-01-20 13:45",
  },
  {
    id: "ALERT-002",
    materialId: "MAT-004",
    materialName: "Nước mắm",
    currentStock: 2,
    minThreshold: 5,
    location: "Chi nhánh Q3",
    severity: "critical",
    createdAt: "2024-01-20 11:30",
  },
];

export default function Inventory() {
  const [materials, setMaterials] = useState<Material[]>(mockMaterials);
  const [stockMovements, setStockMovements] =
    useState<StockMovement[]>(mockStockMovements);
  const [stockRequests, setStockRequests] =
    useState<StockRequest[]>(mockStockRequests);
  const [stockAlerts, setStockAlerts] = useState<StockAlert[]>(mockStockAlerts);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("materials");

  const [showCreateMaterialDialog, setShowCreateMaterialDialog] =
    useState(false);
  const [showCreateMovementDialog, setShowCreateMovementDialog] =
    useState(false);
  const [showCreateRequestDialog, setShowCreateRequestDialog] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(
    null,
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const getStockStatus = (material: Material) => {
    if (material.currentStock <= material.minThreshold) {
      return { status: "low", label: "Sắp hết", color: "destructive" };
    } else if (material.currentStock >= material.maxThreshold) {
      return { status: "high", label: "Dư thừa", color: "secondary" };
    }
    return { status: "normal", label: "Bình thường", color: "default" };
  };

  const getStockPercentage = (material: Material) => {
    return Math.min((material.currentStock / material.maxThreshold) * 100, 100);
  };

  const filteredMaterials = materials.filter((material) => {
    return (
      (searchTerm === "" ||
        material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.supplier.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (categoryFilter === "all" || material.category === categoryFilter) &&
      (locationFilter === "all" || material.location === locationFilter)
    );
  });

  const lowStockCount = materials.filter(
    (m) => m.currentStock <= m.minThreshold,
  ).length;
  const totalValue = materials.reduce(
    (sum, m) => sum + m.currentStock * m.unitPrice,
    0,
  );

  const MaterialDetailDialog = () =>
    selectedMaterial && (
      <Dialog
        open={!!selectedMaterial}
        onOpenChange={(open) => {
          if (!open) setSelectedMaterial(null);
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Chi tiết nguyên liệu: {selectedMaterial.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin cơ bản</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Danh mục:</strong> {selectedMaterial.category}
                  </div>
                  <div>
                    <strong>Đơn vị tính:</strong> {selectedMaterial.unit}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Vị trí:</strong> {selectedMaterial.location}
                  </div>
                  <div>
                    <strong>Nhà cung cấp:</strong> {selectedMaterial.supplier}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Giá đơn vị:</strong>{" "}
                    {formatCurrency(selectedMaterial.unitPrice)}
                  </div>
                  <div>
                    <strong>Cập nhật cuối:</strong>{" "}
                    {selectedMaterial.lastUpdated}
                  </div>
                </div>
                {selectedMaterial.expiryDate && (
                  <div>
                    <strong>Hạn sử dụng:</strong> {selectedMaterial.expiryDate}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin tồn kho</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Tồn kho hiện tại:</span>
                    <span className="text-2xl font-bold">
                      {selectedMaterial.currentStock} {selectedMaterial.unit}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tối thiểu: {selectedMaterial.minThreshold}</span>
                      <span>Tối đa: {selectedMaterial.maxThreshold}</span>
                    </div>
                    <Progress
                      value={getStockPercentage(selectedMaterial)}
                      className="h-2"
                    />
                  </div>
                  <div className="text-center">
                    <Badge
                      variant={getStockStatus(selectedMaterial).color as any}
                    >
                      {getStockStatus(selectedMaterial).label}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button variant="outline">
                <Edit className="h-4 w-4 mr-2" />
                Chỉnh sửa
              </Button>
              <Button onClick={() => setSelectedMaterial(null)}>Đóng</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );

  const CreateMaterialDialog = () => (
    <Dialog
      open={showCreateMaterialDialog}
      onOpenChange={setShowCreateMaterialDialog}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm nguyên liệu mới</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="materialName">Tên nguyên liệu</Label>
              <Input id="materialName" placeholder="Nhập tên nguyên liệu" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="category">Danh mục</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="meat">Thịt</SelectItem>
                  <SelectItem value="vegetables">Rau củ</SelectItem>
                  <SelectItem value="spices">Gia vị</SelectItem>
                  <SelectItem value="grains">Bánh mì & Bún</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="unit">Đơn vị tính</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn đơn vị" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">kg</SelectItem>
                  <SelectItem value="lit">lít</SelectItem>
                  <SelectItem value="piece">cái</SelectItem>
                  <SelectItem value="box">hộp</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="minThreshold">Tồn kho tối thiểu</Label>
              <Input id="minThreshold" type="number" placeholder="0" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="maxThreshold">Tồn kho tối đa</Label>
              <Input id="maxThreshold" type="number" placeholder="0" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="unitPrice">Giá đơn vị</Label>
              <Input id="unitPrice" type="number" placeholder="0" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="location">Vị trí kho</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn vị trí" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="main">Kho tổng</SelectItem>
                  <SelectItem value="branch1">Chi nhánh Q1</SelectItem>
                  <SelectItem value="branch3">Chi nhánh Q3</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => setShowCreateMaterialDialog(false)}
          >
            Hủy
          </Button>
          <Button onClick={() => setShowCreateMaterialDialog(false)}>
            Thêm nguyên liệu
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const getMovementTypeIcon = (type: string) => {
    switch (type) {
      case "import":
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "export":
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      case "transfer":
        return <Truck className="h-4 w-4 text-blue-600" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary">Chờ duyệt</Badge>;
      case "approved":
        return <Badge variant="default">Đã duyệt</Badge>;
      case "completed":
        return <Badge variant="default">Hoàn thành</Badge>;
      case "shipped":
        return <Badge variant="default">Đang giao</Badge>;
      case "received":
        return <Badge variant="default">Đã nhận</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Đã hủy</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quản Lý Kho</h1>
          <p className="text-muted-foreground">
            Quản lý nhập xuất tồn kho và nguyên vật liệu
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tổng nguyên liệu
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{materials.length}</div>
            <p className="text-xs text-muted-foreground">Trong kho</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sắp hết hàng</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {lowStockCount}
            </div>
            <p className="text-xs text-muted-foreground">Cần nhập thêm</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Giá trị kho</CardTitle>
            <Warehouse className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalValue)}
            </div>
            <p className="text-xs text-muted-foreground">Tổng giá trị</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cảnh báo</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stockAlerts.length}</div>
            <p className="text-xs text-muted-foreground">Cần xử lý</p>
          </CardContent>
        </Card>
      </div>

      {/* Stock Alerts */}
      {stockAlerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-red-600">
              Cảnh báo tồn kho
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stockAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center justify-between p-3 border rounded-lg bg-red-50"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <div>
                      <div className="font-medium">{alert.materialName}</div>
                      <div className="text-sm text-muted-foreground">
                        {alert.location} - Còn {alert.currentStock} (tối thiểu{" "}
                        {alert.minThreshold})
                      </div>
                    </div>
                  </div>
                  <Badge variant="destructive">
                    {alert.severity === "critical" ? "Khẩn cấp" : "Thấp"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="materials">Nguyên liệu</TabsTrigger>
          <TabsTrigger value="movements">Xuất nhập kho</TabsTrigger>
          <TabsTrigger value="requests">Yêu cầu NVL</TabsTrigger>
          <TabsTrigger value="reports">Báo cáo</TabsTrigger>
        </TabsList>

        {/* Materials Tab */}
        <TabsContent value="materials" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Danh sách nguyên liệu</CardTitle>
                <Button onClick={() => setShowCreateMaterialDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm nguyên liệu
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4 mb-6">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm nguyên liệu..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select
                  value={categoryFilter}
                  onValueChange={setCategoryFilter}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Danh mục" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả danh mục</SelectItem>
                    <SelectItem value="Thịt">Thịt</SelectItem>
                    <SelectItem value="Rau củ">Rau củ</SelectItem>
                    <SelectItem value="Gia vị">Gia vị</SelectItem>
                    <SelectItem value="Bánh mì & Bún">Bánh mì & Bún</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={locationFilter}
                  onValueChange={setLocationFilter}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Vị trí" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả vị trí</SelectItem>
                    <SelectItem value="Kho tổng">Kho tổng</SelectItem>
                    <SelectItem value="Chi nhánh Q1">Chi nhánh Q1</SelectItem>
                    <SelectItem value="Chi nhánh Q3">Chi nhánh Q3</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nguyên liệu</TableHead>
                    <TableHead>Danh mục</TableHead>
                    <TableHead>Tồn kho</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Vị trí</TableHead>
                    <TableHead>Giá trị</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMaterials.map((material) => {
                    const status = getStockStatus(material);
                    return (
                      <TableRow key={material.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{material.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {material.supplier}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{material.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">
                              {material.currentStock} {material.unit}
                            </div>
                            <Progress
                              value={getStockPercentage(material)}
                              className="h-1 w-16"
                            />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={status.color as any}>
                            {status.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {material.location}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">
                          {formatCurrency(
                            material.currentStock * material.unitPrice,
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedMaterial(material)}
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
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Stock Movements Tab */}
        <TabsContent value="movements" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Lịch sử xuất nhập kho</CardTitle>
                <Button onClick={() => setShowCreateMovementDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Tạo phiếu xuất nhập
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Loại</TableHead>
                    <TableHead>Nguyên liệu</TableHead>
                    <TableHead>Số lượng</TableHead>
                    <TableHead>Từ/Đến</TableHead>
                    <TableHead>Lý do</TableHead>
                    <TableHead>Người tạo</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stockMovements.map((movement) => (
                    <TableRow key={movement.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getMovementTypeIcon(movement.type)}
                          <span className="capitalize">
                            {movement.type === "import" && "Nhập kho"}
                            {movement.type === "export" && "Xuất kho"}
                            {movement.type === "transfer" && "Chuyển kho"}
                            {movement.type === "adjustment" && "Điều chỉnh"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {movement.materialName}
                      </TableCell>
                      <TableCell>{movement.quantity}</TableCell>
                      <TableCell>
                        {movement.fromLocation &&
                          `${movement.fromLocation} ��� `}
                        {movement.toLocation}
                      </TableCell>
                      <TableCell>{movement.reason}</TableCell>
                      <TableCell>{movement.createdBy}</TableCell>
                      <TableCell>{getStatusBadge(movement.status)}</TableCell>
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
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Stock Requests Tab */}
        <TabsContent value="requests" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">
                  Yêu cầu nguyên vật liệu
                </CardTitle>
                <Button onClick={() => setShowCreateRequestDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Tạo yêu cầu
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mã yêu cầu</TableHead>
                    <TableHead>Chi nhánh yêu cầu</TableHead>
                    <TableHead>Ngày yêu cầu</TableHead>
                    <TableHead>Ngày cần</TableHead>
                    <TableHead>Số mặt hàng</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stockRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">
                        {request.id}
                      </TableCell>
                      <TableCell>{request.fromBranch}</TableCell>
                      <TableCell>{request.requestDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {request.expectedDate}
                        </div>
                      </TableCell>
                      <TableCell>{request.items.length} mặt hàng</TableCell>
                      <TableCell>{getStatusBadge(request.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {request.status === "pending" && (
                            <Button variant="ghost" size="sm">
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          )}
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

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Báo cáo tồn kho</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Xuất báo cáo tồn kho hiện tại
                </Button>
                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Báo cáo nguyên liệu sắp hết
                </Button>
                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Báo cáo giá trị kho
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Báo cáo xuất nhập</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Lịch sử xuất nhập kho
                </Button>
                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Báo cáo chuyển kho
                </Button>
                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Thống kê tiêu thụ NVL
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <MaterialDetailDialog />
      <CreateMaterialDialog />
    </div>
  );
}
