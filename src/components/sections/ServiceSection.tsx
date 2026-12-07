import Image from "next/image";

export function ServiceSection() {
  return (
    <section className="relative h-[430px] overflow-hidden bg-[#0b0b0d] px-5 text-white md:px-10">
      <Image
        src="/images/services/repair-service.png"
        alt="Service de réparation ASUKA"
        fill
        sizes="100vw"
        className="object-cover object-right opacity-85 grayscale"
      />
      <div className="relative z-10 mx-auto grid h-full max-w-[1340px] items-end pb-12 md:grid-cols-[1fr_360px]">
        <div />
        <div className="rounded-[12px] bg-white p-5 text-[12px] text-asuka-encre">
          <div className="mb-2 text-[10px] font-semibold lowercase text-[#00a88f]">kaspersky</div>
          <p>Antivirus inclus dans votre abonnement Dr. Asuka</p>
          <a href="#" className="mt-5 inline-block text-[11px]">Prendre rendez-vous →</a>
        </div>
      </div>
    </section>
  );
}
