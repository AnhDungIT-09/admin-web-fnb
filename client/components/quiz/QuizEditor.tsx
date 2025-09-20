import React, { useState, useEffect } from "react";
import { Dialog as RadixDialog, DialogContent as RadixDialogContent, DialogHeader as RadixDialogHeader, DialogTitle as RadixDialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Plus, Trash2, CheckCircle } from "lucide-react";

interface QuizEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialQuiz?: any | null;
  document?: any | null;
  onSave: (quiz: any) => void;
}

function genId(prefix = "Q") {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export default function QuizEditor({ open, onOpenChange, initialQuiz, document, onSave }: QuizEditorProps) {
  const [title, setTitle] = useState(initialQuiz?.title || (document ? `Bài kiểm tra: ${document.title}` : "Bài kiểm tra mới"));
  const [description, setDescription] = useState(initialQuiz?.description || "");
  const [category, setCategory] = useState(initialQuiz?.category || "");
  const [questions, setQuestions] = useState<any[]>(initialQuiz?.questions?.length ? initialQuiz.questions : []);

  useEffect(() => {
    if (open) {
      setTitle(initialQuiz?.title || (document ? `Bài kiểm tra: ${document.title}` : "Bài kiểm tra mới"));
      setDescription(initialQuiz?.description || "");
      setCategory(initialQuiz?.category || "");
      setQuestions(initialQuiz?.questions?.length ? initialQuiz.questions : []);
    }
  }, [open, initialQuiz, document]);

  function addQuestion() {
    const q = { id: genId("Q"), question: "", options: ["", ""], correctAnswer: "" };
    setQuestions((prev) => [...prev, q]);
  }

  function updateQuestion(idx: number, patch: Partial<any>) {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  }

  function removeQuestion(idx: number) {
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  }

  function addOption(qIdx: number) {
    setQuestions((prev) => prev.map((q, i) => (i === qIdx ? { ...q, options: [...(q.options || []), ""] } : q)));
  }

  function updateOption(qIdx: number, optIdx: number, value: string) {
    setQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qIdx) return q;
        const opts = [...(q.options || [])];
        opts[optIdx] = value;
        return { ...q, options: opts };
      }),
    );
  }

  function removeOption(qIdx: number, optIdx: number) {
    setQuestions((prev) => prev.map((q, i) => (i === qIdx ? { ...q, options: q.options.filter((_: any, oi: number) => oi !== optIdx) } : q)));
  }

  function validate() {
    if (!title.trim()) {
      toast({ title: "Lỗi", description: "Tiêu đề bài kiểm tra không được để trống" });
      return false;
    }
    if (!questions.length) {
      toast({ title: "Lỗi", description: "Phải có ít nhất 1 câu hỏi" });
      return false;
    }

    for (const q of questions) {
      if (!q.question || !q.question.trim()) {
        toast({ title: "Lỗi", description: "Tất cả câu hỏi phải có nội dung" });
        return false;
      }
      if (!q.options || q.options.length < 2) {
        toast({ title: "Lỗi", description: "Câu hỏi trắc nghiệm cần ít nhất 2 đáp án" });
        return false;
      }
      const opts = q.options.map((o: string) => o.trim()).filter(Boolean);
      const unique = new Set(opts);
      if (unique.size !== opts.length) {
        toast({ title: "Lỗi", description: "Không có đáp án trùng lặp" });
        return false;
      }
      if (!q.correctAnswer || !q.options.includes(q.correctAnswer)) {
        toast({ title: "Lỗi", description: "Cần chọn đúng 1 đáp án cho mỗi câu" });
        return false;
      }
    }

    return true;
  }

  function handleSave() {
    if (!validate()) return;
    const quiz = {
      id: initialQuiz?.id || genId("QUIZ"),
      title: title.trim(),
      description: description.trim(),
      category,
      documentId: document?.id || initialQuiz?.documentId,
      questions: questions.map((q) => ({ id: q.id || genId("Q"), question: q.question, options: q.options.map((o: string) => o.trim()), correctAnswer: q.correctAnswer })),
      createdBy: initialQuiz?.createdBy || "Admin",
      createdAt: initialQuiz?.createdAt || new Date().toISOString(),
    };

    onSave(quiz);
  }

  return (
    <RadixDialog open={open} onOpenChange={onOpenChange}>
      <RadixDialogContent className="max-w-3xl">
        <RadixDialogHeader>
          <RadixDialogTitle>{initialQuiz ? "Chỉnh sửa bài kiểm tra" : "Tạo bài kiểm tra"}</RadixDialogTitle>
        </RadixDialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Tiêu đề</Label>
              <Input value={title} onChange={(e: any) => setTitle(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label>Danh mục</Label>
              <Input value={category} onChange={(e: any) => setCategory(e.target.value)} placeholder="Ví dụ: Nội quy, An toàn" />
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Mô tả</Label>
            <Textarea value={description} onChange={(e: any) => setDescription(e.target.value)} />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Câu hỏi</h4>
              <Button variant="outline" size="sm" onClick={addQuestion}>
                <Plus className="h-4 w-4 mr-2" /> Thêm câu hỏi
              </Button>
            </div>

            <div className="max-h-72 overflow-auto space-y-3">
              {questions.length === 0 && <div className="text-sm text-muted-foreground">Chưa có câu hỏi nào</div>}

              {questions.map((q, qi) => (
                <div key={q.id} className="p-3 border rounded space-y-2">
                  <div className="w-full">
                    <Label>Câu hỏi</Label>
                    <Input value={q.question} onChange={(e: any) => updateQuestion(qi, { question: e.target.value })} />
                  </div>

                  <div className="space-y-2">
                    <Label>Đáp án</Label>
                    <div className="space-y-2">
                      {q.options.map((opt: string, oi: number) => (
                        <div key={oi} className="flex items-center gap-2">
                          <input type="radio" name={`correct-${q.id}`} checked={q.correctAnswer === opt} onChange={() => updateQuestion(qi, { correctAnswer: opt })} />
                          <Input value={opt} onChange={(e: any) => updateOption(qi, oi, e.target.value)} />
                          <Button variant="ghost" size="sm" onClick={() => removeOption(qi, oi)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}

                      <Button variant="outline" size="sm" onClick={() => addOption(qi)}>
                        Thêm đáp án
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button variant="ghost" size="sm" onClick={() => removeQuestion(qi)}>
                      <Trash2 className="h-4 w-4 mr-1" /> Xóa
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Hủy
          </Button>
          <Button onClick={handleSave}>
            <CheckCircle className="h-4 w-4 mr-2" />Lưu
          </Button>
        </div>
      </RadixDialogContent>
    </RadixDialog>
  );
}
