export interface MarketplaceItem {
  _id: string;
  title: string;
  description: string;
  image: {
    _type: string;
    alt?: string;
    asset: {
      _ref: string;
      _type: "reference";
    };
  };
  category: string;
  price: number;
  availability: boolean;
  slug: {
    _type: string;
    current: string;
  };
}
