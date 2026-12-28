export type BenefitIcon = "boxes" | "movement" | "shield";

export type Benefit = {
  icon: BenefitIcon;
  title: string;
  description: string;
}

export type WelcomeNavigation = {
  isAuthenticated: boolean;
  primaryHref: string;
  primaryLabe: string;
  loginHref: string;
}
