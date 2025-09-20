import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Phone, MapPin, Plus, Edit, Trash2 } from "lucide-react";

interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  manager: string;
  status: "active" | "inactive";
}

const mockBranches: Branch[] = [
  { id: "BR001", name: "Chi nhánh Quận 1", address: "123 Nguyễn Huệ, Q1", phone: "028 1234 5678", manager: "Nguyễn Văn A", status: "active" },
  { id: "BR002", name: "Chi nhánh Quận 3", address: "456 Lê Lợi, Q3", phone: "028 2345 6789", manager: "Trần Thị B", status: "active" }
];

export default function Settings() {
  // General
  const [restaurantName, setRestaurantName] = useState("QuanLy Pro Restaurant");
  const [businessType, setBusinessType] = useState("restaurant");
  const [restaurantDescription, setRestaurantDescription] = useState("Hệ thống quản lý nhà hàng chuyên nghiệp");

  // Branches
  const [branches, setBranches] = useState<Branch[]>(mockBranches);
  const [showBranchDialog, setShowBranchDialog] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);
  const [branchForm, setBranchForm] = useState<Partial<Branch>>({ name: "", address: "", phone: "", manager: "" });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [branchToDelete, setBranchToDelete] = useState<Branch | null>(null);

  const openAddBranch = () => {
    setEditingBranch(null);
    setBranchForm({ name: "", address: "", phone: "", manager: "" });
    setShowBranchDialog(true);
  };

  const openEditBranch = (b: Branch) => {
    setEditingBranch(b);
    setBranchForm({ ...b });
    setShowBranchDialog(true);
  };

  const saveBranch = () => {
    if (!branchForm.name) return alert("Tên chi nhánh là bắt buộc");
    if (editingBranch) {
      setBranches(prev => prev.map(x => x.id === editingBranch.id ? { ...x, ...(branchForm as Branch) } : x));
    } else {
      const id = `BR${String(branches.length + 1).padStart(3, "0")}`;
      const nb: Branch = { id, name: String(branchForm.name), address: String(branchForm.address || ""), phone: String(branchForm.phone || ""), manager: String(branchForm.manager || ""), status: "active" };
      setBranches(prev => [...prev, nb]);
    }
    setShowBranchDialog(false);
  };

  const confirmDeleteBranch = () => {
    if (!branchToDelete) return;
    setBranches(prev => prev.filter(b => b.id !== branchToDelete.id));
    setBranchToDelete(null);
    setShowDeleteConfirm(false);
  };

  const toggleBranchStatus = (id: string) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, status: b.status === "active" ? "inactive" : "active" } : b));
  };

  // Security - change password (dummy)
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const changePassword = () => {
    if (!currentPassword || !newPassword) return alert("Vui lòng điền đầy đủ thông tin");
    if (newPassword !== confirmPassword) return alert("Mật khẩu xác nhận không khớp");
    alert("Đổi mật khẩu thành công");
    setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Cài Đặt Hệ Thống</h1>
          <p className="text-muted-foreground">Cấu hình hệ thống cơ bản</p>
        </div>
        <div>
          <Button onClick={() => alert('Lưu thay đổi')}>Lưu thay đổi</Button>
        </div>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="general">Chung</TabsTrigger>
          <TabsTrigger value="branches">Chi nhánh</TabsTrigger>
          <TabsTrigger value="security">Bảo mật</TabsTrigger>
        </TabsList>

        {/* General */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Thông tin nhà hàng</CardTitle>
              <CardDescription>Chỉ chứa thông tin cơ bản của nhà hàng</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Tên nhà hàng</Label>
                  <Input value={restaurantName} onChange={(e) => setRestaurantName(e.target.value)} />
                </div>
                <div>
                  <Label>Loại hình kinh doanh</Label>
                  <select className="w-full rounded border p-2" value={businessType} onChange={(e) => setBusinessType(e.target.value)}>
                    <option value="restaurant">Nhà hàng</option>
                    <option value="cafe">Quán cà phê</option>
                    <option value="fastfood">Fastfood</option>
                    <option value="delivery">Giao hàng</option>
                  </select>
                </div>
              </div>
              <div>
                <Label>Mô tả</Label>
                <Textarea value={restaurantDescription} onChange={(e) => setRestaurantDescription(e.target.value)} rows={4} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Branches */}
        <TabsContent value="branches" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center w-full">
                <div>
                  <CardTitle>Quản lý chi nhánh</CardTitle>
                  <CardDescription>Thêm, sửa, xóa chi nhánh (xóa có xác nhận)</CardDescription>
                </div>
                <Button onClick={openAddBranch}><Plus className="mr-2" />Thêm chi nhánh</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {branches.map(b => (
                  <Card key={b.id} className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{b.name}</h3>
                          <Badge variant={b.status === 'active' ? 'default' : 'secondary'}>{b.status === 'active' ? 'Hoạt động' : 'Tạm dừng'}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{b.address}</p>
                        <div className="flex items-center gap-4 text-sm mt-2">
                          <div className="flex items-center gap-1"><Phone className="h-3 w-3" />{b.phone}</div>
                          <div>Quản lý: {b.manager}</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" onClick={() => openEditBranch(b)}><Edit className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="sm" onClick={() => toggleBranchStatus(b.id)}>{b.status === 'active' ? 'Tạm dừng' : 'Kích hoạt'}</Button>
                        <Button variant="destructive" size="sm" onClick={() => { setBranchToDelete(b); setShowDeleteConfirm(true); }}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Branch Dialog */}
          <Dialog open={showBranchDialog} onOpenChange={setShowBranchDialog}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>{editingBranch ? 'Chỉnh sửa chi nhánh' : 'Thêm chi nhánh'}</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3 py-2">
                <div>
                  <Label>Tên chi nhánh</Label>
                  <Input value={branchForm.name || ''} onChange={(e) => setBranchForm(prev => ({ ...prev, name: e.target.value }))} />
                </div>
                <div>
                  <Label>Địa chỉ</Label>
                  <Input value={branchForm.address || ''} onChange={(e) => setBranchForm(prev => ({ ...prev, address: e.target.value }))} />
                </div>
                <div>
                  <Label>Điện thoại</Label>
                  <Input value={branchForm.phone || ''} onChange={(e) => setBranchForm(prev => ({ ...prev, phone: e.target.value }))} />
                </div>
                <div>
                  <Label>Quản lý</Label>
                  <Input value={branchForm.manager || ''} onChange={(e) => setBranchForm(prev => ({ ...prev, manager: e.target.value }))} />
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <Button variant="outline" onClick={() => setShowBranchDialog(false)}>Hủy</Button>
                <Button onClick={saveBranch}>Lưu</Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Delete confirm */}
          <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Xác nhận xóa</DialogTitle>
              </DialogHeader>
              <div>
                <p>Bạn có chắc muốn xóa chi nhánh <strong>{branchToDelete?.name}</strong> không?</p>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={() => { setShowDeleteConfirm(false); setBranchToDelete(null); }}>Hủy</Button>
                <Button variant="destructive" onClick={confirmDeleteBranch}>Xóa</Button>
              </div>
            </DialogContent>
          </Dialog>

        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Thay đổi mật khẩu</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Mật khẩu hiện tại</Label>
                <Input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
              </div>
              <div>
                <Label>Mật khẩu mới</Label>
                <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              </div>
              <div>
                <Label>Xác nhận mật khẩu</Label>
                <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </div>
              <div className="flex justify-end"><Button onClick={changePassword}>Đổi mật khẩu</Button></div>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
