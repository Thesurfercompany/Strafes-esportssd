"use client";

import { createContext, ReactNode, useContext, useMemo, useState } from "react";

export type Language = "en" | "es" | "pt";

type TranslationMap = Record<Language, string>;

const translations = {
  navHome: { en: "Home", es: "Inicio", pt: "Início" },
  navMatches: { en: "Matches", es: "Partidos", pt: "Partidas" },
  navTournaments: { en: "Tournaments", es: "Torneos", pt: "Torneios" },
  navNews: { en: "News", es: "Noticias", pt: "Notícias" },
  navStats: { en: "Stats", es: "Estadísticas", pt: "Estatísticas" },
  login: { en: "Log In", es: "Iniciar sesión", pt: "Entrar" },
  profile: { en: "Profile", es: "Perfil", pt: "Perfil" },
  signOut: { en: "Sign Out", es: "Cerrar sesión", pt: "Sair" },
  language: { en: "Language", es: "Idioma", pt: "Idioma" },
  upcomingMatches: {
    en: "Upcoming Valorant Matches",
    es: "Próximos partidos de Valorant",
    pt: "Próximas partidas de Valorant",
  },
  latestResults: {
    en: "Latest Valorant Results",
    es: "Últimos resultados de Valorant",
    pt: "Últimos resultados de Valorant",
  },
  allUpcomingMatches: {
    en: "All upcoming matches ->",
    es: "Todos los próximos partidos ->",
    pt: "Todas as próximas partidas ->",
  },
  allMatchResults: {
    en: "All match results ->",
    es: "Todos los resultados ->",
    pt: "Todos os resultados ->",
  },
  latestNews: { en: "Latest News", es: "Últimas noticias", pt: "Últimas notícias" },
  readMore: { en: "Read more ->", es: "Leer más ->", pt: "Leia mais ->" },
  loading: { en: "Loading...", es: "Cargando...", pt: "Carregando..." },
  noNews: { en: "No news found.", es: "No se encontraron noticias.", pt: "Nenhuma notícia encontrada." },
  live: { en: "Live", es: "En vivo", pt: "Ao vivo" },
  status: { en: "Status", es: "Estado", pt: "Status" },
  teams: { en: "Teams", es: "Equipos", pt: "Times" },
  tournament: { en: "Tournament", es: "Torneo", pt: "Torneio" },
  region: { en: "Region", es: "Región", pt: "Região" },
  time: { en: "Time", es: "Hora", pt: "Hora" },
  liveMatches: { en: "Live Matches", es: "Partidos en vivo", pt: "Partidas ao vivo" },
  loadMoreMatches: { en: "Load More Matches", es: "Cargar más partidos", pt: "Carregar mais partidas" },
  noResults: { en: "No results found.", es: "No se encontraron resultados.", pt: "Nenhum resultado encontrado." },
  win: { en: "WIN", es: "GANÓ", pt: "VENCEU" },
  matchesUpcomingTitle: { en: "Upcoming Valorant Matches", es: "Próximos partidos de Valorant", pt: "Próximas partidas de Valorant" },
  matchesFinishedTitle: { en: "Recent Valorant Results", es: "Resultados recientes de Valorant", pt: "Resultados recentes de Valorant" },
  matchesUpcomingSubtitle: { en: "Schedule for upcoming Valorant esports matches.", es: "Calendario de próximos partidos de esports de Valorant.", pt: "Agenda das próximas partidas de esports de Valorant." },
  matchesFinishedSubtitle: { en: "Recent completed Valorant esports matches.", es: "Partidos de esports de Valorant completados recientemente.", pt: "Partidas de esports de Valorant finalizadas recentemente." },
  ongoing: { en: "ONGOING", es: "EN CURSO", pt: "EM ANDAMENTO" },
  finished: { en: "FINISHED", es: "FINALIZADOS", pt: "FINALIZADAS" },
  upcoming: { en: "UPCOMING", es: "PRÓXIMOS", pt: "PRÓXIMAS" },
  popularFilters: { en: "Popular Filters:", es: "Filtros populares:", pt: "Filtros populares:" },
  footerTagline: { en: "Everything esports, all in one place.", es: "Todo sobre esports, en un solo lugar.", pt: "Tudo sobre esports em um só lugar." },
} satisfies Record<string, TranslationMap>;

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof typeof translations) => string;
  locale: string;
}

const localeByLanguage: Record<Language, string> = {
  en: "en-US",
  es: "es-ES",
  pt: "pt-BR",
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key: keyof typeof translations) => translations[key][language],
      locale: localeByLanguage[language],
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
