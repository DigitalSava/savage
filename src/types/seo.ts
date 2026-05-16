export type RouteSeo = {
  description: string;
  path: string;
  title: string;
};

export type LocalizedRoute = {
  en: string;
  es: string;
};

export type LocalizedRouteMap = Record<string, LocalizedRoute>;
