import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Plus, Edit, Trash2 } from "lucide-react";

interface Driver {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  deliveredOrders: number;
}

const mockDrivers: Driver[] = [
  { id: "DR-001", name: "Lê Văn T", phone: "0901111222", vehicle: "Xe máy", deliveredOrders: 24 },
  { id: "DR-002", name: "Phạm Thị L", phone: "0902222333", vehicle: "Xe máy", deliveredOrders: 12 }
];

export default function Drivers() {
  const [drivers, setDrivers] = useState<Driver[]>(mockDrivers);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [editing, setEditing] = useState<Driver | null>(null);
  const [showEdit, setShowEdit] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const addDriver = () => {
    if (!name || !phone) return alert("Vui lòng điền tên và số điện thoại");
    const newDriver: Driver = {
      id: `DR-${String(drivers.length + 1).padStart(3, '0')}`,
      name,
      phone,
      vehicle,
      deliveredOrders: 0
    };
    setDrivers([...drivers, newDriver]);
    setName(""); setPhone(""); setVehicle("");
  };

  const removeDriver = (id: string) => setDrivers(drivers.filter(d => d.id !== id));
  const incrementDelivered = (id: string) => setDrivers(drivers.map(d => d.id === id ? { ...d, deliveredOrders: d.deliveredOrders + 1 } : d));

  const openEdit = (d: Driver) => {
    setEditing(d);
    setShowEdit(true);
    setName(d.name); setPhone(d.phone); setVehicle(d.vehicle);
  };

  const saveEdit = () => {
    if (!editing) return;
    setDrivers(drivers.map(d => d.id === editing.id ? { ...editing, name, phone, vehicle } : d));
    setShowEdit(false);
    setEditing(null);
    setName(""); setPhone(""); setVehicle("");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Quản lý tài xế</h1>
        <div className="flex gap-2">
          <Input placeholder="Tên tài xế" value={name} onChange={(e) => setName(e.target.value)} />
          <Input placeholder="SĐT" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <Input placeholder="Phương tiện" value={vehicle} onChange={(e) => setVehicle(e.target.value)} />
          <Button onClick={addDriver}><Plus className="h-4 w-4 mr-2" />Thêm</Button>

          <Dialog open={showEdit} onOpenChange={setShowEdit}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Chỉnh sửa tài xế</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-2">
                <Input value={name} onChange={(e) => setName(e.target.value)} />
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                <Input value={vehicle} onChange={(e) => setVehicle(e.target.value)} />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => { setShowEdit(false); setEditing(null); }}>Hủy</Button>
                  <Button onClick={saveEdit}>Lưu</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Danh sách tài xế</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tài xế</TableHead>
                <TableHead>Liên hệ</TableHead>
                <TableHead>Phương tiện</TableHead>
                <TableHead>Số đơn giao</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {drivers.map(d => (
                <TableRow key={d.id}>
                  <TableCell>
                    <div className="font-medium">{d.name}</div>
                    <div className="text-sm text-muted-foreground">{d.id}</div>
                  </TableCell>
                  <TableCell>{d.phone}</TableCell>
                  <TableCell>{d.vehicle}</TableCell>
                  <TableCell>{d.deliveredOrders}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => incrementDelivered(d.id)}>
                        +1
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => openEdit(d)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setDeletingId(d.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                          </AlertDialogHeader>
                          <div className="p-4">
                            Bạn có chắc chắn muốn xóa tài xế "{d.name}"?
                          </div>
                          <div className="flex justify-end gap-2 p-4">
                            <AlertDialogCancel>Hủy</AlertDialogCancel>
                            <AlertDialogAction onClick={() => { removeDriver(d.id); setDeletingId(null); }}>
                              Xóa
                            </AlertDialogAction>
                          </div>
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
    </div>
  );
}
