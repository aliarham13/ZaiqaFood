export type CategorySlug = "shawarma" | "burger" | "fries" | "pizza";

export interface ProductSize {
  name: string;
  price: string;
}

export interface Product {
  id: string;
  name: string;
  price: string | null;
  sizes?: ProductSize[];
  description?: string;
  image: string;
  imageAlt: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  products: Product[];
}

export interface Extra {
  id: string;
  name: string;
  price: string;
  description: string;
}

export interface Locale {
  brand: {
    name: string;
    wordmark: string;
    tagline: string;
    homeLabel: string;
    ownerName: string;
    ownerTitle: string;
  };
  metadata: { title: string; description: string };
  navigation: {
    allMenu: string;
    menu: string;
    backToMenu: string;
    shareMenu: string;
    createQr: string;
    closeShare: string;
    categoriesLabel: string;
  };
  home: {
    title: string;
    description: string;
    heroNote: string;
    categoriesLabel: string;
    extrasTitle: string;
    extrasDescription: string;
  };
  footer: { credit: string };
  categories: Category[];
  extras: { items: Extra[] };
  common: {
    priceOnRequest: string;
    productListLabel: string;
    menuPath: string;
    loading: string;
    error: string;
    notFoundTitle: string;
    notFoundDescription: string;
    backToMenuAction: string;
  };
  qr: {
    pageTitle: string;
    description: string;
    states: { id: string; label: string }[];
    menuUrl: string;
    menuUrlPlaceholder: string;
    invalidUrl: string;
    generateButton: string;
    emptyTitle: string;
    emptyDescription: string;
    generating: string;
    errorTitle: string;
    errorDescription: string;
    previewAlt: string;
    scanPrompt: string;
    downloadButton: string;
    downloadFileName: string;
    downloadError: string;
    copyButton: string;
    downloadSuccess: string;
    copySuccess: string;
    copyUnavailable: string;
    statusLabel: string;
  };
  share: {
    title: string;
    description: string;
    previewAlt: string;
    whatsApp: string;
    messages: string;
    more: string;
    readyMessage: string;
    copyButton: string;
    downloadButton: string;
    downloadFileName: string;
    downloadError: string;
    copySuccess: string;
    copyUnavailable: string;
    downloadSuccess: string;
    shareSuccess: string;
    shareCancelled: string;
    shareError: string;
    openingWhatsApp: string;
    openingMessages: string;
    shareTitle: string;
    shareDescription: string;
  };
  loadingScreen: { message: string; accessibleLabel: string };
  categoryErrors: { notFoundTitle: string; notFoundDescription: string; singleItemHint: string };
}
