import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  DialogHeader,
  DialogTitle,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Users,
  Clock,
  DollarSign,
  Phone,
  Mail,
  MapPin,
  Upload,
  Download,
  FileText,
  CheckCircle,
  Camera,
  CreditCard,
  Briefcase,
} from "lucide-react";

interface Employee {
  id: string;
  employeeCode: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  position: string;
  department: string;
  branch: string;
  hireDate: string;
  status: "active" | "inactive" | "terminated";
  avatar?: string;
  idCard: string;
  emergencyContact: { name: string; phone: string; relationship: string };
  salary: {
    basicSalary: number;
    allowances: number;
    type: "monthly" | "hourly";
  };
  documents: any[];
  permissions?: string[];
}

interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  totalHours: number;
  overtime: number;
  status: "present" | "absent" | "late" | "partial";
  notes?: string;
  location?: string;
}

interface Payroll {
  id: string;
  employeeId: string;
  employeeName: string;
  period: string;
  basicSalary: number;
  overtime: number;
  allowances: number;
  deductions: number;
  bonuses: number;
  totalSalary: number;
  status: "draft" | "approved" | "paid";
  workingDays: number;
  overtimeHours: number;
}

const mockEmployees: Employee[] = [
  {
    id: "EMP-001",
    employeeCode: "NV001",
    name: "Nguyễn Văn An",
    phone: "0901234567",
    email: "an.nv@restaurant.vn",
    address: "123 Nguyễn Huệ, Q1, TP.HCM",
    position: "��ầu bếp trưởng",
    department: "Bếp",
    branch: "Chi nhánh Quận 1",
    hireDate: "2023-01-15",
    status: "active",
    idCard: "123456789",
    emergencyContact: {
      name: "Nguyễn Thị Bích",
      phone: "0912345678",
      relationship: "Vợ",
    },
    salary: { basicSalary: 15000000, allowances: 2000000, type: "monthly" },
    documents: [],
    permissions: [
      "orders:view",
      "orders:edit",
      "products:view",
      "products:edit",
      "users:view",
      "attendance:view",
      "payroll:view",
      "staff:view",
      "reports:view",
    ],
  },
  {
    id: "EMP-002",
    employeeCode: "NV002",
    name: "Trần Thị Mai",
    phone: "0912345678",
    email: "mai.tt@restaurant.vn",
    address: "456 Lê Lợi, Q3, TP.HCM",
    position: "Phục vụ",
    department: "Phục vụ",
    branch: "Chi nhánh Quận 3",
    hireDate: "2023-03-20",
    status: "active",
    idCard: "987654321",
    emergencyContact: {
      name: "Trần Văn Hùng",
      phone: "0923456789",
      relationship: "Bố",
    },
    salary: { basicSalary: 8000000, allowances: 1000000, type: "monthly" },
    documents: [],
    permissions: ["orders:view", "attendance:view", "staff:view"],
  },
];

const mockAttendance: AttendanceRecord[] = [];
const mockPayroll: Payroll[] = [
  {
    id: "PAY-001",
    employeeId: "EMP-001",
    employeeName: "Nguyễn Văn An",
    period: "2024-01",
    basicSalary: 15000000,
    overtime: 500000,
    allowances: 2000000,
    deductions: 200000,
    bonuses: 1000000,
    totalSalary: 18300000,
    status: "approved",
    workingDays: 26,
    overtimeHours: 10,
  },
  {
    id: "PAY-002",
    employeeId: "EMP-002",
    employeeName: "Trần Thị Mai",
    period: "2024-01",
    basicSalary: 8000000,
    overtime: 200000,
    allowances: 1000000,
    deductions: 100000,
    bonuses: 500000,
    totalSalary: 9600000,
    status: "draft",
    workingDays: 24,
    overtimeHours: 4,
  },
];

interface Contract {
  id: string;
  employeeId: string;
  employeeName: string;
  startDate: string;
  endDate?: string;
  status: "active" | "expired" | "terminated";
}

const mockContracts: Contract[] = [
  {
    id: "CON-001",
    employeeId: "EMP-001",
    employeeName: "Nguyễn Văn An",
    startDate: "2023-01-01",
    endDate: "2024-12-31",
    status: "active",
  },
  {
    id: "CON-002",
    employeeId: "EMP-002",
    employeeName: "Trần Thị Mai",
    startDate: "2023-03-20",
    endDate: "2024-03-19",
    status: "expired",
  },
];

