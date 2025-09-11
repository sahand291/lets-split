import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui'

export function ProductDetailsSection() {
  return (
    <section className="mt-16">
      <div className="container mx-auto px-4">
        <Tabs dir="rtl" className="space-y-8" defaultValue="description">
          <TabsList className="w-full">
            <TabsTrigger value="description">توضیحات</TabsTrigger>
            <TabsTrigger value="specification">جزییات</TabsTrigger>
            <TabsTrigger value="included">محتویات</TabsTrigger>
            <TabsTrigger value="reviews">نظرات</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">توضیحات محصول</CardTitle>
              </CardHeader>
              <CardContent>
                ChatGPT said: کیت Corne V3 PCB یک پایهٔ ایده‌آل برای ساخت کیبورد
                اسپلیت شماست. این کیت شامل هرآنچه برای شروع نیاز دارید می‌شود:
                برد PCB باکیفیت همراه با قطعات از پیش لحیم‌کاری‌شده، دیودها،
                سوکت‌ها و دستورالعمل‌های مونتاژ دقیق. این برد از سوییچ‌های
                هات‌سوآپ پشتیبانی می‌کند، یعنی می‌توانید سوییچ‌ها را بدون
                لحیم‌کاری تعویض کنید. همچنین برای کسانی که می‌خواهند به ساخت خود
                جلوه‌ی بیشتری بدهند، نورپردازی RGB زیرین نیز پشتیبانی می‌شود.
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
