import Image from "next/image";
import Link from "next/link";

export function BrandSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-[#F8F8F8] pt-0 md:h-[760px] md:pt-0 lg:h-[840px] md:max-xl:!h-auto xl:h-[940px]">
      <div className="relative mx-auto flex h-full w-full flex-col md:block md:max-xl:flex md:max-xl:h-auto md:max-xl:w-full md:max-xl:max-w-[1324px]">
        {/* Mobile text panel follows the photo; Tablet/Desktop copy overlays its upper fade */}
        <div className="relative z-10 order-2 mx-auto w-full max-w-[1324px] bg-[#0A0A0A] px-5 pb-8 pt-7 text-white md:order-none md:flex md:h-full md:flex-col md:justify-between md:bg-transparent md:px-8 md:pb-[64px] md:pt-[56px] md:text-[#222222] md:max-xl:!-mt-px md:max-xl:!order-2 md:max-xl:!h-auto md:max-xl:!max-w-none md:max-xl:!bg-[#0A0A0A] md:max-xl:!px-[80px] md:max-xl:!pb-[40px] md:max-xl:!pt-[36px] md:max-xl:!text-white xl:px-0 xl:pb-[74px] xl:pt-[78px]">
          <div className="max-w-[380px] md:ml-[80px] lg:ml-[180px] md:max-xl:!ml-0 md:max-xl:max-w-none xl:ml-[298px]">
            <h2 className="text-[clamp(40px,9.8vw,48px)] font-light leading-[1.03] tracking-[-0.01em] text-white md:text-[#222222] md:max-xl:!text-[48px] md:max-xl:!text-white xl:text-[clamp(40px,6.35vw,96px)]">
              DR<span className="text-[#F73030]">.</span>{" "}
              <br className="hidden xl:block" />
              ASUKA
            </h2>
            <p className="mt-[22px] text-[15px] font-normal leading-[1.42] text-white sm:text-[17px] md:mt-[32px] md:text-[20px] md:text-[#222222] md:max-xl:!mt-[20px] md:max-xl:!text-[17px] md:max-xl:!text-white">
              Spécialiste en réparation d’appareils électroniques. Un service professionnel, rapide et de confiance pour tous vos appareils.
            </p>

            <div className="mt-6 flex items-center gap-4 rounded-[16px] bg-white px-4 py-[18px] text-[#222222] md:hidden md:max-xl:!mt-[24px] md:max-xl:!flex md:max-xl:rounded-[14px] md:max-xl:!px-4 md:max-xl:!py-[14px]">
              <Image
                src="/images/brand/kaspersky-logo.png"
                alt="Kaspersky"
                width={1280}
                height={265}
                loading="eager"
                className="h-[20px] w-[100px] shrink-0 object-contain object-left"
              />
              <p className="text-[13px] font-medium leading-[1.35]">
                Antivirus inclus dans votre abonnement Dr. Asuka
              </p>
            </div>

            <Link
              href="/services#docteur-asuka"
              className="mt-[20px] inline-flex items-center gap-2 text-[14px] font-medium text-white transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:hidden md:max-xl:!inline-flex"
            >
              <span>Prendre rendez-vous</span>
              <svg
                viewBox="0 0 24 24"
                className="h-[14px] w-[14px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 18 18 6" />
                <path d="M8 6h10v10" />
              </svg>
            </Link>
          </div>

          {/* Tablet/Desktop Kaspersky card bottom-right */}
          <div className="hidden flex-col items-end md:flex md:max-xl:!hidden">
            <div className="w-[171px] rounded-[16px] bg-white/95 p-[18px] text-[#222222] shadow-[0_12px_32px_rgba(0,0,0,0.18)] backdrop-blur-md">
              <Image
                src="/images/brand/kaspersky-logo.png"
                alt="Kaspersky"
                width={1280}
                height={265}
                loading="eager"
                className="h-[19px] w-auto object-contain object-left"
              />
              <p className="mt-[14px] text-[13.5px] font-medium leading-[1.35] text-[#222222]">
                Antivirus inclus dans votre abonnement Dr. Asuka
              </p>
            </div>

            <Link
              href="/services#docteur-asuka"
              className="mt-[24px] inline-flex items-center gap-2 text-[14px] font-normal text-white transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>Prendre rendez-vous</span>
              <svg
                viewBox="0 0 24 24"
                className="h-[14px] w-[14px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 18 18 6" />
                <path d="M8 6h10v10" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Full-width photo on mobile; full backdrop behind the content on md+ */}
        <div className="relative order-1 h-[360px] sm:h-[420px] md:order-none md:pointer-events-none md:absolute md:left-1/2 md:bottom-0 md:top-[150px] md:h-auto md:w-full md:-translate-x-1/2 md:max-xl:!relative md:max-xl:!order-1 md:max-xl:!left-auto md:max-xl:!bottom-auto md:max-xl:!top-auto md:max-xl:!h-auto md:max-xl:!min-h-[450px] md:max-xl:!aspect-[1.58] md:max-xl:!w-full md:max-xl:!translate-x-0 xl:top-[160px]">
          <Image
            src="/images/services/repair-service.png"
            alt="Réparation de précision d’un appareil électronique par Dr. Asuka"
            fill
            loading="eager"
            sizes="100vw"
            className="scale-x-[-1] object-cover object-top grayscale contrast-115"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #F8F8F8 0%, rgba(248,248,248,0.85) 8%, rgba(248,248,248,0) 24%, rgba(10,10,10,0) 68%, #0A0A0A 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
