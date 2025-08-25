"use client";

import Product from "@/src/Product";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((v) => setData((prev) => [...v.products]));
  }, []);

  return (
    <div className="grid grid-cols-4">
      {data.map((v, i) => (
        <Link key={i} href={`/${v.id}`}>
          <Product thumbnail={v.thumbnail} title={v.title} price={v.price} rating={v.rating} />
        </Link>
      ))}
    </div>
  );
}
