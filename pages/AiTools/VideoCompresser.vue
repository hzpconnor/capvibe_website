<script lang="ts" setup>

</script>

<template>
  <div>
    <section class="pt-32 pb-16">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-5xl font-bold mb-6">
          {{ $t('PARTNERS.TITLE') }} <span class="gradient-text">{{ $t('PARTNERS.TITLE_HIGHLIGHT') }}</span>
        </h1>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('PARTNERS.SUBTITLE') }}
        </p>
      </div>
    </section>

    <!-- Partnership Opportunities Section -->
    <section class="py-16">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-8">
            {{ $t('PARTNERS.PARTNERSHIP_OPPORTUNITIES.TITLE') }}
          </h2>
          <div class="prose prose-invert max-w-none">
            <p class="text-gray-300 mb-6">
              {{ $t('PARTNERS.PARTNERSHIP_OPPORTUNITIES.DESCRIPTION_1') }}
            </p>
            <p class="text-gray-300 mb-6">
              {{ $t('PARTNERS.PARTNERSHIP_OPPORTUNITIES.DESCRIPTION_2') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Partnership Types Section -->
    <section class="py-16 bg-gray-900/30">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-12 text-center">
            {{ $t('PARTNERS.PARTNERSHIP_TYPES.TITLE') }}
          </h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mb-4">
                <i class="fas fa-plug text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4">
                {{ $t('PARTNERS.PARTNERSHIP_TYPES.TECH_INTEGRATION.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('PARTNERS.PARTNERSHIP_TYPES.TECH_INTEGRATION.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mb-4">
                <i class="fas fa-handshake text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4">
                {{ $t('PARTNERS.PARTNERSHIP_TYPES.RESELLER.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('PARTNERS.PARTNERSHIP_TYPES.RESELLER.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mb-4">
                <i class="fas fa-bullhorn text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4">
                {{ $t('PARTNERS.PARTNERSHIP_TYPES.MARKETING.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('PARTNERS.PARTNERSHIP_TYPES.MARKETING.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mb-4">
                <i class="fas fa-graduation-cap text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4">
                {{ $t('PARTNERS.PARTNERSHIP_TYPES.EDUCATION.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('PARTNERS.PARTNERSHIP_TYPES.EDUCATION.DESCRIPTION') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Partner Benefits Section -->
    <section class="py-16 bg-gray-900/30">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-12 text-center">
            {{ $t('PARTNERS.BENEFITS.TITLE') }}
          </h2>
          <div class="grid md:grid-cols-3 gap-8">
            <div class="text-center">
              <div class="w-16 h-16 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-chart-pie text-purple-400 text-2xl" />
              </div>
              <h3 class="text-xl font-bold mb-3">
                {{ $t('PARTNERS.BENEFITS.MARKET_EXPANSION.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('PARTNERS.BENEFITS.MARKET_EXPANSION.DESCRIPTION') }}
              </p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-dollar-sign text-purple-400 text-2xl" />
              </div>
              <h3 class="text-xl font-bold mb-3">
                {{ $t('PARTNERS.BENEFITS.REVENUE_GROWTH.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('PARTNERS.BENEFITS.REVENUE_GROWTH.DESCRIPTION') }}
              </p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-rocket text-purple-400 text-2xl" />
              </div>
              <h3 class="text-xl font-bold mb-3">
                {{ $t('PARTNERS.BENEFITS.INNOVATION_EDGE.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('PARTNERS.BENEFITS.INNOVATION_EDGE.DESCRIPTION') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold mb-8">
          {{ $t('PARTNERS.CTA.TITLE') }}
        </h2>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('PARTNERS.CTA.SUBTITLE') }}
        </p>
        <div class="flex justify-center space-x-4">
          <a
            href="mailto:partnerships@capvibe.ai"
            class="bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-500"
          >{{ $t('PARTNERS.CTA.CONTACT_BUTTON') }}</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>

</style>
