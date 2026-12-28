
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { useTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../../components/ui/LanguageSwitcher";

function Home() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-600">TASKFLOW</p>

          <h1 className="mt-2 text-3xl font-bold">{t("app.name")}</h1>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            {t("app.description")}
          </p>

          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Olá, <strong>{user?.name}</strong>!
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={toggleTheme}
            className="hover:text-indigo-700 dark:hover:text-indigo-300"
          >
            {theme === "light" ? "Dark theme" : "Light theme"}
          </Button>

          <LanguageSwitcher />

          <Button variant="danger" onClick={handleLogout}>
            Sair
          </Button>
        </div>
      </header>

      <Card>
        <h2 className="mb-4 text-lg font-semibold">
          {t("navigation.dashboard")}
        </h2>

        <div className="flex flex-wrap gap-3">
          <Button>{t("actions.save")}</Button>
          <Button variant="secondary">{t("actions.cancel")}</Button>
        </div>
      </Card>
    </main>
  );
}

export default Home;
