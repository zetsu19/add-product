import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import CartItem from "../page";
import { ChangeEvent } from "react";

type CartItem = any;
type ProductProp = {
  item: CartItem;
  key: number;
  handleCountChange: (
    e: ChangeEvent<HTMLInputElement>,
    cartProductId: number
  ) => void;
};

export const CartButeegdhuun = ({ item, handleCountChange }: ProductProp) => {
  return (
    <div>
      <Card className="flex mt-5 h-38 w-82 ">
        <div>
          <div className="ml-5 flex ">
            <div>
              <div>Product Name: {item.ProductName}</div>
              <div>Price: {item.Price}₮</div>
            </div>

            <Input
              type="number"
              value={item.count}
              min={1}
              onChange={(e) => handleCountChange(e, item.id)}
              className="border border-black  h-6 w-16 ml-10 mt-3"
            />
          </div>
          <div className="ml-5 text-2xl mt-3">
            Total: {item.count * item.Price} ₮
          </div>
        </div>
      </Card>
    </div>
  );
};
