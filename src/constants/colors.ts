export interface ColorScheme {
  bg: string;
  light: string;
}

// Category-specific color schemes that match their theme and icons
export const CATEGORY_COLORS: Record<string, ColorScheme> = {
  // Electronics & Technology - Blue/Tech colors
  'smartphones': { bg: "#4A90E2", light: "#E3F2FD" },
  'laptops': { bg: "#5C6BC0", light: "#E8EAF6" },
  'tablets': { bg: "#42A5F5", light: "#E1F5FE" },
  'mobile-accessories': { bg: "#26C6DA", light: "#E0F7FA" },
  
  // Fashion & Accessories - Varied fashion colors
  'mens-shirts': { bg: "#5D4E89", light: "#EDE7F6" },
  'mens-shoes': { bg: "#6D4C41", light: "#EFEBE9" },
  'mens-watches': { bg: "#455A64", light: "#ECEFF1" },
  'womens-dresses': { bg: "#EC407A", light: "#FCE4EC" },
  'womens-shoes': { bg: "#D81B60", light: "#F8BBD0" },
  'womens-watches': { bg: "#8E24AA", light: "#F3E5F5" },
  'womens-bags': { bg: "#AB47BC", light: "#F3E5F5" },
  'womens-jewellery': { bg: "#FFB300", light: "#FFF8E1" },
  'sunglasses': { bg: "#424242", light: "#FAFAFA" },
  'tops': { bg: "#FF7043", light: "#FBE9E7" },
  
  // Beauty & Personal Care - Pink/Purple tones
  'beauty': { bg: "#F06292", light: "#FCE4EC" },
  'fragrances': { bg: "#BA68C8", light: "#F3E5F5" },
  'skin-care': { bg: "#FF80AB", light: "#FCE4EC" },
  
  // Home & Living - Warm/Earthy tones
  'furniture': { bg: "#8D6E63", light: "#EFEBE9" },
  'home-decoration': { bg: "#A1887F", light: "#F5F5F5" },
  'kitchen-accessories': { bg: "#78909C", light: "#ECEFF1" },
  'groceries': { bg: "#66BB6A", light: "#E8F5E9" },
  
  // Vehicles - Dark/Bold colors
  'vehicle': { bg: "#EF5350", light: "#FFEBEE" },
  'motorcycle': { bg: "#FF5722", light: "#FBE9E7" },
  'automotive': { bg: "#F44336", light: "#FFEBEE" },
  
  // Sports - Energetic colors
  'sports-accessories': { bg: "#26A69A", light: "#E0F2F1" },
  
  // Default fallback
  'default': { bg: "#9E9E9E", light: "#F5F5F5" },
};

export const getCategoryColorScheme = (categorySlug: string): ColorScheme => {
  const normalizedSlug = categorySlug.toLowerCase().replace(/\s+/g, '-');
  return CATEGORY_COLORS[normalizedSlug] || CATEGORY_COLORS['default'];
};
