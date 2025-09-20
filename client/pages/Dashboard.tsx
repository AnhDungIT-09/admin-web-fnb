import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  ShoppingCart, 
  Package, 
  Users, 
  TrendingUp, 
  Clock,
  MapPin,
  FileText,
  Download
} from "lucide-react";

interface RevenueData {
  period: string;
  revenue: number;
  orders: number;
  growth: number;
}

interface BranchData {
  name: string;
  revenue: number;
  orders: number;
  growth: number;
}

export default function Dashboard() {
  const [timeFilter, setTimeFilter] = useState("week");

  // Mock data - in real app this would come from API
  const revenueData: RevenueData[] = [
    { period: "Hôm nay", revenue: 15420000, orders: 87, growth: 12 },
    { period: "Tuần này", revenue: 89340000, orders: 542, growth: 8 },
    { period: "Tháng này", revenue: 324580000, orders: 2156, growth: 15 }
  ];

  const branchData: BranchData[] = [
    { name: "Chi nhánh Quận 1", revenue: 125400000, orders: 856, growth: 12 },
    { name: "Chi nhánh Quận 3", revenue: 98200000, orders: 672, growth: 8 },
    { name: "Chi nhánh Bình Thạnh", revenue: 87650000, orders: 534, growth: -3 },
    { name: "Chi nhánh Thủ Đức", revenue: 76320000, orders: 445, growth: 18 }
  ];

  const topProducts = [
    { name: "Bún bò Huế", sold: 234, revenue: 28080000 },
    { name: "Phở bò tái", sold: 189, revenue: 22680000 },
    { name: "Bún riêu", sold: 156, revenue: 18720000 },
    { name: "Hủ tiếu Nam Vang", sold: 143, revenue: 17160000 },
    { name: "Cơm tấm", sold: 128, revenue: 15360000 }
  ];

  const peakHours = [
    { time: "11:00-12:00", orders: 89, revenue: 10680000 },
    { time: "12:00-13:00", orders: 124, revenue: 14880000 },
    { time: "18:00-19:00", orders: 98, revenue: 11760000 },
    { time: "19:00-20:00", orders: 87, revenue: 10440000 }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: 'VND' 
    }).format(amount);
  };

  const exportToExcel = () => {
    // Mock export function
    alert("Xuất báo cáo Excel thành công!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Tổng Quan</h1>
          <p className="text-muted-foreground">
            Theo dõi doanh thu và hiệu suất kinh doanh
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeFilter} onValueChange={setTimeFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Theo ngày</SelectItem>
              <SelectItem value="week">Theo tuần</SelectItem>
              <SelectItem value="month">Theo tháng</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={exportToExcel} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Xuất Excel
          </Button>
        </div>
      </div>

      {/* Revenue Overview Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {revenueData.map((data, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{data.period}</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(data.revenue)}</div>
              <div className="flex items-center space-x-2">
                <p className="text-xs text-muted-foreground">
                  {data.orders} đơn hàng
                </p>
                <Badge variant={data.growth > 0 ? "default" : "destructive"}>
                  {data.growth > 0 ? '+' : ''}{data.growth}%
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Branch Revenue */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Doanh Thu Theo Chi Nhánh
            </CardTitle>
            <CardDescription>Hiệu suất kinh doanh các chi nhánh</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {branchData.map((branch, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{branch.name}</p>
                    <p className="text-sm text-muted-foreground">{branch.orders} đơn</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatCurrency(branch.revenue)}</p>
                    <Badge variant={branch.growth >= 0 ? "default" : "destructive"} className="text-xs">
                      {branch.growth > 0 ? '+' : ''}{branch.growth}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Món Ăn Bán Chạy
            </CardTitle>
            <CardDescription>Top 5 sản phẩm có doanh thu cao nhất</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">Đã bán: {product.sold}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatCurrency(product.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Peak Hours */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Khung Giờ Vàng
            </CardTitle>
            <CardDescription>Thời gian có doanh thu cao nhất</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{hour.time}</p>
                    <p className="text-sm text-muted-foreground">{hour.orders} đơn hàng</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatCurrency(hour.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Order Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Thống Kê Đơn Hàng
            </CardTitle>
            <CardDescription>Phân loại đơn hàng theo kênh bán</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Đơn hàng Online</p>
                  <p className="text-sm text-muted-foreground">Grab, Shopee, Website</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">342 đơn</p>
                  <p className="text-sm text-muted-foreground">63% tổng đơn</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Đơn hàng Offline</p>
                  <p className="text-sm text-muted-foreground">Tại quán, điện thoại</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">200 đơn</p>
                  <p className="text-sm text-muted-foreground">37% tổng đơn</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Báo Cáo Chi Tiết
          </CardTitle>
          <CardDescription>Xuất báo cáo theo thời gian và loại</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <Button variant="outline" onClick={exportToExcel}>
              <FileText className="h-4 w-4 mr-2" />
              Báo cáo doanh thu
            </Button>
            <Button variant="outline" onClick={exportToExcel}>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Báo cáo đơn hàng
            </Button>
            <Button variant="outline" onClick={exportToExcel}>
              <Package className="h-4 w-4 mr-2" />
              Báo cáo sản phẩm
            </Button>
            <Button variant="outline" onClick={exportToExcel}>
              <Users className="h-4 w-4 mr-2" />
              Báo cáo nhân viên
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
