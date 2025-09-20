import { error } from "@/utils/images";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center overflow-hidden">
      <Image src={error} className="object-cover w-auto h-[60vh]" alt="404" />
      <h1 className="text-4xl font-bold">
        Oops! The page you&#39;re looking for does not exist.
      </h1>
     
      <Link
        href="/"
        className="mt-4 btn btn-blue"
      >
        Go Home
      </Link>
    </div>
  );
}
