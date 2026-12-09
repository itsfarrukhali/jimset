import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, ClipboardList, MapPin, Phone } from "lucide-react";
import BreadCrumb from "@/components/shared/BreadCrumb";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Fee Enquiries",
  description:
    "Visit the JIMSET Admissions Department in Nazimabad, Karachi, for admission fees, tuition fees, and any other fee enquiries.",
  alternates: { canonical: "https://jimset.com/admissions/fee-structure" },
};

export default function FeeStructurePage() {
  return (
    <>
      <section className="bg-primary-dark px-4 pb-16 pt-10 text-white md:pb-24">
        <div className="mx-auto max-w-6xl">
          <BreadCrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Admissions", href: "/admissions" },
              { label: "Fee Enquiries" },
            ]}
          />

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
                Fee Enquiries
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                Please visit the JIMSET Admissions Department on campus for
                current fee details and help with any fee-related questions.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-7 h-auto bg-gold px-5 py-3 text-primary-dark hover:bg-gold/90"
              >
                <a href="https://www.google.com/maps/dir/?api=1&destination=24.9259224%2C67.0283368">
                  Get campus directions <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-800 ring-1 ring-white/15">
              <Image
                src="/brand/jpi-building.jpeg"
                alt="Jinnah Polytechnic Institute campus, home of JIMSET"
                fill
                sizes="(min-width: 1152px) 544px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Planning your admissions visit"
        className="bg-surface px-4 py-12 md:py-16"
      >
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <MapPin aria-hidden="true" className="mb-4 text-primary" size={26} />
            <h2 className="font-heading text-2xl font-bold text-primary-dark">
              Where to go
            </h2>
            <address className="mt-3 leading-relaxed text-slate-700 not-italic">
              JIMSET Admissions Department
              <br />
              ST-1, 5-C, Near Matric Board Office
              <br />
              Nazimabad, Karachi
            </address>
            <a
              href="tel:+923300370660"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4"
            >
              <Phone aria-hidden="true" size={16} />
              Confirm visiting hours
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <ClipboardList aria-hidden="true" className="mb-4 text-primary" size={26} />
            <h2 className="font-heading text-2xl font-bold text-primary-dark">
              What to ask about
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
              <li>Admission charges and tuition for your program</li>
              <li>Installment options and payment deadlines</li>
              <li>Scholarships, concessions, and eligibility</li>
            </ul>
            <p className="mt-5 text-sm text-slate-600">
              Tell the Admissions team your program and intake so they can guide you.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
