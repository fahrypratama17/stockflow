export type BenefitIcon = "boxes" | "movement" | "shield";

export type Benefit = {
  icon: BenefitIcon;
  title: string;
  description: string;
}

export type WelcomeNavigation = {
  isAuthenticated: boolean;
  primaryHref: string;
  primaryLabel: string;
  loginHref: string;
}

export type NavigationProps = {
  navigation: WelcomeNavigation;
}