const EditEmployeeDialogComponent: React.FC<{
  editingEmployee: Employee | null;
  setEditingEmployee: (e: Employee | null) => void;
  show: boolean;
  setShow: (s: boolean) => void;
  updateEmployee: (u: Employee) => void;
}> = ({
  editingEmployee,
  setEditingEmployee,
  show,
  setShow,
  updateEmployee,
}) => {
  const [localPermissions, setLocalPermissions] = React.useState<string[]>(
    editingEmployee?.permissions || [],
  );
  const MODULES = [
    "orders",
    "products",
    "users",
    "attendance",
    "payroll",
    "drivers",
    "messages",
    "suppliers",
    "inventory",
    "staff",
    "permissions",
    "training",
    "reports",
    "settings",
  ];

  React.useEffect(() => {
    setLocalPermissions(editingEmployee?.permissions || []);
  }, [editingEmployee]);

  if (!editingEmployee) return null;

  return (
    <Dialog
      open={show}
      onOpenChange={(open) => {
        if (!open) {
          setEditingEmployee(null);
          setShow(false);
          setLocalPermissions([]);
        }
      }}
    >
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Chỉnh sửa nhân viên</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Họ và tên</Label>
              <Input
                value={editingEmployee.name}
                onChange={(e) =>
                  setEditingEmployee({
                    ...editingEmployee,
                    name: e.target.value,
                  } as Employee)
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Mã nhân viên</Label>
              <Input
                value={editingEmployee.employeeCode}
                onChange={(e) =>
                  setEditingEmployee({
                    ...editingEmployee,
                    employeeCode: e.target.value,
                  } as Employee)
                }
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Số điện thoại</Label>
              <Input
                value={editingEmployee.phone}
                onChange={(e) =>
                  setEditingEmployee({
                    ...editingEmployee,
                    phone: e.target.value,
                  } as Employee)
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input
                value={editingEmployee.email}
                onChange={(e) =>
                  setEditingEmployee({
                    ...editingEmployee,
                    email: e.target.value,
                  } as Employee)
                }
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Địa chỉ</Label>
            <Textarea
              value={editingEmployee.address}
              onChange={(e) =>
                setEditingEmployee({
                  ...editingEmployee,
                  address: e.target.value,
                } as Employee)
              }
            />
          </div>
        </div>

        <div className="mt-4">
          <Label>Quyền truy cập</Label>
          <div className="space-y-3 mt-2">
            {MODULES.map((mod) => (
              <div key={mod} className="flex items-center justify-between">
                <div className="capitalize font-medium">{mod}</div>
                <div className="flex items-center gap-4">
                  {["view", "edit", "delete"].map((action) => {
                    const perm = `${mod}:${action}`;
                    const checked = localPermissions.includes(perm);
                    return (
                      <label key={perm} className="flex items-center gap-2">
                        <Checkbox
                          checked={checked}
                          onCheckedChange={(val) => {
                            setLocalPermissions((prev) => {
                              const s = new Set(prev || []);
                              if (val) s.add(perm);
                              else s.delete(perm);
                              return Array.from(s);
                            });
                          }}
                        />
                        <span className="text-sm capitalize">{action}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setEditingEmployee(null);
              setShow(false);
              setLocalPermissions([]);
            }}
          >
            Hủy
          </Button>
          <Button
            onClick={() => {
              if (!editingEmployee) return;
              updateEmployee({
                ...editingEmployee,
                permissions: localPermissions,
              });
            }}
          >
            Lưu thay đổi
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default function Staff() {
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
  const [attendance, setAttendance] =
    useState<AttendanceRecord[]>(mockAttendance);
  const [payroll, setPayroll] = useState<Payroll[]>(mockPayroll);
  const [contracts, setContracts] = useState<Contract[]>(mockContracts);

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [showEditEmployeeDialog, setShowEditEmployeeDialog] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [branchFilter, setBranchFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("employees");

  const [showCreateEmployeeDialog, setShowCreateEmployeeDialog] =
    useState(false);
  const [showAttendanceDialog, setShowAttendanceDialog] = useState(false);

  const [createForm, setCreateForm] = useState({
    name: "",
    employeeCode: "",
    phone: "",
    email: "",
    address: "",
    position: "",
    department: "",
    branch: "",
    basicSalary: 0,
    hireDate: "",
  });
  const [attendanceForm, setAttendanceForm] = useState({
    employeeId: mockEmployees[0]?.id || "",
    date: new Date().toISOString().split("T")[0],
    checkIn: "",
    checkOut: "",
    notes: "",
  });
  const [editAttendanceRecord, setEditAttendanceRecord] =
    useState<AttendanceRecord | null>(null);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);

  const filteredEmployees = employees.filter(
    (employee) =>
      (searchTerm === "" ||
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.employeeCode
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        employee.phone.includes(searchTerm)) &&
      (departmentFilter === "all" ||
        employee.department === departmentFilter) &&
      (branchFilter === "all" || employee.branch === branchFilter),
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge variant="default">Đang làm</Badge>;
      case "inactive":
        return <Badge variant="secondary">Tạm nghỉ</Badge>;
      case "terminated":
        return <Badge variant="destructive">Đã nghỉ</Badge>;
      case "present":
        return <Badge variant="default">Có mặt</Badge>;
      case "absent":
        return <Badge variant="destructive">Vắng mặt</Badge>;
      case "late":
        return <Badge variant="secondary">Trễ</Badge>;
      case "partial":
        return <Badge variant="outline">Một phần</Badge>;
      case "draft":
        return <Badge variant="secondary">Nháp</Badge>;
      case "approved":
        return <Badge variant="default">Đã duyệt</Badge>;
      case "paid":
        return <Badge variant="default">Đã trả</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const totalEmployees = employees.length;
  const activeEmployees = Math.max(
    1,
    employees.filter((e) => e.status === "active").length,
  );
  const totalSalary = payroll.reduce((sum, p) => sum + p.totalSalary, 0);
  const today = new Date().toISOString().split("T")[0];
  const todayAttendance = attendance.filter((a) => a.date === today).length;

  const openEditEmployee = (emp: Employee) => {
    setEditingEmployee(emp);
    setShowEditEmployeeDialog(true);
  };

  const createEmployee = () => {
    if (!createForm.name || !createForm.employeeCode) {
      alert("Vui lòng điền tên và mã nhân viên");
      return;
    }
    const newEmp: Employee = {
      id: `EMP-${String(employees.length + 1).padStart(3, "0")}`,
      employeeCode: createForm.employeeCode,
      name: createForm.name,
      phone: createForm.phone,
      email: createForm.email,
      address: createForm.address,
      position: createForm.position || "Nhân viên",
      department: createForm.department || "Phòng ban",
      branch: createForm.branch || "Chi nhánh",
      hireDate: createForm.hireDate || new Date().toISOString().split("T")[0],
      status: "active",
      idCard: "",
      emergencyContact: { name: "", phone: "", relationship: "" },
      salary: {
        basicSalary: Number(createForm.basicSalary) || 0,
        allowances: 0,
        type: "monthly",
      },
      documents: [],
    };
    setEmployees((prev) => [...prev, newEmp]);
    setShowCreateEmployeeDialog(false);
    setCreateForm({
      name: "",
      employeeCode: "",
      phone: "",
      email: "",
      address: "",
      position: "",
      department: "",
      branch: "",
      basicSalary: 0,
      hireDate: "",
    });
  };

  const updateEmployee = (updated: Employee) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === updated.id ? updated : e)),
    );
    setEditingEmployee(null);
    setShowEditEmployeeDialog(false);
  };

  const openCreateAttendance = () => {
    setAttendanceForm({
      employeeId: employees[0]?.id || "",
      date: new Date().toISOString().split("T")[0],
      checkIn: "",
      checkOut: "",
      notes: "",
    });
    setShowAttendanceDialog(true);
  };

  const saveAttendance = () => {
    if (!attendanceForm.employeeId) {
      alert("Chọn nhân viên");
      return;
    }
    const id = `ATT-${String(attendance.length + 1).padStart(3, "0")}`;
    const checkIn = attendanceForm.checkIn || undefined;
    const checkOut = attendanceForm.checkOut || undefined;
    let totalHours = 0;
    let overtime = 0;
    if (checkIn && checkOut) {
      const [h1, m1] = checkIn.split(":").map(Number);
      const [h2, m2] = checkOut.split(":").map(Number);
      const minutes = h2 * 60 + m2 - (h1 * 60 + m1);
      totalHours = Math.round((minutes / 60) * 100) / 100;
      if (totalHours > 8) overtime = Math.round((totalHours - 8) * 100) / 100;
    }
    const emp = employees.find((e) => e.id === attendanceForm.employeeId)!;
    const record: AttendanceRecord = {
      id,
      employeeId: emp.id,
      employeeName: emp.name,
      date: attendanceForm.date,
      checkIn,
      checkOut,
      totalHours,
      overtime,
      status: totalHours > 0 ? "present" : "absent",
      notes: attendanceForm.notes,
    };
    setAttendance((prev) => [...prev, record]);
    setShowAttendanceDialog(false);
  };

  const editAttendance = (rec: AttendanceRecord) => {
    setEditAttendanceRecord(rec);
    setAttendanceForm({
      employeeId: rec.employeeId,
      date: rec.date,
      checkIn: rec.checkIn || "",
      checkOut: rec.checkOut || "",
      notes: rec.notes || "",
    });
    setShowAttendanceDialog(true);
  };

  const saveEditedAttendance = () => {
    if (!editAttendanceRecord) return;
    const updated = {
      ...editAttendanceRecord,
      employeeId: attendanceForm.employeeId,
      employeeName:
        employees.find((e) => e.id === attendanceForm.employeeId)?.name || "",
      date: attendanceForm.date,
      checkIn: attendanceForm.checkIn || undefined,
      checkOut: attendanceForm.checkOut || undefined,
    };
    // recalc hours
    if (updated.checkIn && updated.checkOut) {
      const [h1, m1] = updated.checkIn.split(":").map(Number);
      const [h2, m2] = updated.checkOut.split(":").map(Number);
      const minutes = h2 * 60 + m2 - (h1 * 60 + m1);
      updated.totalHours = Math.round((minutes / 60) * 100) / 100;
      updated.overtime =
        updated.totalHours > 8
          ? Math.round((updated.totalHours - 8) * 100) / 100
          : 0;
      updated.status = updated.totalHours > 0 ? "present" : "absent";
    }
    setAttendance((prev) =>
      prev.map((a) => (a.id === updated.id ? updated : a)),
    );
    setEditAttendanceRecord(null);
    setShowAttendanceDialog(false);
  };

  const approvePayroll = (id: string) => {
    setPayroll((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "approved" } : p)),
    );
  };
  const payPayroll = (id: string) => {
    setPayroll((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "paid" } : p)),
    );
  };

  const EmployeeDetailDialog = () =>
    selectedEmployee && (
      <Dialog
        open={!!selectedEmployee}
        onOpenChange={(open) => {
          if (!open) setSelectedEmployee(null);
        }}
      >
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback>
                  {selectedEmployee.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              Hồ sơ nhân viên: {selectedEmployee.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin cơ bản</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Mã NV:</strong> {selectedEmployee.employeeCode}
                  </div>
                  <div>
                    <strong>Chức vụ:</strong> {selectedEmployee.position}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Phòng ban:</strong> {selectedEmployee.department}
                  </div>
                  <div>
                    <strong>Chi nhánh:</strong> {selectedEmployee.branch}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    {selectedEmployee.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {selectedEmployee.email}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {selectedEmployee.address}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setEditingEmployee(selectedEmployee);
                  setShowEditEmployeeDialog(true);
                }}
              >
                <Edit className="h-4 w-4 mr-2" /> Chỉnh sửa
              </Button>
              <Button onClick={() => setSelectedEmployee(null)}>Đóng</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );

  const CreateEmployeeDialog = () => (
    <Dialog
      open={showCreateEmployeeDialog}
      onOpenChange={setShowCreateEmployeeDialog}
    >
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Thêm nhân viên mới</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Họ và tên</Label>
              <Input
                value={createForm.name}
                onChange={(e) =>
                  setCreateForm((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Mã nhân viên</Label>
              <Input
                value={createForm.employeeCode}
                onChange={(e) =>
                  setCreateForm((prev) => ({
                    ...prev,
                    employeeCode: e.target.value,
                  }))
                }
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Số điện thoại</Label>
              <Input
                value={createForm.phone}
                onChange={(e) =>
                  setCreateForm((prev) => ({ ...prev, phone: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input
                value={createForm.email}
                onChange={(e) =>
                  setCreateForm((prev) => ({ ...prev, email: e.target.value }))
                }
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Địa chỉ</Label>
            <Textarea
              value={createForm.address}
              onChange={(e) =>
                setCreateForm((prev) => ({ ...prev, address: e.target.value }))
              }
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="grid gap-2">
              <Label>Chức vụ</Label>
              <Input
                value={createForm.position}
                onChange={(e) =>
                  setCreateForm((prev) => ({
                    ...prev,
                    position: e.target.value,
                  }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Phòng ban</Label>
              <Input
                value={createForm.department}
                onChange={(e) =>
                  setCreateForm((prev) => ({
                    ...prev,
                    department: e.target.value,
                  }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Chi nhánh</Label>
              <Input
                value={createForm.branch}
                onChange={(e) =>
                  setCreateForm((prev) => ({ ...prev, branch: e.target.value }))
                }
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Lương cơ bản</Label>
              <Input
                type="number"
                value={createForm.basicSalary}
                onChange={(e) =>
                  setCreateForm((prev) => ({
                    ...prev,
                    basicSalary: Number(e.target.value),
                  }))
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Ngày vào làm</Label>
              <Input
                type="date"
                value={createForm.hireDate}
                onChange={(e) =>
                  setCreateForm((prev) => ({
                    ...prev,
                    hireDate: e.target.value,
                  }))
                }
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => setShowCreateEmployeeDialog(false)}
          >
            Hủy
          </Button>
          <Button onClick={createEmployee}>Thêm nhân viên</Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const AttendanceDialog = () => (
    <Dialog
      open={showAttendanceDialog}
      onOpenChange={(open) => {
        if (!open) {
          setShowAttendanceDialog(false);
          setEditAttendanceRecord(null);
        }
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {editAttendanceRecord
              ? "Chỉnh sửa chấm công"
              : "Chấm công thủ công"}
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-3 py-2">
          <Label>Nhân viên</Label>
          <Select
            onValueChange={(v) =>
              setAttendanceForm((prev) => ({ ...prev, employeeId: v }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn nhân viên" />
            </SelectTrigger>
            <SelectContent>
              {employees.map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.name} — {e.branch}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Label>Ngày</Label>
          <Input
            type="date"
            value={attendanceForm.date}
            onChange={(e) =>
              setAttendanceForm((prev) => ({ ...prev, date: e.target.value }))
            }
          />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label>Giờ vào (HH:MM)</Label>
              <Input
                placeholder="07:30"
                value={attendanceForm.checkIn}
                onChange={(e) =>
                  setAttendanceForm((prev) => ({
                    ...prev,
                    checkIn: e.target.value,
                  }))
                }
              />
            </div>
            <div>
              <Label>Giờ ra (HH:MM)</Label>
              <Input
                placeholder="17:30"
                value={attendanceForm.checkOut}
                onChange={(e) =>
                  setAttendanceForm((prev) => ({
                    ...prev,
                    checkOut: e.target.value,
                  }))
                }
              />
            </div>
          </div>
          <Label>Ghi chú</Label>
          <Textarea
            value={attendanceForm.notes}
            onChange={(e) =>
              setAttendanceForm((prev) => ({ ...prev, notes: e.target.value }))
            }
          />
        </div>
        <div className="flex justify-end gap-2 mt-2">
          <Button
            variant="outline"
            onClick={() => {
              setShowAttendanceDialog(false);
              setEditAttendanceRecord(null);
            }}
          >
            Hủy
          </Button>
          <Button
            onClick={() => {
              if (editAttendanceRecord) saveEditedAttendance();
              else saveAttendance();
            }}
          >
            {editAttendanceRecord ? "Lưu" : "Thêm"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quản Lý Nhân Sự</h1>
          <p className="text-muted-foreground">
            Quản lý nhân viên, chấm công và tính lương
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tổng nhân viên
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEmployees}</div>
            <p className="text-xs text-muted-foreground">
              {activeEmployees} đang làm việc
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Có mặt hôm nay
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayAttendance}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((todayAttendance / activeEmployees) * 100)}% tỷ lệ có
              mặt
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tổng lương tháng
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalSalary)}
            </div>
            <p className="text-xs text-muted-foreground">Th��ng 01/2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hợp đồng</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{contracts.length}</div>
            <p className="text-xs text-muted-foreground">
              {contracts.filter((c) => c.status === "active").length} đang hiệu
              lực
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="employees">Nhân viên</TabsTrigger>
          <TabsTrigger value="attendance">Chấm công</TabsTrigger>
          <TabsTrigger value="payroll">Tính lương</TabsTrigger>
          <TabsTrigger value="contracts">Hợp đồng</TabsTrigger>
          <TabsTrigger value="reports">Báo cáo</TabsTrigger>
        </TabsList>

        <TabsContent value="employees" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Danh sách nhân viên</CardTitle>
                <Button onClick={() => setShowCreateEmployeeDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm nhân viên
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4 mb-6">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm nhân viên..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select
                  value={departmentFilter}
                  onValueChange={setDepartmentFilter}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Phòng ban" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả phòng ban</SelectItem>
                    <SelectItem value="Bếp">Bếp</SelectItem>
                    <SelectItem value="Phục vụ">Phục vụ</SelectItem>
                    <SelectItem value="Quản lý">Quản lý</SelectItem>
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
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nhân viên</TableHead>
                    <TableHead>Chức vụ</TableHead>
                    <TableHead>Phòng ban</TableHead>
                    <TableHead>Chi nhánh</TableHead>
                    <TableHead>Lương CB</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmployees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {employee.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{employee.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {employee.employeeCode}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{employee.position}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{employee.department}</Badge>
                      </TableCell>
                      <TableCell>{employee.branch}</TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(employee.salary.basicSalary)}
                      </TableCell>
                      <TableCell>{getStatusBadge(employee.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedEmployee(employee)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditEmployee(employee)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              setEmployees((prev) =>
                                prev.filter((e) => e.id !== employee.id),
                              )
                            }
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Ch��m công hôm nay</CardTitle>
                <div className="flex gap-2">
                  <Button onClick={openCreateAttendance}>
                    <Clock className="h-4 w-4 mr-2" />
                    Chấm công thủ công
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nhân viên</TableHead>
                    <TableHead>Ngày</TableHead>
                    <TableHead>Giờ v��o</TableHead>
                    <TableHead>Giờ ra</TableHead>
                    <TableHead>Tổng giờ</TableHead>
                    <TableHead>Tăng ca</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendance.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">
                        {record.employeeName}
                      </TableCell>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>{record.checkIn || "-"}</TableCell>
                      <TableCell>{record.checkOut || "-"}</TableCell>
                      <TableCell>{record.totalHours}h</TableCell>
                      <TableCell>{record.overtime}h</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => editAttendance(record)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Camera className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payroll" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">
                  Bảng lương tháng 01/2024
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Xuất Excel
                  </Button>
                  <Button>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Tính lương
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nhân viên</TableHead>
                    <TableHead>Lương CB</TableHead>
                    <TableHead>Tăng ca</TableHead>
                    <TableHead>Phụ cấp</TableHead>
                    <TableHead>Thưởng</TableHead>
                    <TableHead>Khấu trừ</TableHead>
                    <TableHead>Thực lãnh</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payroll.map((salary) => (
                    <TableRow key={salary.id}>
                      <TableCell className="font-medium">
                        {salary.employeeName}
                      </TableCell>
                      <TableCell>
                        {formatCurrency(salary.basicSalary)}
                      </TableCell>
                      <TableCell>{formatCurrency(salary.overtime)}</TableCell>
                      <TableCell>{formatCurrency(salary.allowances)}</TableCell>
                      <TableCell>{formatCurrency(salary.bonuses)}</TableCell>
                      <TableCell>{formatCurrency(salary.deductions)}</TableCell>
                      <TableCell className="font-bold text-green-600">
                        {formatCurrency(salary.totalSalary)}
                      </TableCell>
                      <TableCell>{getStatusBadge(salary.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {salary.status === "draft" && (
                            <Button
                              size="sm"
                              onClick={() => approvePayroll(salary.id)}
                            >
                              Duyệt
                            </Button>
                          )}
                          {salary.status === "approved" && (
                            <Button
                              size="sm"
                              onClick={() => payPayroll(salary.id)}
                            >
                              Thanh toán
                            </Button>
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

        <TabsContent value="contracts" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Hợp đồng lao động</CardTitle>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Tạo hợp đồng
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* simplified contracts table omitted for brevity */}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <EmployeeDetailDialog />
      <CreateEmployeeDialog />
      <EditEmployeeDialogComponent
        editingEmployee={editingEmployee}
        setEditingEmployee={setEditingEmployee}
        show={showEditEmployeeDialog}
        setShow={setShowEditEmployeeDialog}
        updateEmployee={updateEmployee}
      />
      <AttendanceDialog />
    </div>
  );
}
