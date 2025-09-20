import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar as CalendarIcon,
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  Clock,
  MapPin,
  Star,
  FileText,
  Filter,
  RefreshCw
} from "lucide-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

interface RevenueData {
  date: string;
  revenue: number;
  orders: number;
  avgOrderValue: number;
}

interface BranchReport {
  branchId: string;
  branchName: string;
  revenue: number;
  orders: number;
  growth: number;
  topProducts: string[];
}

interface ProductReport {
  productId: string;
  productName: string;
  category: string;
  quantitySold: number;
  revenue: number;
  profit: number;
  profitMargin: number;
}

interface HourlyReport {
  hour: string;
  orders: number;
  revenue: number;
  avgWaitTime: number;
}

interface CustomerReport {
  segment: string;
  count: number;
  revenue: number;
  avgOrderValue: number;
  retention: number;
}

const mockRevenueData: RevenueData[] = [
  { date: "2024-01-15", revenue: 15420000, orders: 87, avgOrderValue: 177241 },
  { date: "2024-01-16", revenue: 18650000, orders: 102, avgOrderValue: 182843 },
  { date: "2024-01-17", revenue: 14230000, orders: 78, avgOrderValue: 182436 },
  { date: "2024-01-18", revenue: 19780000, orders: 112, avgOrderValue: 176607 },
  { date: "2024-01-19", revenue: 16890000, orders: 95, avgOrderValue: 177789 },
  { date: "2024-01-20", revenue: 21340000, orders: 118, avgOrderValue: 180847 }
];

const mockBranchReports: BranchReport[] = [
  {
    branchId: "BR001",
    branchName: "Chi nhánh Quận 1",
    revenue: 125400000,
    orders: 856,
    growth: 12.5,
    topProducts: ["Bún bò Huế", "Phở bò tái", "Cơm tấm"]
  },
  {
    branchId: "BR002", 
    branchName: "Chi nhánh Quận 3",
    revenue: 98200000,
    orders: 672,
    growth: 8.3,
    topProducts: ["Phở bò tái", "Bún riêu", "Trà đá"]
  },
  {
    branchId: "BR003",
    branchName: "Chi nhánh Bình Th���nh", 
    revenue: 87650000,
    orders: 534,
    growth: -3.2,
    topProducts: ["Cơm tấm", "Bún bò Huế", "Chả giò"]
  },
  {
    branchId: "BR004",
    branchName: "Chi nhánh Thủ Đức",
    revenue: 76320000,
    orders: 445,
    growth: 18.7,
    topProducts: ["Hủ tiếu", "Bánh mì", "Cà phê"]
  }
];

const mockProductReports: ProductReport[] = [
  {
    productId: "P001",
    productName: "Bún bò Huế",
    category: "Bún - Phở",
    quantitySold: 234,
    revenue: 12870000,
    profit: 6435000,
    profitMargin: 50
  },
  {
    productId: "P002",
    productName: "Phở bò tái", 
    category: "Bún - Phở",
    quantitySold: 189,
    revenue: 12285000,
    profit: 5528250,
    profitMargin: 45
  },
  {
    productId: "P003",
    productName: "Cơm tấm sườn nướng",
    category: "Cơm",
    quantitySold: 156,
    revenue: 7020000,
    profit: 2808000,
    profitMargin: 40
  },
  {
    productId: "P004",
    productName: "Trà đá",
    category: "Nước uống", 
    quantitySold: 456,
    revenue: 4560000,
    profit: 3648000,
    profitMargin: 80
  }
];

