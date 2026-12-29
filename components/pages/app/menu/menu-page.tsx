import PageTitle from "@/components/custom/page-title";

import MenuAccountCard from "./components/menu-account-card";
import MenuNavigationCard from "./components/menu-navigation-card";
import MenuThemeCard from "./components/menu-theme-card";

export default function MenuPage() {
  return (
    <div className="flex flex-col gap-4">
      <PageTitle
        title="Menu"
        subtitle="Configurações, atalhos e opções da conta"
      />
      <MenuNavigationCard />
      <MenuThemeCard />
      <MenuAccountCard />
    </div>
  );
}
