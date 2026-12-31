import { dashboard, login, register } from "@/routes";
import { WelcomeNavigation } from "@/types/welcome";
import { usePage } from "@inertiajs/react";

export function useWelcomeContent(): {
  navigation: WelcomeNavigation;
  year: number;
} {
  const { auth } = usePage().props;
  const isAuthenticated = Boolean(auth.user);

  return {
    navigation: {
      isAuthenticated,
      primaryHref: isAuthenticated ? dashboard().url : register().url,
      primaryLabel: isAuthenticated ? "Buka dashboard" : "Mulai gratis",
      loginHref: login().url,
    },

    year: new Date().getFullYear(),
  };
}