const mockHourlyReports: HourlyReport[] = [
  { hour: "06:00", orders: 12, revenue: 1440000, avgWaitTime: 8 },
  { hour: "07:00", orders: 28, revenue: 3360000, avgWaitTime: 12 },
  { hour: "08:00", orders: 45, revenue: 5400000, avgWaitTime: 15 },
  { hour: "09:00", orders: 32, revenue: 3840000, avgWaitTime: 10 },
  { hour: "10:00", orders: 38, revenue: 4560000, avgWaitTime: 12 },
  { hour: "11:00", orders: 67, revenue: 8040000, avgWaitTime: 18 },
  { hour: "12:00", orders: 89, revenue: 10680000, avgWaitTime: 22 },
  { hour: "13:00", orders: 124, revenue: 14880000, avgWaitTime: 25 },
  { hour: "14:00", orders: 76, revenue: 9120000, avgWaitTime: 20 },
  { hour: "15:00", orders: 43, revenue: 5160000, avgWaitTime: 15 },
  { hour: "16:00", orders: 52, revenue: 6240000, avgWaitTime: 16 },
  { hour: "17:00", orders: 71, revenue: 8520000, avgWaitTime: 19 },
  { hour: "18:00", orders: 98, revenue: 11760000, avgWaitTime: 23 },
  { hour: "19:00", orders: 87, revenue: 10440000, avgWaitTime: 21 },
  { hour: "20:00", orders: 64, revenue: 7680000, avgWaitTime: 18 },
  { hour: "21:00", orders: 45, revenue: 5400000, avgWaitTime: 14 }
];

const mockCustomerReports: CustomerReport[] = [
  { segment: "Khách hàng VIP", count: 45, revenue: 67500000, avgOrderValue: 300000, retention: 85 },
  { segment: "Khách hàng thường xuyên", count: 128, revenue: 89600000, avgOrderValue: 175000, retention: 72 },
  { segment: "Khách hàng mới", count: 234, revenue: 81900000, avgOrderValue: 87500, retention: 15 },
  { segment: "Khách hàng thỉnh thoảng", count: 89, revenue: 26700000, avgOrderValue: 75000, retention: 45 }
];

