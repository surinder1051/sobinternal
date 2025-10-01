export interface ArticleType {
  title: string;
  pageSlug: string;
  articleInitialText: string;
  bannerImage: string;
  bannerCode: string[];
  bannerText: string;
  postedBy: string;
  postedDate: number;
  initialText: string;
  category: any[];
  blockQuotationElement: string;
  howToImage: string;
  howToDescription: string;
  subheading: string;
  subHeadingDescription: string;
  heroTiles: HeroTile[];
  faqTitle: string;
  faqs: any[];
  relatedArticles: string;
  articleList: any[];
  discoverMoreInspiration: string;
  discoverMoreInspirationurl: string;
  productList: any[];
  bottomDescription: string;
  recipeList: any[];
  orderNow: string;
  articleInitialImage: string;
  heading: string;
  headingType: string;
  description: string;
  heroBannerWithCta: any[];
  heroTilesArticle: HeroTilesArticle[];
  articleType: string;
  createdAt: number;
  updatedAt: number;
  videoUrl: string;
  videoThumbnail: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  additionalKeywords: string;
  canonicalUrl: string;
  objectID: string;
  _highlightResult: HighlightResult;
}
interface HeroTilesArticle {
  heroHeading: string;
  heroHeaderContent: null;
  herotitle: string;
  description: string;
  imagePosition: string;
  imagePath: string;
  heroBottomContent: string;
}

interface HeroTile {
  herotitle: string;
  description: string;
  imagePosition: string;
  imagePath: string;
  bottomDescription: null;
}

export type HighlightResult = {
  [key: string]: {
    value: string;
    matchLevel: string;
    fullyHighlighted?: boolean;
    matchedWords: string[];
  };
};
