export interface HeroData {
  badges: {
    desktopPrefix: string;
    desktopYear: string;
    desktopSuffix: string;
    tablet: string;
    mobile: string;
  };
  title: {
    firstLine: string;
    connector: string;
    ending: string;
  };
  description: string;
  primaryAction: {
    label: string;
    href: string;
  };
  video: {
    src: string;
    label: string;
  };
  placeholderImageSrc: string;
  decorations: {
    heartSrc: string;
    bicepsSrc: string;
  };
  product: {
    productId: string;
    title: string;
    desktopDescription: string;
    description: string;
    actionLabel: string;
    actionHref: string;
  };
}

export interface HeroPresentationProps {
  data: HeroData;
}
