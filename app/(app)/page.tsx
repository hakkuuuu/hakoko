import { sanityFetch } from '@/sanity/lib/live';
import { ALL_CATEGORIES_QUERY } from '@/sanity/queries/categories';

export default async function Home() {
  // fetch categories for filter sidebar
  const { data: categories } = await sanityFetch({
    query: ALL_CATEGORIES_QUERY,
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* Feature Products Carousel */}

      {/* Page Banner */}

      {/* Product Categories */}

      {/* Featured Products Section */}
    </div>
  );
}
