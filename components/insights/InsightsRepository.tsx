"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, AlertCircle } from "lucide-react";
import {
  INSIGHT_CATEGORIES,
  type InsightArticle,
} from "@/data/insights";
import { formatDisplayDate, cn } from "@/lib/utils";

interface InsightsRepositoryProps {
  articles: InsightArticle[];
}

export function InsightsRepository({ articles }: InsightsRepositoryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const set = new Set<string>(INSIGHT_CATEGORIES);
    for (const item of articles) {
      if (item.category) set.add(item.category);
    }
    return Array.from(set);
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.relevantStatute.toLowerCase().includes(q) ||
        article.court.toLowerCase().includes(q)
      );
    });
  }, [articles, query, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Sample Demonstration Disclosure */}
      <div className="flex items-start gap-3.5 border border-amber-800/30 bg-amber-50/70 p-5 text-sm text-amber-950">
        <AlertCircle className="h-5 w-5 text-amber-800 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-medium uppercase tracking-[0.14em] text-xs">
            Demonstration Content Notice
          </p>
          <p className="leading-relaxed text-amber-900/90">
            The entries currently displayed below are{" "}
            <strong>clearly labelled sample demonstration templates</strong>{" "}
            illustrating the repository structure for judgment notes, statutory
            analysis and legal commentary. No fabricated case citations or
            unverified judicial propositions are published. Genuine research
            articles will replace these templates as they are authored and
            verified.
          </p>
        </div>
      </div>

      {/* Search & Category Controls */}
      <div className="border border-navy/15 bg-white p-6 sm:p-8 space-y-6">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by topic, statute, court or category..."
            aria-label="Search legal insights"
            className="w-full border border-navy/20 bg-ivory/40 py-3 pl-10 pr-4 text-sm text-navy placeholder:text-muted focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted mb-3">
            Filter by Category
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={cn(
                "border px-3.5 py-1.5 text-xs transition-colors cursor-pointer",
                selectedCategory === "All"
                  ? "border-navy bg-navy text-ivory"
                  : "border-navy/20 bg-ivory/40 text-navy hover:border-gold"
              )}
            >
              All Categories ({articles.length})
            </button>
            {categories.map((category) => {
              const count = articles.filter(
                (item) => item.category === category
              ).length;
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "border px-3.5 py-1.5 text-xs transition-colors cursor-pointer",
                    isSelected
                      ? "border-navy bg-navy text-ivory"
                      : "border-navy/20 bg-ivory/40 text-navy hover:border-gold"
                  )}
                >
                  {category}
                  {count > 0 ? ` (${count})` : ""}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="border border-navy/15 bg-white p-12 text-center space-y-3">
          <p className="font-serif text-2xl text-navy">
            No Entries Currently Listed in This Category
          </p>
          <p className="text-sm text-muted max-w-lg mx-auto">
            This category is provisioned in Nayayam Legal Insights for upcoming
            verified research publications. Select another filter or clear your
            search query to inspect existing sample templates.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-2 inline-flex border border-navy px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-navy hover:bg-navy hover:text-ivory transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group border border-navy/15 bg-white p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-gold"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em]">
                  <span className="font-medium text-gold-accessible">
                    {article.category}
                  </span>
                  {article.isSampleTemplate && (
                    <span className="border border-amber-800/30 bg-amber-50 px-2 py-0.5 text-amber-900">
                      Sample Template
                    </span>
                  )}
                </div>

                <h2 className="mt-4 font-serif text-2xl font-medium text-navy group-hover:text-gold-accessible transition-colors leading-snug">
                  {article.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {article.subtitle}
                </p>

                <dl className="mt-5 space-y-1.5 border-t border-navy/10 pt-4 text-xs text-charcoal/80">
                  <div className="flex gap-2">
                    <dt className="text-muted shrink-0">Court:</dt>
                    <dd>{article.court}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-muted shrink-0">Statute:</dt>
                    <dd className="line-clamp-1">{article.relevantStatute}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4 text-xs text-muted">
                <span>
                  {article.author} • {formatDisplayDate(article.publicationDate)}
                </span>
                <span className="inline-flex items-center gap-1 uppercase tracking-[0.14em] text-navy group-hover:text-gold-accessible">
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
