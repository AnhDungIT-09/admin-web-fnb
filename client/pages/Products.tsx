import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Package,
  Tags,
  Ruler,
  Coffee,
  Upload,
  Star,
  TrendingUp,
  DollarSign
} from "lucide-react";
import { mockMaterials } from "@/data/materials";

interface Category {
  id: string;
  name: string;
  description: string;
  active: boolean;
}

interface Size {
  id: string;
  name: string;
  description: string;
  multiplier: number; // multiplier for base price
}

interface Topping {
  id: string;
  name: string;
  price: number;
  available: boolean;
  category: string;
}

interface IngredientQuantity {
  materialId: string;
  quantity: number;
  unit: string;
}

interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  categoryId: string;
  categoryName: string;
  image: string;
  available: boolean;
  popular: boolean;
  ingredients: string[];
  ingredientQuantities: IngredientQuantity[];
  sizes: Size[];
  toppings: string[]; // topping IDs
  soldCount: number;
  revenue: number;
  createdAt: string;
}

const mockCategories: Category[] = [
  { id: "1", name: "Bún - Phở", description: "Các món bún và phở truyền thống", active: true },
  { id: "2", name: "Cơm", description: "Các món cơm đa dạng", active: true },
  { id: "3", name: "Nước uống", description: "Thức uống và nước giải khát", active: true },
  { id: "4", name: "Chả giò - Nem", description: "Món ăn kèm và khai vị", active: true }
];

const mockSizes: Size[] = [
  { id: "1", name: "Nhỏ", description: "Phần ăn nhỏ", multiplier: 0.8 },
  { id: "2", name: "Vừa", description: "Phần ăn tiêu chuẩn", multiplier: 1.0 },
  { id: "3", name: "Lớn", description: "Phần ăn lớn", multiplier: 1.3 }
];

const mockToppings: Topping[] = [
  { id: "1", name: "Thịt bò", price: 20000, available: true, category: "Thịt" },
  { id: "2", name: "Chả cua", price: 15000, available: true, category: "Chả" },
  { id: "3", name: "Trứng", price: 10000, available: true, category: "Khác" },
  { id: "4", name: "Chả tôm", price: 18000, available: true, category: "Chả" },
  { id: "5", name: "Rau thêm", price: 5000, available: true, category: "Rau" },
  { id: "6", name: "Sườn nướng", price: 25000, available: true, category: "Thịt" }
];

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Bún bò Huế",
    description: "Bún bò Huế truyền thống với nước dùng đậm đà, thịt bò tươi",
    basePrice: 55000,
    categoryId: "1",
    categoryName: "Bún - Phở",
    image: "/placeholder.svg",
    available: true,
    popular: true,
    ingredients: ["Bún", "Thịt bò", "Chả cua", "Huyết", "Rau thơm"],
    ingredientQuantities: [
      { materialId: 'MAT-002', quantity: 0.2, unit: 'kg' },
      { materialId: 'MAT-001', quantity: 0.15, unit: 'kg' }
    ],
    sizes: mockSizes,
    toppings: ["1", "2", "5"],
    soldCount: 234,
    revenue: 12870000,
    createdAt: "2024-01-01"
  },
  {
    id: "2",
    name: "Phở bò tái",
    description: "Phở bò tái với thịt bò tươi ngon, nước dùng trong vắt",
    basePrice: 65000,
    categoryId: "1",
    categoryName: "Bún - Phở",
    image: "/placeholder.svg",
    available: true,
    popular: true,
    ingredients: ["Bánh phở", "Thịt bò tái", "Hành lá", "Rau thơm"],
    ingredientQuantities: [
      { materialId: 'MAT-002', quantity: 0.18, unit: 'kg' },
      { materialId: 'MAT-001', quantity: 0.12, unit: 'kg' }
    ],
    sizes: mockSizes,
    toppings: ["1", "3"],
    soldCount: 189,
    revenue: 12285000,
    createdAt: "2024-01-01"
  },
  {
    id: "3",
    name: "Cơm tấm sườn nướng",
    description: "Cơm tấm với sườn nướng thơm lừng, chả trứng",
    basePrice: 45000,
    categoryId: "2",
    categoryName: "Cơm",
    image: "/placeholder.svg",
    available: true,
    popular: false,
    ingredients: ["Cơm tấm", "Sườn nướng", "Chả", "Trứng ốp la"],
    ingredientQuantities: [
      { materialId: 'MAT-003', quantity: 0.15, unit: 'kg' },
      { materialId: 'MAT-006', quantity: 0.05, unit: 'kg' }
    ],
    sizes: [mockSizes[1], mockSizes[2]], // Chỉ có size vừa và lớn
    toppings: ["6", "3"],
    soldCount: 128,
    revenue: 5760000,
    createdAt: "2024-01-01"
  },
  {
    id: "4",
    name: "Trà đá",
    description: "Trà đá truyền thống, giải khát tuyệt vời",
    basePrice: 10000,
    categoryId: "3",
    categoryName: "Nước uống",
    image: "/placeholder.svg",
    available: true,
    popular: false,
    ingredients: ["Trà", "Đá"],
    ingredientQuantities: [],
    sizes: [mockSizes[1], mockSizes[2]],
    toppings: [],
    soldCount: 456,
    revenue: 4560000,
    createdAt: "2024-01-01"
  }
];

