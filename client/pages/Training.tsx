import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Book,
  Video,
  FileText,
  Download,
  Upload,
  Play,
  CheckCircle,
  Star,
  Award,
  Users,
  Target
} from "lucide-react";

import QuizEditor from "@/components/quiz/QuizEditor";
import { toast } from "@/hooks/use-toast";
import React, { useState } from "react";

interface TrainingDocument {
  id: string;
  title: string;
  category: "policy" | "process" | "recipe" | "safety" | "customer_service";
  description: string;
  content: string;
  attachments: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  status: "draft" | "published" | "archived";
  views: number;
}

interface Quiz {
  id: string;
  title: string;
  description: string;
  documentId?: string;
  questions: Question[];
  createdBy: string;
  createdAt: string;
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

interface TrainingProgress {
  id: string;
  employeeId: string;
  employeeName: string;
  enrolledAt: string;
  startedAt?: string;
  completedAt?: string;
  progress: number; // percentage
  currentLesson: number;
  quizScores: any[];
  status: "not_started" | "in_progress" | "completed" | "failed";
}

const mockDocuments: TrainingDocument[] = [
  {
    id: "DOC-001",
    title: "Nội quy làm việc",
    category: "policy",
    description: "Quy định chung về giờ làm việc, trang phục và hành vi",
    content: "Nội dung nội quy làm việc...",
    attachments: ["noi-quy.pdf"],
    createdBy: "Nguyễn Thị Mai",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
    status: "published",
    views: 45
  },
  {
    id: "DOC-002",
    title: "Quy trình phục vụ khách hàng",
    category: "customer_service",
    description: "Hướng dẫn cách tiếp đón và phục vụ khách hàng chuyên nghiệp",
    content: "Quy trình phục vụ khách hàng...",
    attachments: ["phuc-vu-khach.pdf", "video-demo.mp4"],
    createdBy: "Trần Văn An",
    createdAt: "2024-01-10",
    updatedAt: "2024-01-18",
    status: "published",
    views: 67
  },
  {
    id: "DOC-003",
    title: "Công thức Bún bò Huế chuẩn",
    category: "recipe",
    description: "Công thức chi tiết để nấu bún bò Huế theo tiêu chuẩn nhà hàng",
    content: "Nguyên liệu và cách chế biến...",
    attachments: ["cong-thuc-bun-bo-hue.pdf"],
    createdBy: "Lê Văn Cường",
    createdAt: "2024-01-12",
    updatedAt: "2024-01-12",
    status: "published",
    views: 23
  },
  {
    id: "DOC-004",
    title: "An toàn vệ sinh thực phẩm",
    category: "safety",
    description: "Quy định về an toàn và vệ sinh trong chế biến thực phẩm",
    content: "Các nguyên tắc an toàn vệ sinh...",
    attachments: ["an-toan-ve-sinh.pdf", "checklist.xlsx"],
    createdBy: "Phạm Thị Lan",
    createdAt: "2024-01-08",
    updatedAt: "2024-01-16",
    status: "published",
    views: 89
  }
];

const mockQuizzes: Quiz[] = [
  {
    id: "QUIZ-001",
    title: "Kiểm tra nội quy làm việc",
    description: "Bài kiểm tra về nội quy và quy định của công ty",
    documentId: "DOC-001",
    questions: [
      {
        id: "Q1",
        question: "Giờ làm việc chính thức của nhà hàng là?",
        options: ["6:00 - 22:00", "7:00 - 23:00", "8:00 - 24:00", "24/7"],
        correctAnswer: "6:00 - 22:00"
      }
    ],
    createdBy: "Nguyễn Thị Mai",
    createdAt: "2024-01-15"
  }
];

const mockProgress: TrainingProgress[] = [
  {
    id: "PROG-001",
    employeeId: "EMP-001",
    employeeName: "Nguyễn Văn An",
    enrolledAt: "2024-01-15",
    startedAt: "2024-01-15",
    completedAt: "2024-01-18",
    progress: 100,
    currentLesson: 3,
    quizScores: [],
    status: "completed"
  }
];

export default function Training() {
  const [documents, setDocuments] = useState<TrainingDocument[]>(mockDocuments);
  const [quizzes, setQuizzes] = useState<Quiz[]>(mockQuizzes);
  const [progress, setProgress] = useState<TrainingProgress[]>(mockProgress);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("documents");

  const [showCreateDocumentDialog, setShowCreateDocumentDialog] = useState(false);
  const [showCreateQuizDialog, setShowCreateQuizDialog] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<TrainingDocument | null>(null);
  const [editingQuiz, setEditingQuiz] = useState<Quiz | null>(null);

  const handleSaveQuiz = (quiz: Quiz) => {
    // ensure one quiz per document
    setQuizzes(prev => {
      if (quiz.documentId) {
        const filtered = prev.filter(q => q.id !== quiz.id && q.documentId !== quiz.documentId);
        const exists = prev.find(q => q.id === quiz.id);
        if (exists) return prev.map(q => (q.id === quiz.id ? quiz : q));
        return [quiz, ...filtered];
      }
      const exists = prev.find(q => q.id === quiz.id);
      if (exists) return prev.map(q => (q.id === quiz.id ? quiz : q));
      return [quiz, ...prev];
    });

    toast({ title: "Lưu bài kiểm tra", description: "Bài kiểm tra đã được lưu" });
    setShowCreateQuizDialog(false);
    setSelectedDocument(null);
    setEditingQuiz(null);
  };

  const getCategoryBadge = (category: string) => {
    const colors: Record<string, string> = {
      policy: "bg-blue-100 text-blue-800",
      process: "bg-green-100 text-green-800",
      recipe: "bg-orange-100 text-orange-800",
      safety: "bg-red-100 text-red-800",
      customer_service: "bg-purple-100 text-purple-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const totalDocuments = documents.length;
  const totalQuizzes = quizzes.length;
  const completedTrainings = progress.filter(p => p.status === "completed").length;

  const CreateDocumentDialog = () => (
    <Dialog open={showCreateDocumentDialog} onOpenChange={setShowCreateDocumentDialog}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Tạo tài liệu mới</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="docTitle">Tiêu đề</Label>
              <Input id="docTitle" placeholder="Nhập tiêu đề tài liệu" />
            </div>
            <div className="grid gap-2">
              <Label>Danh mục</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="policy">Nội quy</SelectItem>
                  <SelectItem value="process">Quy trình</SelectItem>
                  <SelectItem value="recipe">Công thức</SelectItem>
                  <SelectItem value="safety">An toàn</SelectItem>
                  <SelectItem value="customer_service">Phục vụ khách hàng</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="docDescription">Mô tả</Label>
            <Textarea id="docDescription" placeholder="Mô tả ngắn gọn về tài liệu" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="docContent">Nội dung</Label>
            <Textarea id="docContent" rows={6} placeholder="Nội dung chi tiết của tài liệu" />
          </div>
          <div className="grid gap-2">
            <Label>Tệp đính kèm</Label>
            <div className="flex gap-2">
              <Input type="file" multiple accept=".pdf,.doc,.docx,.mp4,.mp3" />
              <Button variant="outline">
                <Upload className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setShowCreateDocumentDialog(false)}>
            Hủy
          </Button>
          <Button onClick={() => setShowCreateDocumentDialog(false)}>
            Tạo tài liệu
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Đào Tạo & Quy Trình</h1>
          <p className="text-muted-foreground">Quản lý tài liệu đào tạo và quy trình làm việc</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tài liệu</CardTitle>
            <Book className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDocuments}</div>
            <p className="text-xs text-muted-foreground">{documents.filter(d => d.status === "published").length} đã xuất bản</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bài kiểm tra</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalQuizzes}</div>
            <p className="text-xs text-muted-foreground">Đánh giá kiến thức</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hoàn thành</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedTrainings}</div>
            <p className="text-xs text-muted-foreground">Đào tạo hoàn thành</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="documents">Tài liệu</TabsTrigger>
          <TabsTrigger value="quizzes">Kiểm tra</TabsTrigger>
          <TabsTrigger value="progress">Tiến độ</TabsTrigger>
          <TabsTrigger value="reports">Báo cáo</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Thư viện tài liệu</CardTitle>
                <Button onClick={() => setShowCreateDocumentDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Tạo tài liệu
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3 mb-6">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Tìm kiếm tài liệu..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-8" />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Danh mục" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả danh mục</SelectItem>
                    <SelectItem value="policy">Nội quy</SelectItem>
                    <SelectItem value="process">Quy trình</SelectItem>
                    <SelectItem value="recipe">Công thức</SelectItem>
                    <SelectItem value="safety">An toàn</SelectItem>
                    <SelectItem value="customer_service">Phục vụ KH</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="published">Đã xuất bản</SelectItem>
                    <SelectItem value="draft">Nháp</SelectItem>
                    <SelectItem value="archived">Lưu trữ</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {documents.map((doc) => (
                  <Card key={doc.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg line-clamp-1">{doc.title}</CardTitle>
                          <div className="flex gap-2 mt-2">
                            <Badge className={getCategoryBadge(doc.category)}>
                              {doc.category === "policy" && "Nội quy"}
                              {doc.category === "process" && "Quy trình"}
                              {doc.category === "recipe" && "Công thức"}
                              {doc.category === "safety" && "An toàn"}
                              {doc.category === "customer_service" && "Phục vụ KH"}
                            </Badge>
                            {/* status */}
                            <Badge variant="outline">{doc.status}</Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{doc.description}</p>
                      <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
                        <span>{doc.views} lượt xem</span>
                        <span>{doc.createdAt}</span>
                      </div>
                      <div className="flex gap-2">
                        {/* View/edit for documents are not used yet - disable */}
                        <Button variant="outline" size="sm" className="flex-1" disabled>
                          <Eye className="h-4 w-4 mr-1" />
                          Xem
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => { const docQuiz = quizzes.find(q => q.documentId === doc.id); setSelectedDocument(doc); setEditingQuiz(docQuiz || null); setShowCreateQuizDialog(true); }}>
                          <Target className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" disabled>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Bài kiểm tra</CardTitle>
                <Button onClick={() => setShowCreateQuizDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Tạo bài kiểm tra
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tiêu đề</TableHead>
                    <TableHead>Số câu hỏi</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {quizzes.map((quiz) => (
                    <TableRow key={quiz.id}>
                      <TableCell className="font-medium">{quiz.title}</TableCell>
                      <TableCell>{quiz.questions.length}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" disabled>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => { setEditingQuiz(quiz); setShowCreateQuizDialog(true); }}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Play className="h-4 w-4" />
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

        <TabsContent value="progress" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tiến độ đào tạo nhân viên</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nhân viên</TableHead>
                    <TableHead>Tiến độ</TableHead>
                    <TableHead>Bài học hiện tại</TableHead>
                    <TableHead>Ngày đăng k��</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead>Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {progress.map((prog) => (
                    <TableRow key={prog.id}>
                      <TableCell className="font-medium">{prog.employeeName}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={prog.progress} className="w-16" />
                          <span className="text-sm">{prog.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{prog.currentLesson}</TableCell>
                      <TableCell>{prog.enrolledAt}</TableCell>
                      <TableCell>{prog.status}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" disabled>
                            <Eye className="h-4 w-4" />
                          </Button>
                          {prog.status === "completed" && (
                            <Button variant="ghost" size="sm">
                              <Award className="h-4 w-4" />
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

        <TabsContent value="reports" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Báo cáo đào tạo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Tiến độ đào tạo nhân viên
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Báo cáo hiệu quả</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Thống kê sử dụng tài liệu
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <CreateDocumentDialog />
      <QuizEditor open={showCreateQuizDialog} onOpenChange={(open) => { setShowCreateQuizDialog(open); if (!open) { setSelectedDocument(null); setEditingQuiz(null); } }} initialQuiz={editingQuiz} document={selectedDocument} onSave={handleSaveQuiz} />
    </div>
  );
}
