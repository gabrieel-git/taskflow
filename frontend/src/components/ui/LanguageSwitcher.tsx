import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  function changeLanguage(language: "pt" | "en") {
    i18n.changeLanguage(language);
    localStorage.setItem("taskflow-language", language);
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => changeLanguage("pt")}
        className={`rounded-lg px-3 py-2 text-sm ${
          i18n.language === "pt"
            ? "bg-indigo-600 text-white"
            : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-white"
        }`}
      >
        PT
      </button>

      <button
        onClick={() => changeLanguage("en")}
        className={`rounded-lg px-3 py-2 text-sm ${
          i18n.language === "en"
            ? "bg-indigo-600 text-white"
            : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-white"
        }`}
      >
        EN
      </button>
    </div>
  );
}

export default LanguageSwitcher;