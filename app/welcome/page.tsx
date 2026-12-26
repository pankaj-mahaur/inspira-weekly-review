import type { Metadata } from "next";
import Image from "next/image";
import icon from "@/app/icon.svg";
import { TextLink } from "@/components/ui/text-link";
import { Hero } from "@/components/welcome/hero";
import { Reasons } from "@/components/welcome/reasons";
import { StartLink } from "@/components/welcome/start-link";
import { Steps } from "@/components/welcome/steps";

export const metadata: Metadata = { title: "About" };

export default function WelcomePage() {
  return (
    <>
      <header className="mx-auto flex max-w-290 items-center gap-3 px-4 py-4 whitespace-nowrap lg:px-10 lg:py-6">
        <Image src={icon} alt="" className="size-9" />
        <p className="font-serif text-lg font-semibold sm:text-xl">Weekly Review</p>
        <TextLink href="/" className="ml-auto inline-flex min-h-11 items-center">
          Open the app
        </TextLink>
      </header>
      <main>
        <Hero />
        <Steps />
        <Reasons />
        <section className="px-4 py-14 text-center lg:py-20">
          <h2 className="mb-7 font-serif text-3xl font-semibold">Ready for this week?</h2>
          <StartLink />
        </section>
      </main>
      <footer className="border-t border-line">
        <p className="mx-auto max-w-290 px-4 pt-6 pb-36 text-sm text-quiet lg:px-10 lg:pb-24">
          A take-home project. All students are fictional.{" "}
          <TextLink href="https://github.com/pankaj-mahaur/inspira-weekly-review">
            See the code on GitHub
          </TextLink>
        </p>
      </footer>
    </>
  );
}
