import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface EmployeeSalary {
  id: string;
  name: string;
  branch: string;
  baseSalary: number;
  bonus: number;
  penalty?: number;
  status?: "draft" | "approved" | "paid";
}

const mockSalaries: EmployeeSalary[] = [
  { id: "EMP-001", name: "Nguyễn Văn A", branch: "Quận 1", baseSalary: 7000000, bonus: 500000, penalty: 0, status: 'approved' },
  { id: "EMP-002", name: "Trần Thị B", branch: "Quận 3", baseSalary: 6500000, bonus: 200000, penalty: 0, status: 'draft' }
];

const formatCurrency = (amount: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

export default function Payroll() {
  const [salaries, setSalaries] = useState<EmployeeSalary[]>(mockSalaries);

  const updateBonus = (id: string, bonus: number) => setSalaries(prev => prev.map(s => s.id === id ? { ...s, bonus } : s));
  const updatePenalty = (id: string, penalty: number) => setSalaries(prev => prev.map(s => s.id === id ? { ...s, penalty } : s));

  const approve = (id: string) => setSalaries(prev => prev.map(s => s.id === id ? { ...s, status: 'approved' } : s));
  const markPaid = (id: string) => setSalaries(prev => prev.map(s => s.id === id ? { ...s, status: 'paid' } : s));

  const totalPayout = salaries.reduce((sum, s) => sum + s.baseSalary + (s.bonus || 0) - (s.penalty || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Quản lý lương & thưởng</h1>
        <div>
          <div className="text-sm text-muted-foreground">Tổng chi trả: {formatCurrency(totalPayout)}</div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bảng lương</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nhân viên</TableHead>
                <TableHead>Chi nhánh</TableHead>
                <TableHead>Lương cơ bản</TableHead>
                <TableHead>Thưởng</TableHead>
                <TableHead>Phạt</TableHead>
                <TableHead>Tổng</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {salaries.map(s => (
                <TableRow key={s.id}>
                  <TableCell>
                    <div className="font-medium">{s.name}</div>
                    <div className="text-sm text-muted-foreground">{s.id}</div>
                  </TableCell>
                  <TableCell>{s.branch}</TableCell>
                  <TableCell>{formatCurrency(s.baseSalary)}</TableCell>
                  <TableCell><Input type="number" value={s.bonus} onChange={(e) => updateBonus(s.id, Number(e.target.value))} /></TableCell>
                  <TableCell><Input type="number" value={s.penalty || 0} onChange={(e) => updatePenalty(s.id, Number(e.target.value))} /></TableCell>
                  <TableCell>{formatCurrency(s.baseSalary + (s.bonus || 0) - (s.penalty || 0))}</TableCell>
                  <TableCell>{s.status || 'draft'}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {s.status !== 'approved' && <Button size="sm" onClick={() => approve(s.id)}>Duyệt</Button>}
                      {s.status === 'approved' && <Button size="sm" onClick={() => markPaid(s.id)}>Thanh toán</Button>}
                      <Button size="sm" onClick={() => alert(`Chi trả cho ${s.name}: ${formatCurrency(s.baseSalary + (s.bonus || 0) - (s.penalty || 0))}`)}>Xử lý</Button>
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
