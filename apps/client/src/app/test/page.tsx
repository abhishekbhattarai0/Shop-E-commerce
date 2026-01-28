import { auth } from "@clerk/nextjs/server";
import React from "react";

const page = async () => {
  const { getToken } = await auth();
  const token = await getToken();
  const resProduct = await fetch("http://localhost:8000/test", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const dataProduct = await resProduct.json();
  console.log("Data:", dataProduct);

    const resorder = await fetch("http://localhost:8001/test", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const dataorder = await resorder.json();
  console.log("Data:", dataorder);
      const resPayment = await fetch("http://localhost:8002/test", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const datapayment= await resPayment.json();
  console.log("datapayment:", datapayment);
  return <div>{/* {data} */}</div>;
};

export default page;
