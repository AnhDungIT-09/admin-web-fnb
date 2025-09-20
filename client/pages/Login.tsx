import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const mockUsers = [
  {
    id: "ADMIN-001",
    name: "Quản trị viên",
    email: "admin@restaurant.vn",
    role: "super_admin",
    branch: "Tất cả",
    permissions: ["all"]
  },
  {
    id: "MANAGER-001",
    name: "Nguyễn Thị Mai",
    email: "mai.nt@restaurant.vn",
    role: "manager",
    branch: "Chi nhánh Quận 1",
    permissions: ["orders","products","reports","attendance","drivers","payroll"]
  },
  {
    id: "STAFF-001",
    name: "Tr���n Văn Đức",
    email: "duc.tv@restaurant.vn",
    role: "staff",
    branch: "Chi nhánh Quận 3",
    permissions: ["orders","inventory","attendance","drivers"]
  }
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");

  const handleLogin = () => {
    const user = mockUsers.find(u => u.email === email || u.id === selectedUserId);
    if (!user) {
      alert("Người dùng không hợp lệ");
      return;
    }
    login(user as any);
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Đăng nhập</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div>
              <label className="text-sm">Email</label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com or select mock user below" />
            </div>

            <div>
              <label className="text-sm">Login as (mock)</label>
              <Select onValueChange={(val) => setSelectedUserId(val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn mock user" />
                </SelectTrigger>
                <SelectContent>
                  {mockUsers.map(u => (
                    <SelectItem key={u.id} value={u.id}>{u.name} — {u.role}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end">
              <Button onClick={handleLogin}>Đăng nhập</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
