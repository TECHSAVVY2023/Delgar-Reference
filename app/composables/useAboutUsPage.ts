import { onMounted } from 'vue';
import { usePageLoading } from "~/composables/usePageLoading";
import { useAboutUsData } from "~/composables/useAboutUsData";

export const useAboutUsPage = () => {
  const PAGE_LOADING_DELAY = 200; // ms
  const { stopLoading } = usePageLoading();
  const { hero, story, values, connect } = useAboutUsData();

  onMounted(() => {
    setTimeout(() => stopLoading(), PAGE_LOADING_DELAY);
  });

  return {
    hero,
    story,
    values,
    connect
  };
};
