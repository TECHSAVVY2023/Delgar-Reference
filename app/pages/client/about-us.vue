<script setup lang="ts">
/**
 * About Us Page
 * Displays company information including hero section, story, values, and contact
 * Orchestrates multiple about-us specific components with centralized data management
 */
import { useAboutUsPage } from "~/composables/useAboutUsPage";

const { hero, story, values, connect } = useAboutUsPage();
</script>

<template>
  <main class="min-h-screen bg-linear-to-b from-white via-slate-50 to-slate-100 text-slate-900 antialiased">
    <ClientHeader />

    <ClientAboutUsHero
      :title="hero.title"
      :subtitle="hero.subtitle"
      :image="hero.image"
      :image-alt="hero.imageAlt"
    />

    <ClientAboutUsStory
      :section-label="story.sectionLabel"
      :title="story.title"
      :paragraphs="story.paragraphs"
      :stats="story.stats"
    />

    <ClientAboutUsValues
      :section-label="values.sectionLabel"
      :title="values.title"
      :items="values.items"
    />

    <ClientAboutUsConnect
      :title="connect.title"
      :subtitle="connect.subtitle"
      :social-links="connect.socialLinks"
      :back-to-home-label="connect.backToHomeLabel"
      :back-to-home-href="connect.backToHomeHref"
      :contact-label="connect.contactLabel"
      :contact-href="connect.contactHref"
    />

    <ClientFooter />
   
  </main>
</template>
