import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "../BlogCard";
import { getPostBySlug, getRelatedPosts } from "@/app/lib/posts";

type PostArticleProps = {
  params: Promise<{ slug: string }>;
};

export async function PostArticle({ params }: PostArticleProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const related = getRelatedPosts(post.slug);

  return (
    <>
      <article className="bg-(--color-background)">
        <header className="relative overflow-hidden border-b border-border">
          <div
            className="pointer-events-none absolute inset-x-0 h-64 bg-linear-to-b from-(--color-primary-light)/75 to-transparent"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-3xl px-5 pt-6 pb-6 sm:px-10 sm:pt-14 sm:pb-8">
            <nav aria-label="Breadcrumb" className="text-[12.5px] text-secondary sm:text-[13px]">
              <ol className="flex list-none flex-wrap items-center gap-2">
                <li>
                  <Link href="/blogs" className="transition-colors hover:text-primary">
                    Journal
                  </Link>
                </li>
                <li aria-hidden="true" className="text-muted">
                  /
                </li>
                <li className="text-foreground">{post.category}</li>
              </ol>
            </nav>
            <p className="mt-4 text-[10px] font-semibold tracking-[0.18em] text-primary uppercase sm:mt-6 sm:text-[11px] sm:tracking-[0.2em]">
              {post.category}
            </p>
            <h1 className="mt-2 font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.02em] text-foreground sm:mt-3 sm:text-[clamp(2.2rem,4.6vw,3.6rem)] sm:leading-[1.05]">
              {post.title}
            </h1>
            <p className="mt-3 text-[14px] leading-snug text-secondary sm:mt-4 sm:text-[16px] sm:leading-relaxed">{post.excerpt}</p>
            <p className="mt-3 text-[12.5px] text-muted sm:mt-5 sm:text-[13px]">
              Lifestyle Aesthetics
              <span aria-hidden="true"> · </span>
              {post.dateLabel}
              <span aria-hidden="true"> · </span>
              {post.readTime}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-430 px-5 py-6 sm:px-10 sm:py-10 xl:px-16">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.15rem] bg-(--color-primary-light) sm:aspect-[16/7] sm:rounded-[1.5rem]">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              priority
              sizes="(min-width: 1280px) 1080px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mx-auto max-w-3xl pt-6 sm:pt-12">
            {post.sections.map((section) => (
              <section key={section.heading} className="mt-7 first:mt-0 sm:mt-10">
                <h2 className="font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.015em] text-foreground sm:text-[clamp(1.6rem,2.4vw,2rem)]">
                  {section.heading}
                </h2>
                <div className="mt-2.5 space-y-3 sm:mt-3 sm:space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[14.5px] leading-[1.65] text-secondary sm:text-[15.5px] sm:leading-[1.75]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <p className="mt-8 border-t border-border pt-4 text-[12.5px] leading-relaxed text-muted sm:mt-12 sm:pt-5 sm:text-[13px]">
              Written for clinic teams. This is not a treatment protocol or
              advice for an individual patient.
            </p>
          </div>
        </div>
      </article>

      <section className="bg-(--color-background-white)">
        <div className="mx-auto max-w-430 px-5 py-10 sm:px-10 sm:py-14 xl:px-16">
          <div className="relative overflow-hidden rounded-[1.5rem] bg-[linear-gradient(115deg,#f472b0_0%,#e83684_42%,#b00862_100%)] px-5 py-8 sm:rounded-[1.75rem] sm:px-10 sm:py-12">
            <div className="relative z-10 flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-white/80 uppercase sm:text-[11px] sm:tracking-[0.2em]">
                  From the Dubai team
                </p>
                <h2 className="mt-1.5 font-display text-[1.45rem] leading-[1.08] font-semibold text-white sm:mt-2 sm:text-[clamp(1.8rem,3vw,2.5rem)]">
                  Planning something this article describes?
                </h2>
                <p className="mt-2 text-[14px] leading-snug text-white/90 sm:mt-3 sm:text-[14.5px] sm:leading-relaxed">
                  Tell us about the clinic and we will help you look at the
                  product, the training, or both.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-primary-dark transition-colors hover:bg-(--color-primary-light) sm:px-5 sm:py-3 sm:text-[13.5px]"
              >
                Get in touch
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {related.length > 0 ? (
            <div className="mt-10 sm:mt-14">
              <h2 className="font-display text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] text-foreground sm:text-[clamp(1.7rem,2.6vw,2.2rem)]">
                Continue reading
              </h2>
              <ul className="-mx-5 mt-4 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-3 lg:gap-6 [&::-webkit-scrollbar]:hidden">
                {related.map((item) => (
                  <li key={item.slug} className="w-[15.5rem] shrink-0 snap-start sm:w-auto">
                    <BlogCard post={item} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
