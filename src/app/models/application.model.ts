export interface Application {
  id: number;
  title: string;
  description: string;
  image: string;
  products: string[];
  specs: ApplicationSpecs;
}

export interface ApplicationSpecs {
  purity?: string;
  iron?: string;
  granulometry: string;
  refractoriness?: string;
  moisture?: string;
  uniformity?: string;
}
