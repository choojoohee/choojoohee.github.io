export type NavItem = {
  label: string;
  hint?: string;
  href?: string;
};

export type ExploreItem = NavItem & {
  slug: string;
  tint: string;
  status: "ready" | "soon";
};

export type SearchRoute = {
  menu: string;
  keywords: string[];
};
