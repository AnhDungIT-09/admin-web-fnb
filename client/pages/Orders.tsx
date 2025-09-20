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
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Printer,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  Phone,
  MapPin,
  Calendar,
} from "lucide-react";

const moneyFormat = (amount: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    amount,
  );

interface OrderItem {
  id: string;
  productName: string;
  quantity: number;
  price: number;
  size: string;
  toppings: string[];
}

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  total: number;
  status:
    | "pending"
    | "confirmed"
    | "preparing"
    | "shipping"
    | "completed"
    | "cancelled";
  type: "online" | "offline";
  branch: string;
  createdAt: string;
  estimatedTime?: string;
  notes?: string;
}

const mockOrders: Order[] = [
  {
    id: "ORD-2024-0001",
    customerName: "Nguyễn Văn An",
    customerPhone: "0901234567",
    customerAddress: "123 Nguyễn Huệ, Q1, TP.HCM",
    items: [
      {
        id: "1",
        productName: "Bún bò Huế",
        quantity: 2,
        price: 55000,
        size: "Lớn",
        toppings: ["Chả cua", "Thịt bò"],
      },
      {
        id: "2",
        productName: "Trà đá",
        quantity: 2,
        price: 10000,
        size: "Vừa",
        toppings: [],
      },
    ],
    total: 130000,
    status: "preparing",
    type: "online",
    branch: "Chi nhánh Quận 1",
    createdAt: "2024-01-15 14:30",
    estimatedTime: "30 phút",
    notes: "Không cay",
  },
  {
    id: "ORD-2024-0002",
    customerName: "Trần Thị Bình",
    customerPhone: "0912345678",
    customerAddress: "456 Lê Lợi, Q3, TP.HCM",
    items: [
      {
        id: "3",
        productName: "Phở bò tái",
        quantity: 1,
        price: 65000,
        size: "Lớn",
        toppings: ["Thịt bò"],
      },
      {
        id: "4",
        productName: "Chả giò",
        quantity: 3,
        price: 15000,
        size: "",
        toppings: [],
      },
    ],
    total: 110000,
    status: "shipping",
    type: "online",
    branch: "Chi nhánh Quận 3",
    createdAt: "2024-01-15 15:45",
    estimatedTime: "45 phút",
  },
  {
    id: "ORD-2024-0003",
    customerName: "Lê Văn Cường",
    customerPhone: "0923456789",
    customerAddress: "Tại quán",
    items: [
      {
        id: "5",
        productName: "Cơm tấm",
        quantity: 1,
        price: 45000,
        size: "",
        toppings: ["Sườn nướng", "Chả"],
      },
      {
        id: "6",
        productName: "Nước cam",
        quantity: 1,
        price: 25000,
        size: "Lớn",
        toppings: [],
      },
    ],
    total: 70000,
    status: "completed",
    type: "offline",
    branch: "Chi nhánh Quận 1",
    createdAt: "2024-01-15 12:15",
  },
];

const statusConfig = {
  pending: { label: "Chờ xác nhận", color: "secondary", icon: Clock },
  confirmed: { label: "Đã xác nhận", color: "default", icon: CheckCircle },
  preparing: { label: "Đang chuẩn bị", color: "default", icon: Clock },
  shipping: { label: "Đang giao", color: "default", icon: Truck },
  completed: { label: "Hoàn thành", color: "default", icon: CheckCircle },
  cancelled: { label: "Đã hủy", color: "destructive", icon: XCircle },
};

interface CreateOrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  newOrder: any;
  setNewOrder: (val: any) => void;
  availableProducts: any[];
  selectedProductForAdd: any;
  setSelectedProductForAdd: (p: any) => void;
  productQuantity: number;
  setProductQuantity: (n: number) => void;
  selectedSize: string;
  setSelectedSize: (s: string) => void;
  selectedToppings: string[];
  setSelectedToppings: (t: string[]) => void;
  addProductToOrder: () => void;
  removeItemFromOrder: (id: string) => void;
  calculateOrderTotal: () => number;
  createOrder: () => void;
}

