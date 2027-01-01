import Image from "next/image";
import Link from "next/link";

export default function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Campus Clinic home">
      <Image src="/icon.svg" width={38} height={38} alt="" priority />
      Campus Clinic
    </Link>
  );
}
