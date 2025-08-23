import {Button} from "@/components/ui/button";
import {ArrowLeft} from "lucide-react";
import {ProductHeroInfo, ProductImageGallery} from ".";

const product = {
    rating: 4.8,
    reviews: 127,
    description: 'کیت کامل PCB به همراه تمامی قطعات لازم برای ساخت کیبورد اسپلیت Corne V3. دارای پشتیبانی از سوئیچ‌های هات‌سواپ، نورپردازی RGB زیرین و سازگاری با Pro Micro.',
    price: 1200000,
    originalPrice: 1500000,
    inStock: true,
    stockCount: 12,

}


export function ProductHero() {
    return <section className="px-4 py-8">
        <Button variant="ghost" className="mb-6">
            <span>همه محصولات</span>
            <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ProductImageGallery />
            <ProductHeroInfo product={product} />
        </div>
    </section>
}