export default function Products() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [sizes, setSizes] = useState<Size[]>(mockSizes);
  const [toppings, setToppings] = useState<Topping[]>(mockToppings);
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("products");

  const [showCreateProductDialog, setShowCreateProductDialog] = useState(false);
  const [showEditProductDialog, setShowEditProductDialog] = useState(false);
  const [showCreateCategoryDialog, setShowCreateCategoryDialog] = useState(false);
  const [showCreateSizeDialog, setShowCreateSizeDialog] = useState(false);
  const [showCreateToppingDialog, setShowCreateToppingDialog] = useState(false);

  // product create/edit handled locally inside dialogs to avoid heavy parent re-renders

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { 
      style: 'currency', 
      currency: 'VND' 
    }).format(amount);
  };

  const filteredProducts = products.filter(product => {
    return (
      (searchTerm === "" || 
       product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
       product.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (categoryFilter === "all" || product.categoryId === categoryFilter)
    );
  });

  const deleteProduct = (productId: string) => {
    setProducts(products.filter(product => product.id !== productId));
  };

  const toggleProductAvailability = (productId: string) => {
    setProducts(products.map(product =>
      product.id === productId ? { ...product, available: !product.available } : product
    ));
  };

  const createProduct = (form: any) => {
    if (!form.name || !form.categoryId || form.basePrice <= 0) {
      alert("Vui lòng điền đầy đủ thông tin sản phẩm!");
      return;
    }

    const category = categories.find(c => c.id === form.categoryId);
    const newProduct: Product = {
      id: `P${String(products.length + 1).padStart(3, '0')}`,
      name: form.name,
      description: form.description,
      basePrice: Number(form.basePrice),
      categoryId: form.categoryId,
      categoryName: category?.name || "",
      image: "/placeholder.svg",
      available: true,
      popular: !!form.popular,
      ingredients: [],
      ingredientQuantities: form.ingredientQuantities || [],
      sizes: sizes.filter((s) => (form.selectedSizes || []).includes(s.id)),
      toppings: form.selectedToppings || [],
      soldCount: 0,
      revenue: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setProducts((prev) => [...prev, newProduct]);
    setShowCreateProductDialog(false);
  };

  const editProduct = (product: Product) => {
    setEditingProduct(product);
    setShowEditProductDialog(true);
  };

  const updateProduct = (form: any) => {
    if (!editingProduct || !form.name || !form.categoryId || Number(form.basePrice) <= 0) {
      alert("Vui lòng điền đầy đủ thông tin sản phẩm!");
      return;
    }

    const category = categories.find(c => c.id === form.categoryId);
    const updatedProduct: Product = {
      ...editingProduct,
      name: form.name,
      description: form.description,
      basePrice: Number(form.basePrice),
      categoryId: form.categoryId,
      categoryName: category?.name || "",
      popular: !!form.popular,
      ingredientQuantities: form.ingredientQuantities || [],
      sizes: sizes.filter((s) => (form.selectedSizes || []).includes(s.id)),
      toppings: form.selectedToppings || []
    };

    setProducts((prev) => prev.map((p) => (p.id === editingProduct!.id ? updatedProduct : p)));
    setShowEditProductDialog(false);
    setEditingProduct(null);
  };


  // Category CRUD
  const [categoryForm, setCategoryForm] = useState({ name: "", description: "" });

  const createCategory = () => {
    if (!categoryForm.name) {
      alert("Vui lòng nhập tên danh mục!");
      return;
    }

    const newCategory: Category = {
      id: String(categories.length + 1),
      name: categoryForm.name,
      description: categoryForm.description,
      active: true
    };

    setCategories([...categories, newCategory]);
    setShowCreateCategoryDialog(false);
    setCategoryForm({ name: "", description: "" });
  };

  const deleteCategory = (categoryId: string) => {
    // Check if any products use this category
    const productsUsingCategory = products.filter(p => p.categoryId === categoryId);
    if (productsUsingCategory.length > 0) {
      alert(`Không thể xóa danh mục này vì còn ${productsUsingCategory.length} sản phẩm đang sử dụng!`);
      return;
    }
    setCategories(categories.filter(c => c.id !== categoryId));
  };

  // Size CRUD
  const [sizeForm, setSizeForm] = useState({ name: "", description: "", multiplier: 1 });

  const createSize = () => {
    if (!sizeForm.name || sizeForm.multiplier <= 0) {
      alert("Vui lòng điền đầy đủ thông tin size!");
      return;
    }

    const newSize: Size = {
      id: String(sizes.length + 1),
      name: sizeForm.name,
      description: sizeForm.description,
      multiplier: sizeForm.multiplier
    };

    setSizes([...sizes, newSize]);
    setShowCreateSizeDialog(false);
    setSizeForm({ name: "", description: "", multiplier: 1 });
  };

  const deleteSize = (sizeId: string) => {
    setSizes(sizes.filter(s => s.id !== sizeId));
    // Also remove from all products
    setProducts(products.map(p => ({
      ...p,
      sizes: p.sizes.filter(s => s.id !== sizeId)
    })));
  };

  // Topping CRUD
  const [toppingForm, setToppingForm] = useState({ name: "", price: 0, category: "" });

  const createTopping = () => {
    if (!toppingForm.name || toppingForm.price <= 0 || !toppingForm.category) {
      alert("Vui lòng điền đầy đủ thông tin topping!");
      return;
    }

    const newTopping: Topping = {
      id: String(toppings.length + 1),
      name: toppingForm.name,
      price: toppingForm.price,
      available: true,
      category: toppingForm.category
    };

    setToppings([...toppings, newTopping]);
    setShowCreateToppingDialog(false);
    setToppingForm({ name: "", price: 0, category: "" });
  };

  const toggleToppingAvailability = (toppingId: string) => {
    setToppings(toppings.map(t =>
      t.id === toppingId ? { ...t, available: !t.available } : t
    ));
  };

  const deleteTopping = (toppingId: string) => {
    setToppings(toppings.filter(t => t.id !== toppingId));
    // Also remove from all products
    setProducts(products.map(p => ({
      ...p,
      toppings: p.toppings.filter(tid => tid !== toppingId)
    })));
  };

  // Create Product Dialog (local form state to avoid parent rerenders)
  const CreateProductDialog = () => {
    const initialForm = {
      name: "",
      description: "",
      basePrice: "",
      categoryId: "",
      selectedSizes: [] as string[],
      selectedToppings: [] as string[],
      popular: false,
      ingredientQuantities: [] as { materialId: string; quantity: number; unit: string }[]
    };

    const [form, setForm] = useState(initialForm);

    // reset when dialog closed
    useEffect(() => {
      if (!showCreateProductDialog) setForm(initialForm);
    }, [showCreateProductDialog]);

    return (
      <Dialog open={showCreateProductDialog} onOpenChange={(open) => setShowCreateProductDialog(open)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Thêm sản phẩm mới</DialogTitle>
            <DialogDescription>Nhập thông tin để tạo sản phẩm mới</DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="productName">Tên sản phẩm</Label>
                <Input id="productName" placeholder="Nhập tên sản phẩm" value={form.name} onChange={(e) => setForm(prev => ({...prev, name: e.target.value}))} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="basePrice">Giá cơ bản</Label>
                <Input id="basePrice" type="number" placeholder="Nhập giá cơ bản" value={form.basePrice} onChange={(e) => setForm(prev => ({...prev, basePrice: e.target.value}))} />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Mô tả</Label>
              <Textarea id="description" placeholder="Mô tả chi tiết sản phẩm" value={form.description} onChange={(e) => setForm(prev => ({...prev, description: e.target.value}))} />
            </div>

            <div className="grid gap-2">
              <Label>Danh mục</Label>
              <Select value={form.categoryId} onValueChange={(value) => setForm(prev => ({...prev, categoryId: value}))}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn danh mục" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Size có sẵn</Label>
                <div className="space-y-2">
                  {sizes.map((size) => (
                    <div key={size.id} className="flex items-center space-x-2">
                      <input type="checkbox" id={`size-${size.id}`} checked={form.selectedSizes.includes(size.id)} onChange={(e) => {
                        if (e.target.checked) setForm(prev => ({...prev, selectedSizes: [...prev.selectedSizes, size.id]}));
                        else setForm(prev => ({...prev, selectedSizes: prev.selectedSizes.filter(id => id !== size.id)}));
                      }} />
                      <label htmlFor={`size-${size.id}`} className="text-sm">{size.name} (x{size.multiplier})</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-2">
                <Label>Topping có sẵn</Label>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {toppings.map((topping) => (
                    <div key={topping.id} className="flex items-center space-x-2">
                      <input type="checkbox" id={`topping-${topping.id}`} checked={form.selectedToppings.includes(topping.id)} onChange={(e) => {
                        if (e.target.checked) setForm(prev => ({...prev, selectedToppings: [...prev.selectedToppings, topping.id]}));
                        else setForm(prev => ({...prev, selectedToppings: prev.selectedToppings.filter(id => id !== topping.id)}));
                      }} />
                      <label htmlFor={`topping-${topping.id}`} className="text-sm">{topping.name} (+{formatCurrency(topping.price)})</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Nguyên liệu & định lượng</Label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {mockMaterials.map(mat => {
                  const existing = form.ingredientQuantities.find(i => i.materialId === mat.id);
                  return (
                    <div key={mat.id} className="flex items-center gap-2">
                      <input type="checkbox" id={`mat-${mat.id}`} checked={!!existing} onChange={(e) => {
                        if (e.target.checked) setForm(prev => ({...prev, ingredientQuantities: [...prev.ingredientQuantities, { materialId: mat.id, quantity: 0, unit: mat.unit }]}));
                        else setForm(prev => ({...prev, ingredientQuantities: prev.ingredientQuantities.filter(i => i.materialId !== mat.id)}));
                      }} />
                      <label htmlFor={`mat-${mat.id}`} className="flex-1 text-sm">{mat.name} ({mat.unit})</label>
                      <Input type="number" value={existing ? String(existing.quantity) : ""} placeholder="0" onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setForm(prev => ({...prev, ingredientQuantities: prev.ingredientQuantities.map(i => i.materialId === mat.id ? { ...i, quantity: val } : i)}));
                      }} className="w-28" />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="popular" checked={!!form.popular} onCheckedChange={(checked) => setForm(prev => ({...prev, popular: checked}))} />
              <Label htmlFor="popular">Đánh dấu là món phổ biến</Label>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowCreateProductDialog(false)}>Hủy</Button>
            <Button onClick={() => createProduct(form)}>Tạo sản phẩm</Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  // Edit Product Dialog
  const EditProductDialog = () => {
    const initialForm = {
      name: "",
      description: "",
      basePrice: "",
      categoryId: "",
      selectedSizes: [] as string[],
      selectedToppings: [] as string[],
      popular: false,
      ingredientQuantities: [] as { materialId: string; quantity: number; unit: string }[]
    };

    const [form, setForm] = useState(initialForm);

    useEffect(() => {
      if (editingProduct) {
        setForm({
          name: editingProduct.name || "",
          description: editingProduct.description || "",
          basePrice: String(editingProduct.basePrice || ""),
          categoryId: editingProduct.categoryId || "",
          selectedSizes: editingProduct.sizes.map(s => s.id) || [],
          selectedToppings: editingProduct.toppings || [],
          popular: !!editingProduct.popular,
          ingredientQuantities: editingProduct.ingredientQuantities || []
        });
      }
    }, [editingProduct]);

    return (
      <Dialog open={showEditProductDialog} onOpenChange={(open) => { setShowEditProductDialog(open); if (!open) setEditingProduct(null); }}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa sản phẩm: {editingProduct?.name}</DialogTitle>
            <DialogDescription>Cập nhật thông tin sản phẩm</DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="editProductName">Tên sản phẩm</Label>
                <Input id="editProductName" value={form.name} onChange={(e) => setForm(prev => ({...prev, name: e.target.value}))} />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="editBasePrice">Giá cơ bản</Label>
                <Input id="editBasePrice" type="number" value={form.basePrice} onChange={(e) => setForm(prev => ({...prev, basePrice: e.target.value}))} />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="editDescription">Mô tả</Label>
              <Textarea id="editDescription" value={form.description} onChange={(e) => setForm(prev => ({...prev, description: e.target.value}))} />
            </div>

            <div className="grid gap-2">
              <Label>Danh mục</Label>
              <Select value={form.categoryId} onValueChange={(value) => setForm(prev => ({...prev, categoryId: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Size có sẵn</Label>
                <div className="space-y-2">
                  {sizes.map((size) => (
                    <div key={size.id} className="flex items-center space-x-2">
                      <input type="checkbox" id={`edit-size-${size.id}`} checked={form.selectedSizes.includes(size.id)} onChange={(e) => {
                        if (e.target.checked) setForm(prev => ({...prev, selectedSizes: [...prev.selectedSizes, size.id]}));
                        else setForm(prev => ({...prev, selectedSizes: prev.selectedSizes.filter(id => id !== size.id)}));
                      }} />
                      <label htmlFor={`edit-size-${size.id}`} className="text-sm">{size.name} (x{size.multiplier})</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-2">
                <Label>Topping có sẵn</Label>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {toppings.map((topping) => (
                    <div key={topping.id} className="flex items-center space-x-2">
                      <input type="checkbox" id={`edit-topping-${topping.id}`} checked={form.selectedToppings.includes(topping.id)} onChange={(e) => {
                        if (e.target.checked) setForm(prev => ({...prev, selectedToppings: [...prev.selectedToppings, topping.id]}));
                        else setForm(prev => ({...prev, selectedToppings: prev.selectedToppings.filter(id => id !== topping.id)}));
                      }} />
                      <label htmlFor={`edit-topping-${topping.id}`} className="text-sm">{topping.name} (+{formatCurrency(topping.price)})</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Nguyên liệu & định lượng</Label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {mockMaterials.map(mat => {
                  const existing = form.ingredientQuantities.find(i => i.materialId === mat.id);
                  return (
                    <div key={mat.id} className="flex items-center gap-2">
                      <input type="checkbox" id={`edit-mat-${mat.id}`} checked={!!existing} onChange={(e) => {
                        if (e.target.checked) setForm(prev => ({...prev, ingredientQuantities: [...prev.ingredientQuantities, { materialId: mat.id, quantity: 0, unit: mat.unit }]}));
                        else setForm(prev => ({...prev, ingredientQuantities: prev.ingredientQuantities.filter(i => i.materialId !== mat.id)}));
                      }} />
                      <label htmlFor={`edit-mat-${mat.id}`} className="flex-1 text-sm">{mat.name} ({mat.unit})</label>
                      <Input type="number" value={existing ? String(existing.quantity) : ""} placeholder="0" onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setForm(prev => ({...prev, ingredientQuantities: prev.ingredientQuantities.map(i => i.materialId === mat.id ? { ...i, quantity: val } : i)}));
                      }} className="w-28" />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="editPopular" checked={!!form.popular} onCheckedChange={(checked) => setForm(prev => ({...prev, popular: checked}))} />
              <Label htmlFor="editPopular">Đánh dấu là món phổ biến</Label>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowEditProductDialog(false)}>Hủy</Button>
            <Button onClick={() => updateProduct(form)}>Cập nhật sản phẩm</Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  const CreateCategoryDialog = () => (
    <Dialog open={showCreateCategoryDialog} onOpenChange={setShowCreateCategoryDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm danh mục mới</DialogTitle>
          <DialogDescription>
            Tạo danh mục sản phẩm mới
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="categoryName">Tên danh mục</Label>
            <Input
              id="categoryName"
              placeholder="Nhập tên danh mục"
              value={categoryForm.name}
              onChange={(e) => setCategoryForm(prev => ({...prev, name: e.target.value}))}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="categoryDescription">Mô tả</Label>
            <Textarea
              id="categoryDescription"
              placeholder="Mô tả danh mục"
              value={categoryForm.description}
              onChange={(e) => setCategoryForm(prev => ({...prev, description: e.target.value}))}
            />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setShowCreateCategoryDialog(false)}>
            Hủy
          </Button>
          <Button onClick={createCategory}>
            Tạo danh mục
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const CreateSizeDialog = () => (
    <Dialog open={showCreateSizeDialog} onOpenChange={setShowCreateSizeDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm size mới</DialogTitle>
          <DialogDescription>
            Tạo size sản phẩm mới
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="sizeName">Tên size</Label>
            <Input
              id="sizeName"
              placeholder="Ví dụ: Size L, Đặc biệt..."
              value={sizeForm.name}
              onChange={(e) => setSizeForm(prev => ({...prev, name: e.target.value}))}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sizeMultiplier">Hệ số giá (multiplier)</Label>
            <Input
              id="sizeMultiplier"
              type="number"
              step="0.1"
              placeholder="1.0"
              value={sizeForm.multiplier || ""}
              onChange={(e) => setSizeForm(prev => ({...prev, multiplier: parseFloat(e.target.value) || 1}))}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sizeDescription">Mô tả</Label>
            <Input
              id="sizeDescription"
              placeholder="Mô tả size"
              value={sizeForm.description}
              onChange={(e) => setSizeForm(prev => ({...prev, description: e.target.value}))}
            />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setShowCreateSizeDialog(false)}>
            Hủy
          </Button>
          <Button onClick={createSize}>
            Tạo size
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const CreateToppingDialog = () => (
    <Dialog open={showCreateToppingDialog} onOpenChange={setShowCreateToppingDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm topping mới</DialogTitle>
          <DialogDescription>
            Tạo topping/addon mới
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="toppingName">Tên topping</Label>
            <Input
              id="toppingName"
              placeholder="Ví dụ: Thịt bò thêm..."
              value={toppingForm.name}
              onChange={(e) => setToppingForm(prev => ({...prev, name: e.target.value}))}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="toppingPrice">Giá topping</Label>
            <Input
              id="toppingPrice"
              type="number"
              placeholder="Nhập giá"
              value={toppingForm.price || ""}
              onChange={(e) => setToppingForm(prev => ({...prev, price: parseInt(e.target.value) || 0}))}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="toppingCategory">Nhóm topping</Label>
            <Select value={toppingForm.category} onValueChange={(value) => setToppingForm(prev => ({...prev, category: value}))}>
              <SelectTrigger>
                <SelectValue placeholder="Chọn nhóm" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Thịt">Th���t</SelectItem>
                <SelectItem value="Hải sản">Hải sản</SelectItem>
                <SelectItem value="Rau">Rau</SelectItem>
                <SelectItem value="Khác">Khác</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setShowCreateToppingDialog(false)}>
            Hủy
          </Button>
          <Button onClick={createTopping}>
            Tạo topping
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quản Lý Sản Phẩm</h1>
          <p className="text-muted-foreground">
            Quản lý toàn bộ sản phẩm, thể loại, size và topping
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng sản phẩm</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
            <p className="text-xs text-muted-foreground">
              {products.filter(p => p.available).length} đang bán
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Danh mục</CardTitle>
            <Tags className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{categories.length}</div>
            <p className="text-xs text-muted-foreground">
              {categories.filter(c => c.active).length} đang hoạt ��ộng
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Món phổ biến</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {products.filter(p => p.popular).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Được ưa chuộng
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Doanh thu</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(products.reduce((sum, p) => sum + p.revenue, 0))}
            </div>
            <p className="text-xs text-muted-foreground">
              Từ sản phẩm
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="products">Sản phẩm</TabsTrigger>
          <TabsTrigger value="categories">Danh mục</TabsTrigger>
          <TabsTrigger value="sizes">Size</TabsTrigger>
          <TabsTrigger value="toppings">Topping</TabsTrigger>
        </TabsList>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-6">
          {/* Filters and Search */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Danh sách sản phẩm</CardTitle>
                <Button onClick={() => setShowCreateProductDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm sản phẩm
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3 mb-6">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm sản phẩm..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Danh mục" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả danh mục</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="overflow-hidden">
                    <div className="aspect-video relative bg-muted">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="object-cover w-full h-full"
                      />
                      {product.popular && (
                        <Badge className="absolute top-2 right-2">
                          <Star className="h-3 w-3 mr-1" />
                          Phổ biến
                        </Badge>
                      )}
                      {!product.available && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Badge variant="destructive">Hết hàng</Badge>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold line-clamp-1">{product.name}</h3>
                          <Badge variant="outline">{product.categoryName}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {product.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-primary">
                            {formatCurrency(product.basePrice)}
                          </span>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <TrendingUp className="h-3 w-3" />
                            {product.soldCount} đã bán
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedProduct(product)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => editProduct(product)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleProductAvailability(product.id)}
                          >
                            {product.available ? "Ẩn" : "Hiện"}
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Bạn có chắc chắn muốn xóa sản phẩm "{product.name}"?
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Hủy</AlertDialogCancel>
                                <AlertDialogAction onClick={() => deleteProduct(product.id)}>
                                  Xóa
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Danh mục sản phẩm</CardTitle>
                <Button onClick={() => setShowCreateCategoryDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm danh mục
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tên danh mục</TableHead>
                    <TableHead>Mô tả</TableHead>
                    <TableHead>Số sản phẩm</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">{category.name}</TableCell>
                      <TableCell>{category.description}</TableCell>
                      <TableCell>
                        {products.filter(p => p.categoryId === category.id).length} sản phẩm
                      </TableCell>
                      <TableCell>
                        <Badge variant={category.active ? "default" : "secondary"}>
                          {category.active ? "Hoạt động" : "Tạm dừng"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Bạn có chắc chắn muốn xóa danh mục "{category.name}"?
                                  Hành động này không thể hoàn tác.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Hủy</AlertDialogCancel>
                                <AlertDialogAction onClick={() => deleteCategory(category.id)}>
                                  Xóa
                                </AlertDialogAction>
                              </AlertDialogFooter>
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
        </TabsContent>

        {/* Sizes Tab */}
        <TabsContent value="sizes" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Size sản phẩm</CardTitle>
                <Button onClick={() => setShowCreateSizeDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm size
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tên size</TableHead>
                    <TableHead>Mô tả</TableHead>
                    <TableHead>Hệ số giá</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sizes.map((size) => (
                    <TableRow key={size.id}>
                      <TableCell className="font-medium">{size.name}</TableCell>
                      <TableCell>{size.description}</TableCell>
                      <TableCell>x{size.multiplier}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Bạn có chắc chắn muốn xóa size "{size.name}"?
                                  Hành động này sẽ xóa size khỏi tất cả sản phẩm.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Hủy</AlertDialogCancel>
                                <AlertDialogAction onClick={() => deleteSize(size.id)}>
                                  Xóa
                                </AlertDialogAction>
                              </AlertDialogFooter>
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
        </TabsContent>

        {/* Toppings Tab */}
        <TabsContent value="toppings" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Topping và addon</CardTitle>
                <Button onClick={() => setShowCreateToppingDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm topping
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tên topping</TableHead>
                    <TableHead>Nhóm</TableHead>
                    <TableHead>Giá</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {toppings.map((topping) => (
                    <TableRow key={topping.id}>
                      <TableCell className="font-medium">{topping.name}</TableCell>
                      <TableCell>{topping.category}</TableCell>
                      <TableCell>{formatCurrency(topping.price)}</TableCell>
                      <TableCell>
                        <Badge
                          variant={topping.available ? "default" : "secondary"}
                          className="cursor-pointer"
                          onClick={() => toggleToppingAvailability(topping.id)}
                        >
                          {topping.available ? "Có sẵn" : "Hết"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Bạn có chắc chắn muốn xóa topping "{topping.name}"?
                                  Hành động này sẽ xóa topping khỏi tất cả sản phẩm.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Hủy</AlertDialogCancel>
                                <AlertDialogAction onClick={() => deleteTopping(topping.id)}>
                                  Xóa
                                </AlertDialogAction>
                              </AlertDialogFooter>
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
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <CreateProductDialog />
      <EditProductDialog />
      <CreateCategoryDialog />
      <CreateSizeDialog />
      <CreateToppingDialog />
    </div>
  );
}
