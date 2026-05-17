import { computed } from 'vue';
import aboutUsData from "~/data/about-us.json";

/**
 * About Us Data Composable
 * Manages reactive state for about-us page content
 * Provides hero, story, values, and contact section data
 */

// ==================== Type Definitions ====================

/**
 * Statistics displayed in story section (e.g., founded year, team size)
 */
export interface AboutUsStat {
  value: string;
  label: string;
}

/**
 * Company values with icon, title, and description
 */
export interface AboutUsValueItem {
  icon: string;
  title: string;
  description: string;
}

/**
 * Social media link for connect section
 */
export interface AboutUsSocialLink {
  name: string;
  url: string;
  icon: string;
}

/**
 * About Us Data Structure
 * Matches the structure of about-us.json
 */
type AboutUsDataType = typeof aboutUsData;

// ==================== Composable ====================

/**
 * About Us Data Composable
 * Provides reactive computed properties for all about-us page sections
 * @returns Object containing hero, story, values, and connect computed properties
 */
export const useAboutUsData = () => {
  // Initialize shared state for all about-us data
  const data = useState<AboutUsDataType>("aboutUs", () => aboutUsData as AboutUsDataType);

  // ==================== Computed Properties ====================
  return {
    /**
     * Hero section data (title, subtitle, image)
     */
    hero: computed(() => data.value.hero),

    /**
     * Story section data (label, title, paragraphs, stats)
     */
    story: computed(() => data.value.story),

    /**
     * Values section data (label, title, value items)
     */
    values: computed(() => data.value.values),

    /**
     * Connect section data (title, subtitle, social links, CTAs)
     */
    connect: computed(() => data.value.connect),
  };
};
