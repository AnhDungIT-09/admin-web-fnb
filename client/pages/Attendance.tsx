import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";

interface Employee {
  id: string;
  name: string;
  branch: string;
  position: string;
}

interface Timesheet {
  id: string;
  employeeId: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
}

const mockEmployees: Employee[] = [
  { id: "EMP-001", name: "Nguyễn Văn A", branch: "Quận 1", position: "Nhân viên" },
  { id: "EMP-002", name: "Trần Thị B", branch: "Quận 3", position: "Nhân viên" }
];

export default function Attendance() {
  const [employees] = useState<Employee[]>(mockEmployees);
  const [timesheets, setTimesheets] = useState<Timesheet[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<string>(employees[0].id);
  const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0]);

  const addCheckIn = () => {
    const id = `TS-${String(timesheets.length + 1).padStart(4, '0')}`;
    setTimesheets([...timesheets, { id, employeeId: selectedEmployee, date, checkIn: new Date().toLocaleTimeString() }]);
  };

  const addCheckOut = (tsId: string) => {
    setTimesheets(timesheets.map(t => t.id === tsId ? { ...t, checkOut: new Date().toLocaleTimeString() } : t));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Quản lý chấm công</h1>
        <div className="flex gap-2">
          <select value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)} className="input">
            {employees.map(e => <option key={e.id} value={e.id}>{e.name} — {e.branch}</option>)}
          </select>
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <Button onClick={addCheckIn}><Plus className="h-4 w-4 mr-2"/>Check-in</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bảng chấm công</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nhân viên</TableHead>
                <TableHead>Ngày</TableHead>
                <TableHead>Check-in</TableHead>
                <TableHead>Check-out</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {timesheets.map(ts => {
                const emp = employees.find(e => e.id === ts.employeeId)!;
                return (
                  <TableRow key={ts.id}>
                    <TableCell>
                      <div className="font-medium">{emp.name}</div>
                      <div className="text-sm text-muted-foreground">{emp.id}</div>
                    </TableCell>
                    <TableCell>{ts.date}</TableCell>
                    <TableCell>{ts.checkIn || '-'}</TableCell>
                    <TableCell>{ts.checkOut || '-'}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {!ts.checkOut && <Button variant="ghost" size="sm" onClick={() => addCheckOut(ts.id)}>Check-out</Button>}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
