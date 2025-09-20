import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Construction, ArrowRight } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  features?: string[];
}

export default function PlaceholderPage({ title, description, features = [] }: PlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>

      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <Construction className="h-10 w-10 text-muted-foreground" />
          </div>
          <CardTitle>Trang đang được phát triển</CardTitle>
          <CardDescription>
            Chức năng này đang được xây dựng và sẽ sớm có mặt trong hệ thống
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {features.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Các tính năng sẽ có:</h3>
              <ul className="space-y-2">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-primary" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="text-center pt-4">
            <Button onClick={() => window.history.back()}>
              Quay lại
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
