export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string;
  images?: string[];
  category: string;
  isMainProduct?: boolean;
  applications: string[];
  specs: ProductSpecs;
  features: string[];
}

export interface ProductSpecs {
  sio2?: string;
  fe2o3?: string;
  al2o3?: string;
  na2o?: string;
  k2o?: string;
  cao?: string;
  tio2?: string;
  caco3?: string;
  granulometrie: string;
  humidite: string;
  couleur?: string;
  densite: string;
  pointFusion?: string;
  blancheur?: string;
  ph?: string;
  types?: string;
  couleurs?: string;
  resistance?: string;
  porosite?: string;
  proprete?: string;
  teneurArgile?: string;
  equivalentSable?: string;
  packaging: string;
}
