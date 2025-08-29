"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState, ChangeEvent } from "react";
import { Buteegdhuun } from "./_Components/Buteegdhuun";
import { CartButeegdhuun } from "./_Components/CartButeegdhuun";
export type Product = {
  id: number;
  ProductName: string;
  Price: number;
  Stock: number;
};

type CartItem = {
  id: number;
  ProductName: string;
  Price: number;
  count: number;
};

type InputValue = {
  ProductName: string;
  Price: string;
  Stock: string;
};

const Page = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [inputValue, setInputValue] = useState<InputValue>({
    ProductName: "",
    Price: "",
    Stock: "",
  });
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleInputValue = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputValue({ ...inputValue, [name]: value });
  };

  const addToProducts = () => {
    const newProduct: Product = {
      ...inputValue,
      id: Date.now(),
      Price: Number(inputValue.Price),
      Stock: Number(inputValue.Stock),
    };
    setProducts([...products, newProduct]);
    setInputValue({
      ProductName: "",
      Price: "",
      Stock: "",
    });
  };

  const deleteProduct = (productId: number) => {
    setProducts(products.filter((product) => product.id !== productId));
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  const handleCountChange = (
    e: ChangeEvent<HTMLInputElement>,
    cartProductId: number
  ) => {
    const { value } = e.target;
    const newCount = Number(value);
    const CurrentProduct = cartItems.find((item) => item.id === cartProductId);
    const difference = newCount - CurrentProduct!.count;
    setProducts((previous) =>
      previous.map((product) =>
        product.id === cartProductId
          ? { ...product, Stock: product.Stock - difference }
          : product
      )
    );
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === cartProductId ? { ...item, count: newCount } : item
      )
    );
  };

  const addToCartItems = (product: Product) => {
    const newAddToCartItem: CartItem = {
      ProductName: product.ProductName,
      Price: product.Price,
      id: product.id,
      count: 1,
    };

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === newAddToCartItem.id);
      if (existing) {
        return prev.map((item) =>
          item.id === newAddToCartItem.id
            ? { ...item, count: item.count + 1 }
            : item
        );
      } else {
        return [...prev, newAddToCartItem];
      }
    });

    setProducts((prev) =>
      prev.map((prevs) =>
        prevs.id === newAddToCartItem.id
          ? { ...prevs, Stock: prevs.Stock - 1 }
          : prevs
      )
    );
  };
  return (
    <div>
      <div className="text-2xl font-bold flex justify-center mt-5">
        Product Store
      </div>
      <div>
        <div className=" flex justify-center mt-5">
          <Card className=" flex justify-center w-180 h-30">
            <div className="flex justify-center">Add product</div>
            <div className="flex justify-center items-center gap-2">
              <Input
                placeholder="Product Name"
                name="ProductName"
                value={inputValue.ProductName}
                onChange={handleInputValue}
                className="border border-black h-7 w-50"
              />
              <Input
                placeholder="Price"
                name="Price"
                value={inputValue.Price}
                onChange={handleInputValue}
                className="border border-black h-7 w-50 "
              />
              <Input
                placeholder="Stock"
                name="Stock"
                value={inputValue.Stock}
                onChange={handleInputValue}
                className="border border-black  h-7 w-50"
              />
              <Button className="h-7 w-10" onClick={addToProducts}>
                Add
              </Button>
            </div>
          </Card>
        </div>
        <div className="flex justify-around mt-4">
          <div>
            <div>
              <div>Products ({products.length})</div>
              <div>
                {products.map((product) => {
                  return (
                    <Buteegdhuun
                      key={product.id}
                      product={product}
                      addToCartItems={addToCartItems}
                      deleteProduct={deleteProduct}
                    />
                  );
                })}
              </div>
            </div>
          </div>
          <div>
            <div>Cart ({cartItems.length} items)</div>
            {cartItems.map((item) => {
              return (
                <CartButeegdhuun
                  item={item}
                  key={item.id}
                  handleCountChange={handleCountChange}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