export default function Reports() {
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date } | undefined>({
    from: new Date(2024, 0, 15),
    to: new Date(2024, 0, 20)
  });
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [reportType, setReportType] = useState("revenue");
  const [activeTab, setActiveTab] = useState("overview");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: 'VND' 
    }).format(amount);
  };

  const formatPercent = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const exportToExcel = (reportName: string) => {
    alert(`Xuất báo cáo ${reportName} ra Excel thành công!`);
  };

  const totalRevenue = mockRevenueData.reduce((sum, item) => sum + item.revenue, 0);
  const totalOrders = mockRevenueData.reduce((sum, item) => sum + item.orders, 0);
  const avgOrderValue = totalRevenue / totalOrders;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Báo Cáo</h1>
          <p className="text-muted-foreground">
            Báo cáo chi tiết doanh thu và hiệu suất kinh doanh
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Làm mới
          </Button>
          <Button onClick={() => exportToExcel("Tổng hợp")}>
            <Download className="h-4 w-4 mr-2" />
            Xuất Excel
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Bộ lọc báo cáo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="grid gap-2">
              <Label>Khoảng thời gian</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, "dd/MM/yyyy", { locale: vi })} -{" "}
                          {format(dateRange.to, "dd/MM/yyyy", { locale: vi })}
                        </>
                      ) : (
                        format(dateRange.from, "dd/MM/yyyy", { locale: vi })
                      )
                    ) : (
                      <span>Chọn ngày</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={dateRange?.from}
                    selected={dateRange as any}
                    onSelect={(range) => setDateRange(range as { from?: Date; to?: Date })}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="grid gap-2">
              <Label>Chi nhánh</Label>
              <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn chi nhánh" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả chi nhánh</SelectItem>
                  <SelectItem value="BR001">Chi nhánh Quận 1</SelectItem>
                  <SelectItem value="BR002">Chi nhánh Quận 3</SelectItem>
                  <SelectItem value="BR003">Chi nhánh Bình Thạnh</SelectItem>
                  <SelectItem value="BR004">Chi nhánh Thủ Đức</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Loại báo cáo</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn loại báo cáo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="revenue">Doanh thu</SelectItem>
                  <SelectItem value="orders">Đơn hàng</SelectItem>
                  <SelectItem value="products">Sản phẩm</SelectItem>
                  <SelectItem value="customers">Khách hàng</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Định dạng xuất</Label>
              <Select defaultValue="excel">
                <SelectTrigger>
                  <SelectValue placeholder="Chọn định dạng" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng doanh thu</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">
              +12.5% so với kỳ trước
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">T��ng đơn hàng</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              +8.2% so với kỳ trước
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Giá trị TB/đơn</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(avgOrderValue)}</div>
            <p className="text-xs text-muted-foreground">
              +3.8% so với kỳ trước
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tỷ lệ lợi nhuận</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45.2%</div>
            <p className="text-xs text-muted-foreground">
              +2.1% so với kỳ trước
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="branches">Chi nhánh</TabsTrigger>
          <TabsTrigger value="products">Sản phẩm</TabsTrigger>
          <TabsTrigger value="hourly">Theo giờ</TabsTrigger>
          <TabsTrigger value="customers">Khách hàng</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Xu hướng doanh thu</CardTitle>
                <CardDescription>Doanh thu theo ngày trong khoảng thời gian đã chọn</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRevenueData.map((item, index) => {
                    const prevRevenue = index > 0 ? mockRevenueData[index - 1].revenue : item.revenue;
                    const growth = ((item.revenue - prevRevenue) / prevRevenue) * 100;
                    return (
                      <div key={item.date} className="flex justify-between items-center">
                        <div>
                          <div className="font-medium">{item.date}</div>
                          <div className="text-sm text-muted-foreground">{item.orders} đơn hàng</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{formatCurrency(item.revenue)}</div>
                          {index > 0 && (
                            <div className={`text-sm ${growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {growth >= 0 ? '+' : ''}{formatPercent(growth)}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Order Types */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Phân loại đơn hàng</CardTitle>
                <CardDescription>Tỷ lệ đơn hàng online vs offline</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span>Đơn hàng Online</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">342 đơn</div>
                      <div className="text-sm text-muted-foreground">63.2%</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>Đơn hàng Offline</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">200 đơn</div>
                      <div className="text-sm text-muted-foreground">36.8%</div>
                    </div>
                  </div>
                  <div className="pt-4">
                    <div className="text-sm text-muted-foreground mb-2">Doanh thu theo kênh</div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Grab Food</span>
                        <span className="font-medium">{formatCurrency(45600000)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shopee Food</span>
                        <span className="font-medium">{formatCurrency(32400000)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Website</span>
                        <span className="font-medium">{formatCurrency(28900000)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tại quán</span>
                        <span className="font-medium">{formatCurrency(67800000)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Thống kê tổng hợp</CardTitle>
                <Button variant="outline" onClick={() => exportToExcel("Tổng quan")}>
                  <Download className="h-4 w-4 mr-2" />
                  Xuất Excel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">4.2 phút</div>
                  <div className="text-sm text-muted-foreground">Thời gian chuẩn bị TB</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-600">97.3%</div>
                  <div className="text-sm text-muted-foreground">Tỷ lệ đơn hàng thành công</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">4.6/5</div>
                  <div className="text-sm text-muted-foreground">Đánh giá TB khách hàng</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Branches Tab */}
        <TabsContent value="branches" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Báo cáo chi nhánh</CardTitle>
                <Button variant="outline" onClick={() => exportToExcel("Chi nhánh")}>
                  <Download className="h-4 w-4 mr-2" />
                  Xuất Excel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Chi nhánh</TableHead>
                    <TableHead>Doanh thu</TableHead>
                    <TableHead>Đơn hàng</TableHead>
                    <TableHead>Tăng trưởng</TableHead>
                    <TableHead>Món bán chạy</TableHead>
                    <TableHead>Hiệu suất</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockBranchReports.map((branch) => (
                    <TableRow key={branch.branchId}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span className="font-medium">{branch.branchName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-bold">{formatCurrency(branch.revenue)}</TableCell>
                      <TableCell>{branch.orders}</TableCell>
                      <TableCell>
                        <Badge variant={branch.growth >= 0 ? "default" : "destructive"}>
                          {branch.growth >= 0 ? '+' : ''}{formatPercent(branch.growth)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {branch.topProducts.slice(0, 2).map((product, index) => (
                            <div key={index} className="text-sm">{product}</div>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {branch.growth >= 10 ? (
                            <Badge variant="default">Xuất sắc</Badge>
                          ) : branch.growth >= 0 ? (
                            <Badge variant="outline">Tốt</Badge>
                          ) : (
                            <Badge variant="destructive">Cần cải thiện</Badge>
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

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Báo cáo sản phẩm</CardTitle>
                <Button variant="outline" onClick={() => exportToExcel("Sản phẩm")}>
                  <Download className="h-4 w-4 mr-2" />
                  Xuất Excel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sản phẩm</TableHead>
                    <TableHead>Danh mục</TableHead>
                    <TableHead>Số lượng bán</TableHead>
                    <TableHead>Doanh thu</TableHead>
                    <TableHead>Lợi nhuận</TableHead>
                    <TableHead>Tỷ lệ LN</TableHead>
                    <TableHead>Đánh giá</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockProductReports.map((product) => (
                    <TableRow key={product.productId}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Package className="h-4 w-4" />
                          <span className="font-medium">{product.productName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{product.category}</Badge>
                      </TableCell>
                      <TableCell>{product.quantitySold}</TableCell>
                      <TableCell className="font-bold">{formatCurrency(product.revenue)}</TableCell>
                      <TableCell className="text-green-600 font-medium">
                        {formatCurrency(product.profit)}
                      </TableCell>
                      <TableCell>
                        <Badge variant={product.profitMargin >= 50 ? "default" : "outline"}>
                          {formatPercent(product.profitMargin)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {product.quantitySold > 200 ? (
                            <>
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm">Bán chạy</span>
                            </>
                          ) : product.quantitySold > 100 ? (
                            <Badge variant="outline">Tốt</Badge>
                          ) : (
                            <Badge variant="secondary">Bình thường</Badge>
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

        {/* Hourly Tab */}
        <TabsContent value="hourly" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Báo cáo theo giờ</CardTitle>
                <Button variant="outline" onClick={() => exportToExcel("Theo giờ")}>
                  <Download className="h-4 w-4 mr-2" />
                  Xuất Excel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Giờ</TableHead>
                    <TableHead>Đơn hàng</TableHead>
                    <TableHead>Doanh thu</TableHead>
                    <TableHead>Thời gian chờ TB</TableHead>
                    <TableHead>Hiệu suất</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockHourlyReports.map((hour) => (
                    <TableRow key={hour.hour}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span className="font-medium">{hour.hour}</span>
                        </div>
                      </TableCell>
                      <TableCell>{hour.orders}</TableCell>
                      <TableCell className="font-bold">{formatCurrency(hour.revenue)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span>{hour.avgWaitTime} phút</span>
                          {hour.avgWaitTime > 20 && (
                            <Badge variant="destructive" className="text-xs">Chậm</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {hour.orders >= 80 ? (
                          <Badge variant="default">Cao điểm</Badge>
                        ) : hour.orders >= 40 ? (
                          <Badge variant="outline">Bình thường</Badge>
                        ) : (
                          <Badge variant="secondary">Thấp điểm</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customers Tab */}
        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Báo cáo khách hàng</CardTitle>
                <Button variant="outline" onClick={() => exportToExcel("Khách hàng")}>
                  <Download className="h-4 w-4 mr-2" />
                  Xuất Excel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Phân khúc</TableHead>
                    <TableHead>Số lượng</TableHead>
                    <TableHead>Doanh thu</TableHead>
                    <TableHead>Giá trị TB/đơn</TableHead>
                    <TableHead>Tỷ lệ giữ chân</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockCustomerReports.map((segment) => (
                    <TableRow key={segment.segment}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span className="font-medium">{segment.segment}</span>
                        </div>
                      </TableCell>
                      <TableCell>{segment.count}</TableCell>
                      <TableCell className="font-bold">{formatCurrency(segment.revenue)}</TableCell>
                      <TableCell>{formatCurrency(segment.avgOrderValue)}</TableCell>
                      <TableCell>
                        <Badge variant={segment.retention >= 70 ? "default" : "outline"}>
                          {formatPercent(segment.retention)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
