import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, Radio } from "@/components/ui/radio";

interface Voucher {
  id: string;
  code: string;
  type: "percent" | "amount";
  value: number;
  expiry?: string;
  active: boolean;
  inWheel?: boolean;
  probability?: number; // 0-100 percent chance in wheel
}

const mockVouchers: Voucher[] = [
  { id: "V-001", code: "WELCOME10", type: "percent", value: 10, expiry: "2025-12-31", active: true, inWheel: true, probability: 20 },
  { id: "V-002", code: "FREESHIP", type: "amount", value: 20000, expiry: "2025-06-30", active: true, inWheel: false, probability: 0 },
  { id: "V-003", code: "HALF", type: "percent", value: 50, expiry: "2024-12-31", active: false, inWheel: false, probability: 0 },
];

export default function Vouchers() {
  const [vouchers, setVouchers] = useState<Voucher[]>(mockVouchers);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editing, setEditing] = useState<Voucher | null>(null);

  const [form, setForm] = useState<Partial<Voucher>>({ code: "", type: "percent", value: 0, expiry: "", active: true, probability: 0 });

  const openCreate = () => {
    setForm({ code: "", type: "percent", value: 0, expiry: "", active: true });
    setShowCreate(true);
  };

  const createVoucher = () => {
    if (!form.code) return alert("Mã voucher là bắt buộc");
    const id = `V-${String(vouchers.length + 1).padStart(3, "0")}`;
    const v: Voucher = { id, code: String(form.code), type: (form.type as any) || "percent", value: Number(form.value) || 0, expiry: form.expiry, active: !!form.active, inWheel: !!form.inWheel, probability: Number(form.probability) || 0 };
    setVouchers(prev => [...prev, v]);
    setShowCreate(false);
  };

  const openEdit = (v: Voucher) => {
    setEditing(v);
    setForm({ ...v });
    setShowEdit(true);
  };

  const saveEdit = () => {
    if (!editing) return;
    const updated: Voucher = { ...editing, code: String(form.code), type: (form.type as any) || "percent", value: Number(form.value) || 0, expiry: form.expiry, active: !!form.active, inWheel: !!form.inWheel, probability: Number(form.probability) || 0 };
    setVouchers(prev => prev.map(x => x.id === updated.id ? updated : x));
    setEditing(null);
    setShowEdit(false);
  };

  const remove = (id: string) => {
    if (!confirm("Xác nhận xóa voucher?")) return;
    setVouchers(prev => prev.filter(v => v.id !== id));
  };

  // Wheel selection: which vouchers appear in the wheel
  const toggleInWheel = (id: string, val: boolean) => {
    setVouchers(prev => prev.map(v => v.id === id ? { ...v, inWheel: val } : v));
  };

  // Select featured voucher for wheel (single)
  const [featuredId, setFeaturedId] = useState<string | null>(vouchers.find(v => v.inWheel) ? vouchers.find(v => v.inWheel)!.id : null);

  const setFeatured = (id: string) => {
    setFeaturedId(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Quản lý Voucher & Vòng quay may mắn</h1>
          <p className="text-muted-foreground">Tạo, sửa, xóa voucher và chọn voucher cho vòng quay may mắn</p>
        </div>
        <div>
          <Button onClick={openCreate}>Tạo voucher mới</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Danh sách Voucher</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Id</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Giá trị</TableHead>
                <TableHead>Tỷ lệ</TableHead>
                <TableHead>HSD</TableHead>
                <TableHead>Active</TableHead>
                <TableHead>Trong vòng quay</TableHead>
                <TableHead>Hành động</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vouchers.map(v => (
                <TableRow key={v.id}>
                  <TableCell>{v.id}</TableCell>
                  <TableCell>{v.code}</TableCell>
                  <TableCell>{v.type === 'percent' ? `${v.value}%` : new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(v.value)}</TableCell>
                  <TableCell>{v.probability != null ? `${v.probability}%` : '-'}</TableCell>
                  <TableCell>{v.expiry || '-'}</TableCell>
                  <TableCell>{v.active ? 'Có' : 'Không'}</TableCell>
                  <TableCell>
                    <label className="flex items-center gap-2">
                      <Checkbox checked={!!v.inWheel} onCheckedChange={(c) => toggleInWheel(v.id, !!c)} />
                    </label>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" onClick={() => openEdit(v)}>Sửa</Button>
                      <Button variant="destructive" onClick={() => remove(v.id)}>Xóa</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vòng quay may mắn</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-3 text-sm text-muted-foreground">Chọn voucher sẽ xuất hiện trong vòng quay. Chọn 1 voucher làm "nổi bật".</p>
          <div className="grid gap-2">
            {vouchers.map(v => (
              <div key={v.id} className="flex items-center justify-between border rounded p-2">
                <div>
                  <div className="font-medium">{v.code} {v.active ? <span className="text-sm text-muted-foreground">({v.type==='percent'?`${v.value}%`:`${v.value}đ`})</span> : <span className="text-sm text-destructive"> (inactive)</span>}</div>
                  <div className="text-xs text-muted-foreground">HSD: {v.expiry || '-'}</div>
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <Checkbox checked={!!v.inWheel} onCheckedChange={(c) => toggleInWheel(v.id, !!c)} />
                    <span className="text-sm">Hiển thị trong vòng quay</span>
                  </label>

                  <div className="flex items-center gap-2">
                    <Label className="text-sm">Tỷ lệ trúng (%)</Label>
                    <Input type="number" min={0} max={100} value={String(v.probability ?? 0)} onChange={(e) => {
                      const val = Math.max(0, Math.min(100, Number(e.target.value) || 0));
                      setVouchers(prev => prev.map(x => x.id === v.id ? { ...x, probability: val } : x));
                    }} className="w-24" />
                  </div>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="featured" checked={featuredId===v.id} onChange={() => setFeatured(v.id)} />
                    <span className="text-sm">Nổi bật</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Create Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Tạo voucher</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div>
              <Label>Code</Label>
              <Input value={form.code || ''} onChange={(e) => setForm(prev => ({ ...prev, code: e.target.value }))} />
            </div>
            <div>
              <Label>Loại</Label>
              <select className="w-full rounded border p-2" value={form.type} onChange={(e) => setForm(prev => ({ ...prev, type: e.target.value as any }))}>
                <option value="percent">Phần trăm</option>
                <option value="amount">Số tiền</option>
              </select>
            </div>
            <div>
              <Label>Giá trị</Label>
              <Input type="number" value={String(form.value || 0)} onChange={(e) => setForm(prev => ({ ...prev, value: Number(e.target.value) }))} />
            </div>
            <div>
              <Label>Tỷ lệ trúng (%)</Label>
              <Input type="number" min={0} max={100} value={String(form.probability ?? 0)} onChange={(e) => setForm(prev => ({ ...prev, probability: Math.max(0, Math.min(100, Number(e.target.value) || 0)) }))} />
            </div>
            <div>
              <Label>HSD</Label>
              <Input type="date" value={form.expiry || ''} onChange={(e) => setForm(prev => ({ ...prev, expiry: e.target.value }))} />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox checked={!!form.active} onCheckedChange={(c) => setForm(prev => ({ ...prev, active: !!c }))} />
              <span>Kích hoạt</span>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <Button variant="outline" onClick={() => setShowCreate(false)}>Hủy</Button>
            <Button onClick={createVoucher}>Tạo</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa voucher</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div>
              <Label>Code</Label>
              <Input value={form.code || ''} onChange={(e) => setForm(prev => ({ ...prev, code: e.target.value }))} />
            </div>
            <div>
              <Label>Loại</Label>
              <select className="w-full rounded border p-2" value={form.type} onChange={(e) => setForm(prev => ({ ...prev, type: e.target.value as any }))}>
                <option value="percent">Phần trăm</option>
                <option value="amount">Số tiền</option>
              </select>
            </div>
            <div>
              <Label>Giá trị</Label>
              <Input type="number" value={String(form.value || 0)} onChange={(e) => setForm(prev => ({ ...prev, value: Number(e.target.value) }))} />
            </div>
            <div>
              <Label>Tỷ lệ trúng (%)</Label>
              <Input type="number" min={0} max={100} value={String(form.probability ?? 0)} onChange={(e) => setForm(prev => ({ ...prev, probability: Math.max(0, Math.min(100, Number(e.target.value) || 0)) }))} />
            </div>
            <div>
              <Label>HSD</Label>
              <Input type="date" value={form.expiry || ''} onChange={(e) => setForm(prev => ({ ...prev, expiry: e.target.value }))} />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox checked={!!form.active} onCheckedChange={(c) => setForm(prev => ({ ...prev, active: !!c }))} />
              <span>Kích hoạt</span>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox checked={!!form.inWheel} onCheckedChange={(c) => setForm(prev => ({ ...prev, inWheel: !!c }))} />
              <span>Hiển thị trong vòng quay</span>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <Button variant="outline" onClick={() => { setShowEdit(false); setEditing(null); }}>Hủy</Button>
            <Button onClick={saveEdit}>Lưu</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
