import { categories, tags } from "@/data/articles";

type SearchControlsProps = {
  query?: string;
  category?: string;
  tag?: string;
  sort?: string;
};

export function SearchControls({
  query = "",
  category = "all",
  tag = "",
  sort = "newest",
}: SearchControlsProps) {
  return (
    <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[minmax(0,1fr)_180px_180px_150px]">
      <div>
        <label
          htmlFor="query"
          className="block text-sm font-medium text-slate-800"
        >
          Search articles
        </label>
        <input
          id="query"
          name="query"
          type="search"
          defaultValue={query}
          placeholder="Try Next.js, CMS, search..."
          className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
        />
      </div>

      <div>
        <label
          htmlFor="category"
          className="block text-sm font-medium text-slate-800"
        >
          Category
        </label>
        <select
          id="category"
          name="category"
          defaultValue={category}
          className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
        >
          {categories.map((option) => (
            <option key={option} value={option}>
              {option === "all" ? "All categories" : option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="tag" className="block text-sm font-medium text-slate-800">
          Tag
        </label>
        <select
          id="tag"
          name="tag"
          defaultValue={tag}
          className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
        >
          <option value="">All tags</option>
          {tags.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="sort"
          className="block text-sm font-medium text-slate-800"
        >
          Sort
        </label>
        <select
          id="sort"
          name="sort"
          defaultValue={sort}
          className="mt-2 h-11 w-full rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="title">Title</option>
        </select>
      </div>

      <div className="md:col-span-4">
        <button
          type="submit"
          className="h-11 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-700 focus:ring-offset-2"
        >
          Apply filters
        </button>
      </div>
    </form>
  );
}
