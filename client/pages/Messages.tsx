import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Send, 
  Search, 
  MessageSquare,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Star,
  Archive,
  Trash2,
  Flag,
  Clock,
  CheckCircle,
  Circle,
  Plus,
  Filter
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  timestamp: string;
  isFromCustomer: boolean;
  isRead: boolean;
  attachments?: string[];
}

interface Conversation {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAvatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: "active" | "resolved" | "pending";
  priority: "low" | "medium" | "high";
  category: "order" | "complaint" | "inquiry" | "support";
  assignedTo?: string;
  messages: Message[];
  channel: "website" | "facebook" | "zalo" | "phone";
}

interface Template {
  id: string;
  title: string;
  content: string;
  category: string;
  usageCount: number;
}

const mockConversations: Conversation[] = [
  {
    id: "CONV-001",
    customerName: "Nguyễn Văn An",
    customerPhone: "0901234567",
    lastMessage: "Đơn hàng của tôi giao khi nào vậy ạ?",
    lastMessageTime: "14:30",
    unreadCount: 2,
    status: "pending",
    priority: "medium",
    category: "order",
    channel: "website",
    messages: [
      {
        id: "1",
        content: "Chào shop, tôi vừa đặt đơn hàng #ORD-2024-0001",
        timestamp: "14:25",
        isFromCustomer: true,
        isRead: true
      },
      {
        id: "2",
        content: "Đơn hàng của tôi giao khi nào vậy ạ?",
        timestamp: "14:30",
        isFromCustomer: true,
        isRead: false
      }
    ]
  },
  {
    id: "CONV-002",
    customerName: "Trần Thị Bình",
    customerPhone: "0912345678",
    lastMessage: "Cảm ơn shop đã hỗ trợ!",
    lastMessageTime: "13:45",
    unreadCount: 0,
    status: "resolved",
    priority: "low",
    category: "support",
    channel: "facebook",
    messages: [
      {
        id: "3",
        content: "Tôi muốn thay đổi địa chỉ giao hàng",
        timestamp: "13:30",
        isFromCustomer: true,
        isRead: true
      },
      {
        id: "4",
        content: "Dạ, cho em xin mã đơn hàng để kiểm tra ạ",
        timestamp: "13:32",
        isFromCustomer: false,
        isRead: true
      },
      {
        id: "5",
        content: "Mã đơn: ORD-2024-0002",
        timestamp: "13:33",
        isFromCustomer: true,
        isRead: true
      },
      {
        id: "6",
        content: "Em đã cập nhật địa chỉ mới cho anh. Đơn hàng sẽ giao đến địa chỉ mới ạ",
        timestamp: "13:35",
        isFromCustomer: false,
        isRead: true
      },
      {
        id: "7",
        content: "Cảm ơn shop đã hỗ trợ!",
        timestamp: "13:45",
        isFromCustomer: true,
        isRead: true
      }
    ]
  },
  {
    id: "CONV-003",
    customerName: "Lê Văn Cường",
    customerPhone: "0923456789",
    lastMessage: "Món ăn không đúng như mô tả",
    lastMessageTime: "12:15",
    unreadCount: 1,
    status: "active",
    priority: "high",
    category: "complaint",
    channel: "zalo",
    messages: [
      {
        id: "8",
        content: "Món ăn không đúng như mô tả, tôi rất không hài lòng!",
        timestamp: "12:15",
        isFromCustomer: true,
        isRead: false
      }
    ]
  }
];

const mockTemplates: Template[] = [
  {
    id: "1",
    title: "Xác nhận đơn hàng",
    content: "Cảm ơn anh/chị đã đặt hàng. Đơn hàng #{ORDER_ID} đã được xác nhận và sẽ được giao trong vòng {DELIVERY_TIME}.",
    category: "order",
    usageCount: 45
  },
  {
    id: "2", 
    title: "Hỗ trợ khiếu nại",
    content: "Chúng tôi rất xin lỗi về sự bất tiện này. Chúng tôi sẽ kiểm tra và phản hồi lại anh/chị trong thời gian sớm nhất.",
    category: "complaint",
    usageCount: 23
  },
  {
    id: "3",
    title: "Cảm ơn phản hồi",
    content: "Cảm ơn anh/chị đã phản hồi. Ý kiến của anh/chị rất quan trọng để chúng tôi cải thiện dịch vụ.",
    category: "support",
    usageCount: 67
  },
  {
    id: "4",
    title: "Giải đáp thắc mắc",
    content: "Dạ, để trả lời câu hỏi của anh/chị: {ANSWER}. Nếu có thắc mắc gì khác, anh/chị cứ nhắn tin cho chúng tôi ạ.",
    category: "inquiry",
    usageCount: 34
  }
];