function CreateOrderDialogComponent({
  open,
  onOpenChange,
  newOrder,
  setNewOrder,
  availableProducts,
  selectedProductForAdd,
  setSelectedProductForAdd,
  productQuantity,
  setProductQuantity,
  selectedSize,
  setSelectedSize,
  selectedToppings,
  setSelectedToppings,
  addProductToOrder,
  removeItemFromOrder,
  calculateOrderTotal,
  createOrder,
}: CreateOrderDialogProps) {
  const fmt = (n: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(n);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tạo đơn hàng mới</DialogTitle>
          <DialogDescription>
            Nhập thông tin khách hàng và chọn sản phẩm
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Thông tin khách hàng</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="customerName">Tên khách hàng</Label>
                    <Input
                      id="customerName"
                      placeholder="Nhập tên khách hàng"
                      value={newOrder.customerName}
                      onChange={(e) =>
                        setNewOrder((prev) => ({
                          ...prev,
                          customerName: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="customerPhone">Số điện thoại</Label>
                    <Input
                      id="customerPhone"
                      placeholder="Nhập số điện thoại"
                      value={newOrder.customerPhone}
                      onChange={(e) =>
                        setNewOrder((prev) => ({
                          ...prev,
                          customerPhone: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="customerAddress">Địa chỉ</Label>
                  <Input
                    id="customerAddress"
                    placeholder="Nhập địa chỉ giao hàng"
                    value={newOrder.customerAddress}
                    onChange={(e) =>
                      setNewOrder((prev) => ({
                        ...prev,
                        customerAddress: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Loại đơn hàng</Label>
                    <Select
                      value={newOrder.type}
                      onValueChange={(value: "online" | "offline") =>
                        setNewOrder((prev) => ({ ...prev, type: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn loại đơn hàng" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="online">Online</SelectItem>
                        <SelectItem value="offline">Offline</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Chi nhánh</Label>
                    <Select
                      value={newOrder.branch}
                      onValueChange={(value) =>
                        setNewOrder((prev) => ({ ...prev, branch: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn chi nhánh" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Chi nhánh Quận 1">
                          Chi nhánh Quận 1
                        </SelectItem>
                        <SelectItem value="Chi nhánh Quận 3">
                          Chi nhánh Quận 3
                        </SelectItem>
                        <SelectItem value="Chi nhánh Quận 7">
                          Chi nhánh Quận 7
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Ghi chú</Label>
                  <Input
                    placeholder="Ghi chú đặc biệt (không cay, ít đường...)"
                    value={newOrder.notes}
                    onChange={(e) =>
                      setNewOrder((prev) => ({
                        ...prev,
                        notes: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Chọn sản phẩm</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Sản phẩm</Label>
                    <Select
                      value={selectedProductForAdd?.id || ""}
                      onValueChange={(value) => {
                        const product = availableProducts.find(
                          (p) => p.id === value,
                        );
                        setSelectedProductForAdd(product);
                        setSelectedSize("");
                        setSelectedToppings([]);
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn sản phẩm" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableProducts.map((product) => (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name} - {moneyFormat(product.price)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Số lượng</Label>
                    <Input
                      type="number"
                      min="1"
                      value={productQuantity}
                      onChange={(e) =>
                        setProductQuantity(parseInt(e.target.value) || 1)
                      }
                    />
                  </div>
                </div>

                {selectedProductForAdd && (
                  <>
                    <div className="grid gap-2">
                      <Label>Size</Label>
                      <div className="flex gap-2">
                        {selectedProductForAdd.sizes.map((size: string) => (
                          <Button
                            key={size}
                            variant={
                              selectedSize === size ? "default" : "outline"
                            }
                            size="sm"
                            onClick={() => setSelectedSize(size)}
                          >
                            {size}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {selectedProductForAdd.toppings.length > 0 && (
                      <div className="grid gap-2">
                        <Label>Topping (mỗi loại +5,000đ)</Label>
                        <div className="flex flex-wrap gap-2">
                          {selectedProductForAdd.toppings.map(
                            (topping: string) => (
                              <Button
                                key={topping}
                                variant={
                                  selectedToppings.includes(topping)
                                    ? "default"
                                    : "outline"
                                }
                                size="sm"
                                onClick={() => {
                                  if (selectedToppings.includes(topping)) {
                                    setSelectedToppings((prev) =>
                                      prev.filter((t) => t !== topping),
                                    );
                                  } else {
                                    setSelectedToppings((prev) => [
                                      ...prev,
                                      topping,
                                    ]);
                                  }
                                }}
                              >
                                {topping}
                              </Button>
                            ),
                          )}
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={addProductToOrder}
                      disabled={!selectedSize}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Thêm vào đơn hàng
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          {newOrder.items.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sản phẩm đã chọn</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {newOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 border rounded"
                    >
                      <div>
                        <div className="font-medium">{item.productName}</div>
                        <div className="text-sm text-muted-foreground">
                          Size: {item.size} • SL: {item.quantity}
                          {item.toppings.length > 0 &&
                            ` • Topping: ${item.toppings.join(", ")}`}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {moneyFormat(item.price * item.quantity)}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItemFromOrder(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 border-t font-bold">
                    <span>Tổng cộng:</span>
                    <span>{moneyFormat(calculateOrderTotal())}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Hủy
          </Button>
          <Button onClick={createOrder}>Tạo đơn hàng</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [branchFilter, setBranchFilter] = useState("all");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const getStatusBadge = (status: Order["status"]) => {
    const config = statusConfig[status];
    const IconComponent = config.icon;
    return (
      <Badge variant={config.color as any} className="flex items-center gap-1">
        <IconComponent className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  const filteredOrders = orders.filter((order) => {
    return (
      (searchTerm === "" ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerPhone.includes(searchTerm)) &&
      (statusFilter === "all" || order.status === statusFilter) &&
      (typeFilter === "all" || order.type === typeFilter) &&
      (branchFilter === "all" || order.branch === branchFilter)
    );
  });

  const updateOrderStatus = (orderId: string, newStatus: Order["status"]) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order,
      ),
    );
  };

  const deleteOrder = (orderId: string) => {
    setOrders(orders.filter((order) => order.id !== orderId));
  };

  const editOrder = (order: Order) => {
    setEditingOrder(order);
    setNewOrder({
      customerName: order.customerName,
      customerPhone: order.customerPhone,
      customerAddress: order.customerAddress,
      type: order.type,
      branch: order.branch,
      notes: order.notes || "",
      items: order.items,
    });
    setShowEditDialog(true);
  };

  const updateOrder = () => {
    if (
      !editingOrder ||
      !newOrder.customerName ||
      !newOrder.customerPhone ||
      newOrder.items.length === 0
    ) {
      alert("Vui lòng điền đầy đủ thông tin và chọn ít nhất một sản phẩm!");
      return;
    }

    const updatedOrder: Order = {
      ...editingOrder,
      customerName: newOrder.customerName,
      customerPhone: newOrder.customerPhone,
      customerAddress: newOrder.customerAddress,
      type: newOrder.type,
      branch: newOrder.branch,
      notes: newOrder.notes,
      items: newOrder.items,
      total: calculateOrderTotal(),
    };

    setOrders(
      orders.map((order) =>
        order.id === editingOrder.id ? updatedOrder : order,
      ),
    );
    setShowEditDialog(false);
    setEditingOrder(null);

    // Reset form
    setNewOrder({
      customerName: "",
      customerPhone: "",
      customerAddress: "",
      type: "online",
      branch: "",
      notes: "",
      items: [],
    });
  };

  const printOrder = (order: Order) => {
    alert(`In hóa đơn cho đơn hàng ${order.id}`);
  };

  // Mock products data for selection
  const availableProducts = [
    {
      id: "P001",
      name: "Bún bò Huế",
      price: 55000,
      sizes: ["Nhỏ", "Vừa", "Lớn"],
      toppings: ["Chả cua", "Thịt bò", "Huyết"],
    },
    {
      id: "P002",
      name: "Phở bò tái",
      price: 65000,
      sizes: ["Nhỏ", "Vừa", "Lớn"],
      toppings: ["Thịt bò", "Gân", "Sách"],
    },
    {
      id: "P003",
      name: "Cơm tấm",
      price: 45000,
      sizes: ["Vừa", "Lớn"],
      toppings: ["Sườn nướng", "Chả", "Bi"],
    },
    {
      id: "P004",
      name: "Trà đá",
      price: 10000,
      sizes: ["Vừa", "Lớn"],
      toppings: [],
    },
    {
      id: "P005",
      name: "Nước cam",
      price: 25000,
      sizes: ["Vừa", "Lớn"],
      toppings: [],
    },
  ];

  const [newOrder, setNewOrder] = useState({
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    type: "online" as "online" | "offline",
    branch: "",
    notes: "",
    items: [] as OrderItem[],
  });

  const [selectedProductForAdd, setSelectedProductForAdd] = useState<any>(null);
  const [productQuantity, setProductQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);

  const addProductToOrder = () => {
    if (!selectedProductForAdd || !selectedSize) return;

    const sizeMultiplier =
      selectedSize === "Nhỏ" ? 0.8 : selectedSize === "Lớn" ? 1.3 : 1;
    const toppingPrice = selectedToppings.length * 5000; // 5k per topping
    const itemPrice = Math.round(
      selectedProductForAdd.price * sizeMultiplier + toppingPrice,
    );

    const newItem: OrderItem = {
      id: Date.now().toString(),
      productName: selectedProductForAdd.name,
      quantity: productQuantity,
      price: itemPrice,
      size: selectedSize,
      toppings: selectedToppings,
    };

    setNewOrder((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }));

    // Reset selection
    setSelectedProductForAdd(null);
    setProductQuantity(1);
    setSelectedSize("");
    setSelectedToppings([]);
  };

  const removeItemFromOrder = (itemId: string) => {
    setNewOrder((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== itemId),
    }));
  };

  const calculateOrderTotal = () => {
    return newOrder.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  };

  const createOrder = () => {
    if (
      !newOrder.customerName ||
      !newOrder.customerPhone ||
      newOrder.items.length === 0
    ) {
      alert("Vui lòng điền đầy đủ thông tin và chọn ít nhất một sản phẩm!");
      return;
    }

    const order: Order = {
      id: `ORD-2024-${String(orders.length + 1).padStart(4, "0")}`,
      customerName: newOrder.customerName,
      customerPhone: newOrder.customerPhone,
      customerAddress: newOrder.customerAddress,
      items: newOrder.items,
      total: calculateOrderTotal(),
      status: "pending",
      type: newOrder.type,
      branch: newOrder.branch || "Chi nhánh Quận 1",
      createdAt: new Date().toLocaleString("vi-VN"),
      estimatedTime: "30 phút",
      notes: newOrder.notes,
    };

    setOrders([order, ...orders]);
    setShowCreateDialog(false);

    // Reset form
    setNewOrder({
      customerName: "",
      customerPhone: "",
      customerAddress: "",
      type: "online",
      branch: "",
      notes: "",
      items: [],
    });
  };

  const CreateOrderDialog = () => (
    <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tạo đơn hàng mới</DialogTitle>
          <DialogDescription>
            Nhập thông tin khách hàng và chọn sản phẩm
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Thông tin khách hàng</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="customerName">Tên khách hàng</Label>
                    <Input
                      id="customerName"
                      placeholder="Nhập tên khách hàng"
                      value={newOrder.customerName}
                      onChange={(e) =>
                        setNewOrder((prev) => ({
                          ...prev,
                          customerName: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="customerPhone">Số điện thoại</Label>
                    <Input
                      id="customerPhone"
                      placeholder="Nhập số điện thoại"
                      value={newOrder.customerPhone}
                      onChange={(e) =>
                        setNewOrder((prev) => ({
                          ...prev,
                          customerPhone: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="customerAddress">Địa chỉ</Label>
                  <Input
                    id="customerAddress"
                    placeholder="Nhập địa chỉ giao hàng"
                    value={newOrder.customerAddress}
                    onChange={(e) =>
                      setNewOrder((prev) => ({
                        ...prev,
                        customerAddress: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Loại đơn hàng</Label>
                    <Select
                      value={newOrder.type}
                      onValueChange={(value: "online" | "offline") =>
                        setNewOrder((prev) => ({ ...prev, type: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn loại đơn hàng" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="online">Online</SelectItem>
                        <SelectItem value="offline">Offline</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Chi nhánh</Label>
                    <Select
                      value={newOrder.branch}
                      onValueChange={(value) =>
                        setNewOrder((prev) => ({ ...prev, branch: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Ch��n chi nhánh" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Chi nhánh Quận 1">
                          Chi nhánh Quận 1
                        </SelectItem>
                        <SelectItem value="Chi nhánh Quận 3">
                          Chi nhánh Quận 3
                        </SelectItem>
                        <SelectItem value="Chi nhánh Quận 7">
                          Chi nhánh Quận 7
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Ghi chú</Label>
                  <Input
                    placeholder="Ghi chú đặc biệt (không cay, ít đường...)"
                    value={newOrder.notes}
                    onChange={(e) =>
                      setNewOrder((prev) => ({
                        ...prev,
                        notes: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Chọn sản phẩm</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Sản phẩm</Label>
                    <Select
                      value={selectedProductForAdd?.id || ""}
                      onValueChange={(value) => {
                        const product = availableProducts.find(
                          (p) => p.id === value,
                        );
                        setSelectedProductForAdd(product);
                        setSelectedSize("");
                        setSelectedToppings([]);
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn sản phẩm" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableProducts.map((product) => (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name} - {moneyFormat(product.price)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>Số lượng</Label>
                    <Input
                      type="number"
                      min="1"
                      value={productQuantity}
                      onChange={(e) =>
                        setProductQuantity(parseInt(e.target.value) || 1)
                      }
                    />
                  </div>
                </div>

                {selectedProductForAdd && (
                  <>
                    <div className="grid gap-2">
                      <Label>Size</Label>
                      <div className="flex gap-2">
                        {selectedProductForAdd.sizes.map((size: string) => (
                          <Button
                            key={size}
                            variant={
                              selectedSize === size ? "default" : "outline"
                            }
                            size="sm"
                            onClick={() => setSelectedSize(size)}
                          >
                            {size}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {selectedProductForAdd.toppings.length > 0 && (
                      <div className="grid gap-2">
                        <Label>Topping (mỗi loại +5,000đ)</Label>
                        <div className="flex flex-wrap gap-2">
                          {selectedProductForAdd.toppings.map(
                            (topping: string) => (
                              <Button
                                key={topping}
                                variant={
                                  selectedToppings.includes(topping)
                                    ? "default"
                                    : "outline"
                                }
                                size="sm"
                                onClick={() => {
                                  if (selectedToppings.includes(topping)) {
                                    setSelectedToppings((prev) =>
                                      prev.filter((t) => t !== topping),
                                    );
                                  } else {
                                    setSelectedToppings((prev) => [
                                      ...prev,
                                      topping,
                                    ]);
                                  }
                                }}
                              >
                                {topping}
                              </Button>
                            ),
                          )}
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={addProductToOrder}
                      disabled={!selectedSize}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Thêm vào đơn hàng
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          {newOrder.items.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sản phẩm đã chọn</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {newOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 border rounded"
                    >
                      <div>
                        <div className="font-medium">{item.productName}</div>
                        <div className="text-sm text-muted-foreground">
                          Size: {item.size} • SL: {item.quantity}
                          {item.toppings.length > 0 &&
                            ` • Topping: ${item.toppings.join(", ")}`}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {moneyFormat(item.price * item.quantity)}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItemFromOrder(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 border-t font-bold">
                    <span>Tổng cộng:</span>
                    <span>{moneyFormat(calculateOrderTotal())}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
            Hủy
          </Button>
          <Button onClick={createOrder}>Tạo đơn hàng</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const OrderDetailDialog = () =>
    selectedOrder && (
      <Dialog
        open={!!selectedOrder}
        onOpenChange={(open) => {
          if (!open) setSelectedOrder(null);
        }}
      >
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              Chi tiết đơn hàng {selectedOrder.id}
              <div className="flex gap-2">
                {getStatusBadge(selectedOrder.status)}
                <Badge
                  variant={
                    selectedOrder.type === "online" ? "default" : "secondary"
                  }
                >
                  {selectedOrder.type === "online" ? "Online" : "Offline"}
                </Badge>
              </div>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Customer Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin khách hàng</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <strong>Tên:</strong> {selectedOrder.customerName}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {selectedOrder.customerPhone}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {selectedOrder.customerAddress}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {selectedOrder.createdAt}
                </div>
              </CardContent>
            </Card>

            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Chi tiết món ăn</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Món ăn</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Topping</TableHead>
                      <TableHead>SL</TableHead>
                      <TableHead>Đơn giá</TableHead>
                      <TableHead>Thành tiền</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedOrder.items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.productName}</TableCell>
                        <TableCell>{item.size || "-"}</TableCell>
                        <TableCell>{item.toppings.join(", ") || "-"}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>{moneyFormat(item.price)}</TableCell>
                        <TableCell>
                          {moneyFormat(item.price * item.quantity)}
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell colSpan={5} className="text-right font-bold">
                        Tổng cộng:
                      </TableCell>
                      <TableCell className="font-bold">
                        {moneyFormat(selectedOrder.total)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Status Update */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Cập nhật trạng thái</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(statusConfig).map(([status, config]) => (
                    <Button
                      key={status}
                      variant={
                        selectedOrder.status === status ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => {
                        updateOrderStatus(
                          selectedOrder.id,
                          status as Order["status"],
                        );
                        setSelectedOrder({
                          ...selectedOrder,
                          status: status as Order["status"],
                        });
                      }}
                    >
                      <config.icon className="h-4 w-4 mr-2" />
                      {config.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => printOrder(selectedOrder)}
              >
                <Printer className="h-4 w-4 mr-2" />
                In hóa đơn
              </Button>
              <Button onClick={() => setSelectedOrder(null)}>Đóng</Button>
            </div>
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
            Quản Lý Đơn Hàng
          </h1>
          <p className="text-muted-foreground">
            Quản lý toàn bộ đơn hàng từ tạo mới đến hoàn thành
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Tạo đơn hàng
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng đơn hàng</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.length}</div>
            <p className="text-xs text-muted-foreground">+12% so với hôm qua</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chờ xử lý</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {orders.filter((o) => o.status === "pending").length}
            </div>
            <p className="text-xs text-muted-foreground">Cần xử lý ngay</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đang giao</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {orders.filter((o) => o.status === "shipping").length}
            </div>
            <p className="text-xs text-muted-foreground">Đang trên đường</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hoàn thành</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {orders.filter((o) => o.status === "completed").length}
            </div>
            <p className="text-xs text-muted-foreground">Hôm nay</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Tìm kiếm và lọc</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm đơn hàng, tên KH, SĐT..."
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
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                <SelectItem value="pending">Chờ xác nhận</SelectItem>
                <SelectItem value="confirmed">Đã xác nhận</SelectItem>
                <SelectItem value="preparing">Đang chuẩn bị</SelectItem>
                <SelectItem value="shipping">Đang giao</SelectItem>
                <SelectItem value="completed">Hoàn thành</SelectItem>
                <SelectItem value="cancelled">Đã hủy</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Loại đơn hàng" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả loại</SelectItem>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
            <Select value={branchFilter} onValueChange={setBranchFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Chi nhánh" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả chi nhánh</SelectItem>
                <SelectItem value="Chi nhánh Quận 1">
                  Chi nhánh Quận 1
                </SelectItem>
                <SelectItem value="Chi nhánh Quận 3">
                  Chi nhánh Quận 3
                </SelectItem>
                <SelectItem value="Chi nhánh Quận 7">
                  Chi nhánh Quận 7
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Danh sách đơn hàng</CardTitle>
          <CardDescription>
            Tìm thấy {filteredOrders.length} đơn hàng
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã đơn hàng</TableHead>
                <TableHead>Khách hàng</TableHead>
                <TableHead>T��ng tiền</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Loại</TableHead>
                <TableHead>Chi nhánh</TableHead>
                <TableHead>Thời gian</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{order.customerName}</div>
                      <div className="text-sm text-muted-foreground">
                        {order.customerPhone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-bold">
                    {moneyFormat(order.total)}
                  </TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.type === "online" ? "default" : "secondary"
                      }
                    >
                      {order.type === "online" ? "Online" : "Offline"}
                    </Badge>
                  </TableCell>
                  <TableCell>{order.branch}</TableCell>
                  <TableCell>{order.createdAt}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => editOrder(order)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => printOrder(order)}
                      >
                        <Printer className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                            <AlertDialogDescription>
                              Bạn có chắc chắn muốn xóa đơn hàng {order.id}?
                              Hành động này không thể hoàn tác.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Hủy</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => deleteOrder(order.id)}
                            >
                              Xóa
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialogs */}
      <CreateOrderDialogComponent
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        newOrder={newOrder}
        setNewOrder={setNewOrder}
        availableProducts={availableProducts}
        selectedProductForAdd={selectedProductForAdd}
        setSelectedProductForAdd={setSelectedProductForAdd}
        productQuantity={productQuantity}
        setProductQuantity={setProductQuantity}
        selectedSize={selectedSize}
        setSelectedSize={setSelectedSize}
        selectedToppings={selectedToppings}
        setSelectedToppings={setSelectedToppings}
        addProductToOrder={addProductToOrder}
        removeItemFromOrder={removeItemFromOrder}
        calculateOrderTotal={calculateOrderTotal}
        createOrder={createOrder}
      />

      {/* Edit Order Dialog - Reuse CreateOrderDialog structure */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa đơn hàng {editingOrder?.id}</DialogTitle>
            <DialogDescription>Cập nhật thông tin đơn hàng</DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin khách hàng</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="editCustomerName">Tên khách hàng</Label>
                      <Input
                        id="editCustomerName"
                        value={newOrder.customerName}
                        onChange={(e) =>
                          setNewOrder((prev) => ({
                            ...prev,
                            customerName: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="editCustomerPhone">Số điện thoại</Label>
                      <Input
                        id="editCustomerPhone"
                        value={newOrder.customerPhone}
                        onChange={(e) =>
                          setNewOrder((prev) => ({
                            ...prev,
                            customerPhone: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="editCustomerAddress">Địa chỉ</Label>
                    <Input
                      id="editCustomerAddress"
                      value={newOrder.customerAddress}
                      onChange={(e) =>
                        setNewOrder((prev) => ({
                          ...prev,
                          customerAddress: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label>Loại đơn hàng</Label>
                      <Select
                        value={newOrder.type}
                        onValueChange={(value: "online" | "offline") =>
                          setNewOrder((prev) => ({ ...prev, type: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="online">Online</SelectItem>
                          <SelectItem value="offline">Offline</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Chi nhánh</Label>
                      <Select
                        value={newOrder.branch}
                        onValueChange={(value) =>
                          setNewOrder((prev) => ({ ...prev, branch: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Chi nhánh Quận 1">
                            Chi nhánh Quận 1
                          </SelectItem>
                          <SelectItem value="Chi nhánh Quận 3">
                            Chi nhánh Quận 3
                          </SelectItem>
                          <SelectItem value="Chi nhánh Quận 7">
                            Chi nhánh Quận 7
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label>Ghi chú</Label>
                    <Input
                      value={newOrder.notes}
                      onChange={(e) =>
                        setNewOrder((prev) => ({
                          ...prev,
                          notes: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Product Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thêm sản phẩm</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label>Sản phẩm</Label>
                      <Select
                        value={selectedProductForAdd?.id || ""}
                        onValueChange={(value) => {
                          const product = availableProducts.find(
                            (p) => p.id === value,
                          );
                          setSelectedProductForAdd(product);
                          setSelectedSize("");
                          setSelectedToppings([]);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn sản phẩm" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableProducts.map((product) => (
                            <SelectItem key={product.id} value={product.id}>
                              {product.name} - {moneyFormat(product.price)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Số lượng</Label>
                      <Input
                        type="number"
                        min="1"
                        value={productQuantity}
                        onChange={(e) =>
                          setProductQuantity(parseInt(e.target.value) || 1)
                        }
                      />
                    </div>
                  </div>

                  {selectedProductForAdd && (
                    <>
                      <div className="grid gap-2">
                        <Label>Size</Label>
                        <div className="flex gap-2">
                          {selectedProductForAdd.sizes.map((size: string) => (
                            <Button
                              key={size}
                              variant={
                                selectedSize === size ? "default" : "outline"
                              }
                              size="sm"
                              onClick={() => setSelectedSize(size)}
                            >
                              {size}
                            </Button>
                          ))}
                        </div>
                      </div>

                      {selectedProductForAdd.toppings.length > 0 && (
                        <div className="grid gap-2">
                          <Label>Topping (mỗi loại +5,000đ)</Label>
                          <div className="flex flex-wrap gap-2">
                            {selectedProductForAdd.toppings.map(
                              (topping: string) => (
                                <Button
                                  key={topping}
                                  variant={
                                    selectedToppings.includes(topping)
                                      ? "default"
                                      : "outline"
                                  }
                                  size="sm"
                                  onClick={() => {
                                    if (selectedToppings.includes(topping)) {
                                      setSelectedToppings((prev) =>
                                        prev.filter((t) => t !== topping),
                                      );
                                    } else {
                                      setSelectedToppings((prev) => [
                                        ...prev,
                                        topping,
                                      ]);
                                    }
                                  }}
                                >
                                  {topping}
                                </Button>
                              ),
                            )}
                          </div>
                        </div>
                      )}

                      <Button
                        onClick={addProductToOrder}
                        disabled={!selectedSize}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Thêm vào đơn hàng
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Order Items */}
            {newOrder.items.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Sản phẩm trong đơn hàng
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {newOrder.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 border rounded"
                      >
                        <div>
                          <div className="font-medium">{item.productName}</div>
                          <div className="text-sm text-muted-foreground">
                            Size: {item.size} • SL: {item.quantity}
                            {item.toppings.length > 0 &&
                              ` • Topping: ${item.toppings.join(", ")}`}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {moneyFormat(item.price * item.quantity)}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItemFromOrder(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-between items-center pt-2 border-t font-bold">
                      <span>Tổng cộng:</span>
                      <span>{moneyFormat(calculateOrderTotal())}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Hủy
            </Button>
            <Button onClick={updateOrder}>Cập nhật đơn hàng</Button>
          </div>
        </DialogContent>
      </Dialog>

      <OrderDetailDialog />
    </div>
  );
}
