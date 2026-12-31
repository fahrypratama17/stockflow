export type WelcomeNavigation = {
  isAuthenticated: boolean;
  primaryHref: string;
  primaryLabel: string;
  loginHref: string;
};

export type NavigationProps = {
  navigation: WelcomeNavigation;
};
