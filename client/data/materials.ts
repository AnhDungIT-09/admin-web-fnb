export interface Material {
  id: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  minThreshold: number;
  maxThreshold: number;
  unitPrice: number;
  lastUpdated: string;
  supplier: string;
  location: string;
  expiryDate?: string;
}

export const mockMaterials: Material[] = [
  {
    id: "MAT-001",
    name: "Thịt bò",
    category: "Thịt",
    unit: "kg",
    currentStock: 25,
    minThreshold: 10,
    maxThreshold: 100,
    unitPrice: 200000,
    lastUpdated: "2024-01-20 14:30",
    supplier: "Công ty Thịt Sạch",
    location: "Kho tổng",
    expiryDate: "2024-01-25"
  },
  {
    id: "MAT-002",
    name: "Bún tươi",
    category: "Bánh mì & Bún",
    unit: "kg",
    currentStock: 8,
    minThreshold: 15,
    maxThreshold: 50,
    unitPrice: 25000,
    lastUpdated: "2024-01-20 13:45",
    supplier: "Cửa hàng bánh mì",
    location: "Chi nhánh Q1",
    expiryDate: "2024-01-22"
  },
  {
    id: "MAT-003",
    name: "Rau xanh",
    category: "Rau củ",
    unit: "kg",
    currentStock: 45,
    minThreshold: 20,
    maxThreshold: 80,
    unitPrice: 30000,
    lastUpdated: "2024-01-20 12:15",
    supplier: "Rau củ Đà Lạt",
    location: "Kho tổng"
  },
  {
    id: "MAT-004",
    name: "Nước mắm",
    category: "Gia vị",
    unit: "lít",
    currentStock: 2,
    minThreshold: 5,
    maxThreshold: 30,
    unitPrice: 80000,
    lastUpdated: "2024-01-20 11:30",
    supplier: "Công ty Gia vị",
    location: "Chi nhánh Q3"
  }
];
