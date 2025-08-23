import {Badge} from "@/components/ui";
import {Star} from "@/components/icons";
import {ProductControls, type ProductProps} from ".";

export function ProductHeroInfo(props: ProductProps) {
    const {product} = props;

    const productRate = <>
        {Array.from({ length: 5 }).map((_, i) => (
            <Star
                key={i}
                className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-400'
                }`}
            />
        ))}
        {!!Math.floor(product.rating) && <span className="ms-2 font-medium">{product.rating}</span>}
        <span className="text-muted-foreground ms-1">({product.reviews ? `${product.reviews} دیدگاه` : 'بدون دیدگاه'})</span>
    </>

    const productPrice = <>
    {product.originalPrice && (
        <span className="text-lg text-muted-foreground line-through">
            { product.originalPrice }تومان
        </span>
    )}
        <div className="flex flex-wrap items-center gap-1 mt-1">
            <span className="text-3xl font-bold me-2">{product.price}تومان</span>
            {product.originalPrice && (
                <Badge variant="destructive">
                    {`${product.originalPrice - product.price} تومان تخفیف`}
                </Badge>
            )}
        </div>
    </>

    const productStock = <>
    {product.inStock
        ? (
            <>
                <span className="h-2 w-2 bg-green-500 rounded-full" />
                <span className="text-green-600">{`موجود (${product.stockCount} عدد)`}</span>
            </>
        ) : (
            <>
                <span className="h-2 w-2 bg-red-500 rounded-full" />
                <span className="text-red-600">ناموجود</span>
            </>
        )
    }
    </>


    return <div className="space-y-6">
        <div className="">
            <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="secondary">
                    sdfsd
                </Badge>
                <Badge variant="secondary">
                    sdfsd
                </Badge>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">کیت PCB کیبورد Corne</h1>
            <div className="flex items-center gap-0.5 mb-4">
                { productRate }
            </div>
            <p className="text-muted-foreground">{product.description}</p>
        </div>
        <div className="space-y-2">
            <div>
                {productPrice}
            </div>
            <div className="flex items-center gap-2 text-sm">
                {productStock}
            </div>
        </div>
        <ProductControls product={product} />

    </div>
}