const statusConfig = {
  active: { label: "Đang xử lý", color: "default" },
  pending: { label: "Chờ phản hồi", color: "secondary" },
  resolved: { label: "Đã giải quyết", color: "default" }
};

const priorityConfig = {
  high: { label: "Cao", color: "destructive" },
  medium: { label: "Trung bình", color: "default" },
  low: { label: "Thấp", color: "secondary" }
};

const categoryConfig = {
  order: { label: "Đặt hàng", color: "default" },
  complaint: { label: "Khiếu nại", color: "destructive" },
  inquiry: { label: "Tư vấn", color: "default" },
  support: { label: "Hỗ trợ", color: "secondary" }
};

const channelConfig = {
  website: { label: "Website", color: "default" },
  facebook: { label: "Facebook", color: "default" },
  zalo: { label: "Zalo", color: "default" },
  phone: { label: "Điện thoại", color: "secondary" }
};

export default function Messages() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [templates, setTemplates] = useState<Template[]>(mockTemplates);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0]);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation?.messages]);

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      isFromCustomer: false,
      isRead: true
    };

    setConversations(conversations.map(conv => {
      if (conv.id === selectedConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, message],
          lastMessage: newMessage,
          lastMessageTime: message.timestamp
        };
      }
      return conv;
    }));

    setSelectedConversation({
      ...selectedConversation,
      messages: [...selectedConversation.messages, message],
      lastMessage: newMessage,
      lastMessageTime: message.timestamp
    });

    setNewMessage("");
  };

  const useTemplate = (template: Template) => {
    setNewMessage(template.content);
    setTemplates(templates.map(t => 
      t.id === template.id ? { ...t, usageCount: t.usageCount + 1 } : t
    ));
    setShowTemplateDialog(false);
  };

  const updateConversationStatus = (conversationId: string, status: Conversation['status']) => {
    setConversations(conversations.map(conv =>
      conv.id === conversationId ? { ...conv, status } : conv
    ));
    if (selectedConversation?.id === conversationId) {
      setSelectedConversation({ ...selectedConversation, status });
    }
  };

  const markAsRead = (conversationId: string) => {
    setConversations(conversations.map(conv =>
      conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
    ));
  };

  const filteredConversations = conversations.filter(conv => {
    return (
      (searchTerm === "" || 
       conv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
       conv.customerPhone.includes(searchTerm) ||
       conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (statusFilter === "all" || conv.status === statusFilter) &&
      (priorityFilter === "all" || conv.priority === priorityFilter)
    );
  });

  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tin Nhắn & Chat</h1>
          <p className="text-muted-foreground">
            Quản lý và tr��� lời tin nhắn khách hàng
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowTemplateDialog(true)}>
            <MessageSquare className="h-4 w-4 mr-2" />
            Template
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng cuộc trò chuyện</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{conversations.length}</div>
            <p className="text-xs text-muted-foreground">
              {conversations.filter(c => c.status === 'active').length} đang hoạt động
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chưa đọc</CardTitle>
            <Circle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalUnread}</div>
            <p className="text-xs text-muted-foreground">
              Cần phản hồi
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đã giải quyết</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {conversations.filter(c => c.status === 'resolved').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Hôm nay
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ưu tiên cao</CardTitle>
            <Flag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {conversations.filter(c => c.priority === 'high').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Cần xử lý gấp
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Chat Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Conversation List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Cuộc trò chuyện</CardTitle>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm cuộc trò chuyện..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="active">Đang xử lý</SelectItem>
                    <SelectItem value="pending">Chờ phản hồi</SelectItem>
                    <SelectItem value="resolved">Đã giải quyết</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Ưu tiên" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="high">Cao</SelectItem>
                    <SelectItem value="medium">Trung bình</SelectItem>
                    <SelectItem value="low">Thấp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[400px]">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`p-4 border-b cursor-pointer hover:bg-muted/50 transition-colors ${
                    selectedConversation?.id === conversation.id ? 'bg-muted' : ''
                  }`}
                  onClick={() => {
                    setSelectedConversation(conversation);
                    markAsRead(conversation.id);
                  }}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={conversation.customerAvatar} />
                      <AvatarFallback>{conversation.customerName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium truncate">{conversation.customerName}</h3>
                        <div className="flex items-center gap-1">
                          {conversation.unreadCount > 0 && (
                            <Badge variant="destructive" className="text-xs">
                              {conversation.unreadCount}
                            </Badge>
                          )}
                          <span className="text-xs text-muted-foreground">
                            {conversation.lastMessageTime}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {conversation.lastMessage}
                      </p>
                      <div className="flex gap-1 mt-2">
                        <Badge variant={statusConfig[conversation.status].color as any} className="text-xs">
                          {statusConfig[conversation.status].label}
                        </Badge>
                        <Badge variant={priorityConfig[conversation.priority].color as any} className="text-xs">
                          {priorityConfig[conversation.priority].label}
                        </Badge>
                        <Badge variant={channelConfig[conversation.channel].color as any} className="text-xs">
                          {channelConfig[conversation.channel].label}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={selectedConversation.customerAvatar} />
                      <AvatarFallback>{selectedConversation.customerName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium">{selectedConversation.customerName}</h3>
                      <div className="flex items-center gap-2">
                        <Phone className="h-3 w-3" />
                        <span className="text-sm text-muted-foreground">
                          {selectedConversation.customerPhone}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select
                      value={selectedConversation.status}
                      onValueChange={(value) => updateConversationStatus(selectedConversation.id, value as Conversation['status'])}
                    >
                      <SelectTrigger className="w-auto">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Đang xử lý</SelectItem>
                        <SelectItem value="pending">Chờ phản hồi</SelectItem>
                        <SelectItem value="resolved">Đã giải quyết</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="ghost" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="p-0">
                <ScrollArea className="h-[350px]">
                  <div className="p-4 space-y-4">
                    {selectedConversation.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.isFromCustomer ? 'justify-start' : 'justify-end'}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg p-3 ${
                            message.isFromCustomer
                              ? 'bg-muted text-foreground'
                              : 'bg-primary text-primary-foreground'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs opacity-70">{message.timestamp}</span>
                            {!message.isFromCustomer && (
                              <div className="ml-2">
                                {message.isRead ? (
                                  <CheckCircle className="h-3 w-3 opacity-70" />
                                ) : (
                                  <Circle className="h-3 w-3 opacity-70" />
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Message Input */}
              <div className="border-t p-4">
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <Textarea
                      placeholder="Nhập tin nhắn..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage();
                        }
                      }}
                      className="min-h-[60px] resize-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setShowTemplateDialog(true)}>
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <CardContent className="flex items-center justify-center h-full">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium">Chọn cuộc trò chuyện</h3>
                <p className="text-muted-foreground">
                  Chọn một cuộc trò chuyện để bắt đầu nhắn tin
                </p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>

      {/* Template Dialog */}
      <Dialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Template tin nhắn</DialogTitle>
            <DialogDescription>
              Chọn template có sẵn để trả lời nhanh
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-2">
              {templates.map((template) => (
                <Card key={template.id} className="cursor-pointer hover:bg-muted/50" onClick={() => useTemplate(template)}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{template.title}</h4>
                      <Badge variant="outline">{template.usageCount} lần sử dụng</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{template.content}</p>
                    <Badge variant="secondary" className="mt-2">
                      {categoryConfig[template.category as keyof typeof categoryConfig]?.label}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setShowTemplateDialog(false)}>
                Đóng
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Tạo template mới
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
