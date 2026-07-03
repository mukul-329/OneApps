"use client";

import { useMemo, useState } from "react";
import { AppCard } from "./app-card";
import { AppListing, Category } from "../lib/mock-data";

type CatalogBrowserProps = {
  apps: AppListing[];
  categories: Category[];
};

const allCategoriesLabel = "All";

export function CatalogBrowser({ apps, categories }: CatalogBrowserProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState(allCategoriesLabel);

  const filteredApps = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return apps.filter((app) => {
      const matchesCategory =
        activeCategory === allCategoriesLabel || app.category === activeCategory;
      const matchesSearch =
        normalizedSearch.length === 0 ||
        app.name.toLowerCase().includes(normalizedSearch) ||
        app.description.toLowerCase().includes(normalizedSearch) ||
        app.category.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, apps, searchTerm]);

  return (
    <section className="section-block">
      <div className="section-heading">
        <span>Browse catalog</span>
        <h2>Search, filter, and launch official applications.</h2>
      </div>

      <div className="catalog-toolbar">
        <label className="search-field" htmlFor="app-search">
          <span>Search apps</span>
          <input
            id="app-search"
            name="app-search"
            type="search"
            placeholder="Search Netflix, Swiggy, travel, music..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </label>

        <div className="filter-group" aria-label="Filter apps by category">
          {[allCategoriesLabel, ...categories.map((category) => category.name)].map(
            (categoryName) => (
              <button
                className={
                  categoryName === activeCategory
                    ? "filter-chip active-chip"
                    : "filter-chip"
                }
                key={categoryName}
                type="button"
                onClick={() => setActiveCategory(categoryName)}
              >
                {categoryName}
              </button>
            )
          )}
        </div>
      </div>

      <div className="results-row">
        <p>{filteredApps.length} apps found</p>
        <p>Selected category: {activeCategory}</p>
      </div>

      <div className="grid apps-grid">
        {filteredApps.map((app) => (
          <AppCard app={app} key={app.slug} />
        ))}
      </div>
    </section>
  );
}
