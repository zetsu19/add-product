import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Product } from "../page";

type ProductProp = {
  key: number;
  product: Product;
  addToCartItems: (product: Product) => void;
  deleteProduct: (productId: number) => void;
};

export const Buteegdhuun = ({
  product,
  addToCartItems,
  deleteProduct,
}: ProductProp) => {
  return (
    <div>
      <Card className="h-39 w-71 mt-5">
        <div className="flex justify-center">
          <div>
            <div className="flex">Product Name: {product.ProductName}</div>
            <div>
              <div>Price: {product.Price}₮</div>
              <div>Stock: {product.Stock}</div>
            </div>
            <div className="flex gap-1">
              <Button
                className="h-7 w-22 "
                onClick={() => addToCartItems(product)}
                disabled={product.Stock <= 0}
              >
                Add to Cart
              </Button>
              <Button className="h-7 w-10">Edit</Button>
              <Button
                className="h-7 w-12"
                onClick={() => deleteProduct(product.id)}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
