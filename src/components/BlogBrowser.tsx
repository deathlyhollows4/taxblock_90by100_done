"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

export type BlogPost = {
  category: string;
  title: string;
  excerpt?: string;
  author: string;
  date: string;
  href?: string;
  image?: string;
  body?: string[];
  views?: string;
};

export function BlogBrowser({ posts, topics }: { posts: BlogPost[]; topics: string[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const pageSize = 12;
  const topicSlug = (item: string) =>
    item === "U.S. Taxation"
      ? "us-taxation"
      : item
          .toLowerCase()
          .replace(/&/g, "and")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
  const postSlug = (item: string) =>
    item
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const topicFromSlug = (slug: string | null) => topics.find((item) => topicSlug(item) === slug) ?? "All";

  const updateArchiveUrl = (nextTopic: string, nextPage: number) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextTopic === "All") {
      params.delete("topic");
    } else {
      params.set("topic", topicSlug(nextTopic));
    }

    if (nextPage <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(nextPage));
    }

    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  };

  const topic = topicFromSlug(searchParams.get("topic"));
  const primaryTopics = topics.slice(0, 6);
  const secondaryTopics = topics.slice(6);
  const requestedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return posts.filter((post) => {
      const topicMatch = topic === "All" || post.category === topic;
      const searchMatch =
        !needle ||
        post.title.toLowerCase().includes(needle) ||
        post.category.toLowerCase().includes(needle) ||
        post.author.toLowerCase().includes(needle) ||
        post.excerpt?.toLowerCase().includes(needle);

      return topicMatch && searchMatch;
    });
  }, [posts, query, topic]);

  const actualPages = Math.max(1, Math.ceil(visible.length / pageSize));
  const currentPage = Math.min(page, actualPages);
  const paged = visible.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const trending = [...posts]
    .filter((post) => post.views)
    .sort((a, b) => Number.parseInt(b.views ?? "0", 10) - Number.parseInt(a.views ?? "0", 10))
    .slice(0, 5);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div>
        <div
          className="mb-6 grid gap-3 rounded-2xl border border-line bg-ink/70 p-3 sm:flex sm:flex-wrap sm:items-center"
          data-testid="blog-filter-bar"
        >
          <form className="flex max-w-full gap-2" onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="blog-search">
              Search blogs
            </label>
            <input
              className="w-full min-w-0 rounded-lg border border-line bg-panel px-4 py-2 text-sm text-primary outline-none transition placeholder:text-muted focus:border-blue sm:w-64"
              id="blog-search"
              onChange={(event) => {
                setQuery(event.target.value);
                updateArchiveUrl(topic, 1);
              }}
              placeholder="Search blogs..."
              value={query}
            />
            <button className="rounded-lg bg-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan" type="submit">
              Search
            </button>
          </form>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {primaryTopics.map((item) => (
              <button
                aria-pressed={item === topic}
                className={`min-h-9 shrink-0 rounded-full px-3 py-1 text-sm font-medium transition ${
                  item === topic ? "bg-blue text-white" : "border border-line text-tertiary hover:text-primary"
                }`}
                key={item}
                onClick={() => {
                  updateArchiveUrl(item, 1);
                }}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          {secondaryTopics.length ? (
            <label className="block sm:ml-auto sm:w-56">
              <span className="sr-only">More blog topics</span>
              <select
                aria-label="More blog topics"
                className="w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-primary outline-none transition focus:border-blue"
                onChange={(event) => {
                  updateArchiveUrl(event.target.value, 1);
                }}
                value={secondaryTopics.includes(topic) ? topic : "All"}
              >
                <option value="All">More topics</option>
                {secondaryTopics.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paged.map((post, index) => (
            <Link
              className="group overflow-hidden rounded-2xl border border-line bg-panel transition-all duration-300 hover:border-strongLine"
              data-testid={`blog-card-${postSlug(post.title)}`}
              href={post.href ?? "/blogs"}
              key={`${post.title}-${post.date}-${index}`}
            >
              <div
                className="aspect-[16/10] overflow-hidden border-b border-line bg-[linear-gradient(135deg,rgba(0,195,227,0.16),rgba(83,126,244,0.18))]"
                data-testid={post.image ? undefined : `blog-card-media-fallback-${postSlug(post.title)}`}
              >
                {post.image ? (
                  <Image
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    height={240}
                    src={post.image}
                    unoptimized
                    width={420}
                  />
                ) : (
                  <div className="flex h-full items-end p-4 text-sm font-semibold text-primary">{post.category}</div>
                )}
              </div>
              <div className="p-5">
                <span className="text-xs font-medium text-cyan">{post.category}</span>
                <h3 className="mt-1 line-clamp-3 text-lg font-semibold leading-7 text-primary transition group-hover:text-cyan">{post.title}</h3>
                {post.excerpt ? <p className="mt-2 line-clamp-3 text-sm leading-6 text-tertiary">{post.excerpt}</p> : null}
                <div className="mt-3 flex items-center justify-between gap-3 text-xs text-muted">
                  <span>By {post.author}</span>
                  <span className="shrink-0">{post.date}</span>
                </div>
              </div>
            </Link>
          ))}
          {!visible.length ? (
            <div className="rounded-2xl border border-line bg-panel p-6 text-sm text-tertiary">No matching blog posts found.</div>
          ) : null}
        </div>
        <section className="mt-10 rounded-2xl border border-cyan/25 bg-blue/10 p-6">
          <h3 className="text-xl font-bold text-primary">Need help applying this to your filing?</h3>
          <p className="mt-2 text-sm leading-6 text-tertiary">
            Talk to Taxblock before sharing PAN, tax documents, or income details. The first step is only service fit
            and document checklist.
          </p>
          <Link className="mt-4 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white" href="/contact?service=blog_reader">
            Ask Taxblock
          </Link>
        </section>
        {visible.length && actualPages > 1 ? (
          <div className="mt-10 flex flex-wrap justify-center gap-2 text-sm text-tertiary">
            {Array.from({ length: actualPages }, (_, index) => {
              const pageNumber = index + 1;

              return (
                <button
                  aria-current={currentPage === pageNumber ? "page" : undefined}
                  className={`grid h-8 w-8 place-items-center rounded-lg transition ${
                    currentPage === pageNumber ? "bg-blue text-white" : "border border-line hover:text-primary"
                  }`}
                  key={pageNumber}
                  onClick={() => {
                    updateArchiveUrl(topic, pageNumber);
                  }}
                  title={`Show blog page ${pageNumber}`}
                  type="button"
                >
                  {pageNumber}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
      <aside className="space-y-6">
        {trending.length ? (
          <section className="rounded-2xl border border-line bg-panel p-5">
            <h3 className="text-sm font-semibold tracking-[0.18em] text-secondary">TRENDING</h3>
            <div className="mt-4 space-y-4">
              {trending.map((post) => (
                <Link className="block text-sm leading-6 text-tertiary transition hover:text-cyan" href={post.href ?? "/blogs"} key={post.title}>
                  <span className="block font-medium text-primary">{post.title}</span>
                  <span>{post.views}</span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
        <section className="rounded-2xl border border-line bg-panel p-5">
          <h3 className="text-sm font-semibold tracking-[0.18em] text-secondary">TOPICS</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {topics
              .filter((item) => item !== "All")
              .map((item) => (
                <Link
                  className="rounded-full border border-line px-3 py-1 text-sm text-tertiary transition hover:border-strongLine hover:text-primary"
                  href={`/blogs?topic=${topicSlug(item)}`}
                  key={item}
                >
                  {item}
                </Link>
              ))}
          </div>
        </section>
      </aside>
    </div>
  );
}
