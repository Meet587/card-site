"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Custom404 = () => {
  const location = usePathname();

  console.log(
    "404 Error: User attempted to access non-existent route:",
    location
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-gray-600">Oops! Page not found</p>
        <Link href="/" className="text-blue-500 underline hover:text-blue-700">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default Custom404;
