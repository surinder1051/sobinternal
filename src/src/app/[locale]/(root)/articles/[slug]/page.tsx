import { DestructureAEMLayout, RenderHTML } from "@/helpers/ServerFuncytions";
import { fetchAemContent } from "@/services/aem";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { searchBySingleIndex } from "@/services/algolia/server";
import ArticlePage from "@/templates/articles/ArticleSingle/ArticlePage";
import {
  DEFAULT_ARTICLE_FILTER,
  RecipeImage,
  WEB_META_TITLE,
  DEFAULT_BANNER,
  AEM_LAYOUT_PATH,
  webBaseUrl,
} from "@/utils/constant";

const indexName = ALGOLIA_INDEXES.ARTICLES.PRIMARY_INDEX || "";

const getArticleBySlug = async (slug: string) => {
  try {
    const { hits } = await searchBySingleIndex({
      indexName,
      searchParams: {
        filters: `pageSlug:${slug} AND ${DEFAULT_ARTICLE_FILTER}`,
      },
    });
    return hits[0];
  } catch (error) {
    console.error("Error fetching  Article:", error);
    return {};
  }
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<any> {
  const slug = (await params)?.slug;
  const article = await getArticleBySlug(slug);
  return {
    title: `${typeof article === "undefined" ? "Page not found" : article?.metaTitle?.replace(" | Sobeys Inc.", "") || article?.title} | ${WEB_META_TITLE}`,
    description: article?.metaDescription
      .replace(/amp;/g, "")
      .replace(/&nbsp;/g, "")
      ? article?.metaDescription
          .replace(/<\/?p>/g, "")
          .replace(/amp;/g, "")
          .replace(/&nbsp;/g, "")
      : article?.title,
    alternates: {
      canonical: `${webBaseUrl + "/" + article?.canonicalUrl}`,
    },
    openGraph: {
      images: [
        {
          url: `${RecipeImage + (article?.bannerImage || article?.videoThumbnail)}`,
          width: 1200,
          height: 630,
          alt: "Article Image",
        },
      ],
      title: article?.title,
      url: `${webBaseUrl}/articles/${slug}`,
      description: article?.metaDescription
        ? `${article?.metaDescription}`.replace(/<\/?p>/g, "")
        : "",
    },
  };
}

const ArticleDetailPageV3 = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const slug = (await params)?.slug;
  const data = await fetchAemContent(AEM_LAYOUT_PATH.ARTICLE_DETAIL);
  const { Items, ItemsHeader } = DestructureAEMLayout(data);
  const article = await getArticleBySlug(slug);

  const date = article?.postedDate
    ? new Date(
        typeof article.postedDate === "number"
          ? article.postedDate * 1000
          : article.postedDate
      )
    : null;
  const formattedDate = date ? date.toISOString().split("T")[0] : null;

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${RecipeImage}/${article?.canonicalUrl}`,
    },
    headline: `${article?.title} | ${WEB_META_TITLE}`,
    image: `${RecipeImage + (article?.bannerImage || article?.videoThumbnail)}`,
    author: {
      "@type": "Organization",
      name: `${WEB_META_TITLE}`,
    },
    publisher: {
      "@type": "Organization",
      name: `${DEFAULT_BANNER}`,
      logo: {
        "@type": "ImageObject",
        url: `${RecipeImage + ItemsHeader?.logoImage}`,
      },
    },
    datePublished: formattedDate,
  };

  return (
    <>
      <script type="application/ld+json">
        {RenderHTML(JSON.stringify(schemaData))}
      </script>
      <ArticlePage data={article} slug={slug} layout={Items}></ArticlePage>
    </>
  );
};

export default ArticleDetailPageV3;
