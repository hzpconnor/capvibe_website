<script lang="ts" setup>

</script>

<template>
  <div>
    <section class="pt-32 pb-16">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-5xl font-bold mb-6">
          {{ $t('ABOUT.TITLE') }} <span class="gradient-text">Capvibe</span>
        </h1>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('ABOUT.SUBTITLE') }}
        </p>
      </div>
    </section>

    <!-- Our Story Section -->
    <section class="py-16">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-8">
            {{ $t('ABOUT.STORY.TITLE') }}
          </h2>
          <div class="prose prose-invert max-w-none">
            <p class="text-gray-300 mb-6">
              {{ $t('ABOUT.STORY.P1') }}
            </p>
            <p class="text-gray-300 mb-6">
              {{ $t('ABOUT.STORY.P2') }}
            </p>
            <p class="text-gray-300 mb-6">
              {{ $t('ABOUT.STORY.P3') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Mission Section -->
    <section class="py-16 bg-gray-900/30">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-3xl font-bold mb-8">
            {{ $t('ABOUT.MISSION.TITLE') }}
          </h2>
          <p class="text-xl text-gray-300 mb-8">
            {{ $t('ABOUT.MISSION.DESCRIPTION') }}
          </p>
          <div class="grid md:grid-cols-3 gap-8 mt-12">
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-clock text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4">
                {{ $t('ABOUT.MISSION.CARDS.WORK_SMARTER.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('ABOUT.MISSION.CARDS.WORK_SMARTER.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-paint-brush text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4">
                {{ $t('ABOUT.MISSION.CARDS.EXPRESS_YOURSELF.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('ABOUT.MISSION.CARDS.EXPRESS_YOURSELF.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-chart-line text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4">
                {{ $t('ABOUT.MISSION.CARDS.GROW_AUDIENCE.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('ABOUT.MISSION.CARDS.GROW_AUDIENCE.DESCRIPTION') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-16">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-12 text-center">
            {{ $t('ABOUT.TEAM.TITLE') }}
          </h2>
          <div class="grid md:grid-cols-3 gap-8">
            <!-- Team Member 1 -->
            <div class="text-center">
              <div class="w-40 h-40 rounded-full overflow-hidden mx-auto mb-4 bg-purple-900/20">
                <img
                  src="/images/Robert_Johnson.jpeg"
                  :alt="$t('ABOUT.TEAM.MEMBERS.ROBERT.NAME')"
                  class="w-full h-full object-cover"
                >
              </div>
              <h3 class="text-xl font-bold mb-1">
                {{ $t('ABOUT.TEAM.MEMBERS.ROBERT.NAME') }}
              </h3>
              <p class="text-purple-400 mb-3">
                {{ $t('ABOUT.TEAM.MEMBERS.ROBERT.POSITION') }}
              </p>
              <p class="text-gray-400 text-sm">
                {{ $t('ABOUT.TEAM.MEMBERS.ROBERT.DESCRIPTION') }}
              </p>
            </div>
            <!-- Team Member 2 -->
            <div class="text-center">
              <div class="w-40 h-40 rounded-full overflow-hidden mx-auto mb-4 bg-purple-900/20">
                <img
                  src="/images/Jennifer_Thompson.jpeg"
                  :alt="$t('ABOUT.TEAM.MEMBERS.MICHAEL.NAME')"
                  class="w-full h-full object-cover"
                >
              </div>
              <h3 class="text-xl font-bold mb-1">
                {{ $t('ABOUT.TEAM.MEMBERS.MICHAEL.NAME') }}
              </h3>
              <p class="text-purple-400 mb-3">
                {{ $t('ABOUT.TEAM.MEMBERS.MICHAEL.POSITION') }}
              </p>
              <p class="text-gray-400 text-sm">
                {{ $t('ABOUT.TEAM.MEMBERS.MICHAEL.DESCRIPTION') }}
              </p>
            </div>
            <!-- Team Member 3 -->
            <div class="text-center">
              <div class="w-40 h-40 rounded-full overflow-hidden mx-auto mb-4 bg-purple-900/20">
                <img
                  src="/images/Emily_Wilson.jpeg"
                  :alt="$t('ABOUT.TEAM.MEMBERS.EMILY.NAME')"
                  class="w-full h-full object-cover"
                >
              </div>
              <h3 class="text-xl font-bold mb-1">
                {{ $t('ABOUT.TEAM.MEMBERS.EMILY.NAME') }}
              </h3>
              <p class="text-purple-400 mb-3">
                {{ $t('ABOUT.TEAM.MEMBERS.EMILY.POSITION') }}
              </p>
              <p class="text-gray-400 text-sm">
                {{ $t('ABOUT.TEAM.MEMBERS.EMILY.DESCRIPTION') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="py-16 bg-gray-900/30">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-12 text-center">
            {{ $t('ABOUT.VALUES.TITLE') }}
          </h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <h3 class="text-xl font-bold mb-4">
                {{ $t('ABOUT.VALUES.ITEMS.INNOVATION.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('ABOUT.VALUES.ITEMS.INNOVATION.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <h3 class="text-xl font-bold mb-4">
                {{ $t('ABOUT.VALUES.ITEMS.CUSTOMER.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('ABOUT.VALUES.ITEMS.CUSTOMER.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <h3 class="text-xl font-bold mb-4">
                {{ $t('ABOUT.VALUES.ITEMS.ACTION.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('ABOUT.VALUES.ITEMS.ACTION.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <h3 class="text-xl font-bold mb-4">
                {{ $t('ABOUT.VALUES.ITEMS.EQUALITY.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('ABOUT.VALUES.ITEMS.EQUALITY.DESCRIPTION') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Join Us Section -->
    <section class="py-16 bg-gray-900/30">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold mb-8">
          {{ $t('ABOUT.JOIN_TEAM.TITLE') }}
        </h2>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('ABOUT.JOIN_TEAM.DESCRIPTION') }}
        </p>
        <NuxtLink
          to="/"
          class="inline-block bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-500"
        >{{ $t('ABOUT.JOIN_TEAM.BUTTON') }}</NuxtLink>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold mb-8">
          {{ $t('ABOUT.CTA.TITLE') }}
        </h2>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('ABOUT.CTA.DESCRIPTION') }}
        </p>
        <div class="flex justify-center space-x-4">
          <TryFree>
            <button class="bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-500">
              {{ $t('ABOUT.CTA.BUTTON') }}
            </button>
          </TryFree>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>

</style>
