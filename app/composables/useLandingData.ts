import landingData from "~/data/landing.json";
import { computed, onMounted } from "vue";
import { useCategoryBrowse } from "~/composables/useCategoryBrowse";

export interface NavLink {
  label: string;
  href: string;
}

export interface TrustReason {
  icon: string;
  title: string;
  description: string;
}

export interface BrowseCategory {
  id: number;
  name: string;
  image: string;
  backTitle: string;
  backSubtitle: string;
}

export interface CatalogProduct {
  id: number;
  category: string;
  categoryClass: string;
  subcategory: string;
  name: string;
  price: string;
  stock: number;
  image: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export const useLandingData = () => {
  const data = useState("landing", () => landingData as typeof landingData);
  const { categories: apiCategories, loadCategories } = useCategoryBrowse();

  onMounted(async () => {
    await loadCategories();
  });

  const dynamicCategoryLinks = computed<NavLink[]>(() => {
    const filteredCategories = apiCategories.value.filter((cat) => {
      const name = cat.name.toLowerCase().trim();
      return name !== 'all products' && name !== 'all';
    });
    const links = filteredCategories
      .sort((a, b) => {
        if (a.name.toLowerCase() === 'others') return 1;
        if (b.name.toLowerCase() === 'others') return -1;
        return 0;
      })
      .map((category) => ({
        label: category.name,
        href: `/client/catalog?category=${encodeURIComponent(category.name)}`,
      }));
    return [
      { label: "All Products", href: "/client/catalog" },
      ...links
    ];
  });

  return {
    site: computed(() => data.value.site),
    nav: computed(() => ({
      ...data.value.nav,
      categoryLinks: dynamicCategoryLinks.value,
    })),
    hero: computed(() => data.value.hero),
    trust: computed(() => data.value.trust),
    browseCategories: computed(() => data.value.browseCategories),
    catalog: computed(() => data.value.catalog),
    about: computed(() => data.value.about),
    contact: computed(() => data.value.contact),
    footer: computed(() => data.value.footer),
    fab: computed(() => data.value.fab),
  };
};
