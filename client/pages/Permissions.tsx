import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

const ALL_PERMISSIONS = [
  "orders",
  "products",
  "reports",
  "inventory",
  "users",
  "attendance",
  "drivers",
  "payroll",
];

export default function Permissions() {
  const { user, updatePermissions } = useAuth();
  const [selected, setSelected] = useState<string[]>(user?.permissions || []);

  const toggle = (p: string) => {
    setSelected((s) => (s.includes(p) ? s.filter(x => x !== p) : [...s, p]));
  };

  const save = () => {
    updatePermissions(selected);
    alert('Cập nhật quyền thành công');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Quản lý quyền tài khoản</h1>
        <div className="text-sm text-muted-foreground">Người dùng hiện tại: {user?.name || 'Chưa đăng nhập'}</div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Phân quyền</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {ALL_PERMISSIONS.map((p) => (
              <label key={p} className="flex items-center gap-3">
                <Checkbox checked={selected.includes(p)} onCheckedChange={() => toggle(p)} />
                <div className="capitalize">{p}</div>
              </label>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={save}>Lưu quy���n</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
