"use client";

import { useMemo, useState } from "react";
import { AppCard } from "./app-card";
import { AppListing, Category } from "../lib/mock-data";

type CatalogBrowserProps = { apps: AppListing[]; categories: Category[]; favoriteSlugs?: string[]; canSave?: boolean };
const allCategoriesLabel = "All services";

export function CatalogBrowser({ apps, categories, favoriteSlugs = [], canSave = false }: CatalogBrowserProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState(allCategoriesLabel);
  const filteredApps = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    return apps.filter((app) => (activeCategory === allCategoriesLabel || app.category === activeCategory) && (!search || [app.name, app.description, app.category].some((value) => value.toLowerCase().includes(search))));
  }, [activeCategory, apps, searchTerm]);
  return <section className="section-block"><div className="section-heading"><span>Service directory</span><h2>Find the next thing you need to do.</h2></div>
    <div className="catalog-toolbar"><label className="search-field" htmlFor="app-search"><span>Search the directory</span><input id="app-search" type="search" placeholder="Try music, delivery, shopping or a service name" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></label>
      <div className="filter-group" aria-label="Filter services by category">{[allCategoriesLabel, ...categories.map((category) => category.name)].map((name) => <button className={name === activeCategory ? "filter-chip active-chip" : "filter-chip"} key={name} type="button" onClick={() => setActiveCategory(name)}>{name}</button>)}</div></div>
    <div className="results-row"><p><strong>{filteredApps.length}</strong> matching services</p><p>{activeCategory}</p></div>
    {filteredApps.length ? <div className="grid apps-grid">{filteredApps.map((app) => <AppCard app={app} key={app.slug} canSave={canSave} isFavorite={favoriteSlugs.includes(app.slug)} />)}</div> : <div className="empty-state"><strong>No services match that search.</strong><p>Try a broader term or choose another collection.</p></div>}
  </section>;
}
