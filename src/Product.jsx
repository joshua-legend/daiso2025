import Image from "next/image";

const Product = ({ thumbnail, title, price, rating }) => {
  return (
    <div className="flex flex-col gap-1 justify-center items-center">
      <Image src={thumbnail} alt={"없음"} width={100} height={100} />
      <span>{title}</span>
      <span>price:{price}</span>
      <span>rating:{rating}</span>
    </div>
  );
};

export default Product;
