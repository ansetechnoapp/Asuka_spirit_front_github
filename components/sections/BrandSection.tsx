import Image from "next/image";
import Link from "next/link";

export function BrandSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F8F8F8] xl:h-[940px]"
    >
      <div className="relative mx-auto flex w-full flex-col xl:block xl:h-full">
        {/* Photo pleine largeur : Mobile 390x215 (66:11088) / Tablette 768x431 (66:10863) / Desktop backdrop */}
        <div className="relative order-1 aspect-[390/215] w-full overflow-hidden md:aspect-[768/431] xl:pointer-events-none xl:absolute xl:bottom-0 xl:left-1/2 xl:top-[160px] xl:order-none xl:aspect-auto xl:h-auto xl:w-full xl:-translate-x-1/2">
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
            className="absolute inset-0 hidden xl:block"
            style={{
              background:
                "linear-gradient(180deg, #F8F8F8 0%, rgba(248,248,248,0.85) 8%, rgba(248,248,248,0) 24%, rgba(9,9,9,0) 68%, #090909 100%)",
            }}
          />
        </div>

        {/* Panneau Dr. Asuka — Mobile (66:11087: pad 48/24) / Tablette (66:10862: pad 64/40) / Desktop overlay */}
        <div className="relative z-10 order-2 -mt-px w-full bg-[#090909] px-[24px] py-[48px] text-white md:px-[40px] md:py-[64px] xl:order-none xl:mx-auto xl:mt-0 xl:flex xl:h-full xl:max-w-[1324px] xl:flex-col xl:justify-between xl:bg-transparent xl:px-0 xl:pb-[74px] xl:pt-[78px] xl:text-[#222222]">
          <div className="mx-auto flex w-full max-w-[520px] flex-col gap-[20px] md:max-w-[740px] xl:ml-[298px] xl:mr-0 xl:block xl:max-w-[380px]">
            <h2 className="text-[40px] font-light leading-[1.05] tracking-normal text-white md:text-[64px] xl:text-[clamp(40px,6.35vw,96px)] xl:leading-[1.03] xl:tracking-[-0.01em] xl:text-[#222222]">
              DR<span className="xl:text-[#F73030]">.</span>{" "}
              <br className="hidden xl:block" />
              ASUKA
            </h2>

            <p className="text-[16px] font-normal leading-[1.5] text-white md:text-[20px] md:font-light xl:mt-[32px] xl:text-[20px] xl:font-normal xl:leading-[1.42] xl:text-[#222222]">
              Spécialiste en réparation d’appareils électroniques. Un service professionnel, rapide et de confiance pour tous vos appareils.
            </p>

            {/* Carte Kaspersky Mobile & Tablette — Figma 66:11092 / 66:10867 (r:16, p:16, gap:12) */}
            <div className="flex items-center gap-[12px] rounded-[16px] bg-white p-[16px] text-[#222222] xl:hidden">
              <Image
                src="/images/brand/kaspersky-logo.png"
                alt="Kaspersky"
                width={1280}
                height={265}
                loading="eager"
                className="h-[18.3px] w-[96px] shrink-0 object-contain object-left"
              />
              <p className="text-[14px] font-semibold leading-[1.5]">
                Antivirus inclus dans votre abonnement Dr. Asuka
              </p>
            </div>

            <Link
              href="/services#docteur-asuka"
              className="inline-flex w-fit items-center gap-[8px] text-[14px] font-semibold leading-[1.5] text-white transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xl:hidden"
            >
              <span>Prendre rendez-vous</span>
              <svg
                viewBox="0 0 24 24"
                className="h-[16px] w-[16px]"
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

          {/* Carte Kaspersky Desktop (>= 1280px, Figma 1:89) */}
          <div className="hidden flex-col items-end xl:flex">
            <div className="w-[171px] rounded-[16px] bg-white p-[16px] text-[#222222] shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
              <Image
                src="/images/brand/kaspersky-logo.png"
                alt="Kaspersky"
                width={1280}
                height={265}
                loading="eager"
                className="h-[18.3px] w-[96px] object-contain object-left"
              />
              <p className="mt-[12px] text-[14px] font-semibold leading-[1.5] text-[#222222]">
                Antivirus inclus dans votre abonnement Dr. Asuka
              </p>
            </div>

            <Link
              href="/services#docteur-asuka"
              className="mt-[32px] inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[1.5] text-white transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>Prendre rendez-vous</span>
              <svg
                viewBox="0 0 24 24"
                className="h-[16px] w-[16px]"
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
      </div>
    </section>
  );
}
