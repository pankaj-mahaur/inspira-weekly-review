import Link from "next/link";
import { mainButton } from "@/components/ui/button-styles";

export function StartLink() {
  return (
    <Link href="/" className={`${mainButton} py-3 text-lg max-sm:w-full`}>
      Start this week&apos;s review
    </Link>
  );
}
