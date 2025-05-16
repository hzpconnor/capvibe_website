<script lang="ts" setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

interface Benefits {
  title: string
  description: string
  iconClass: string
}

const benefits = computed<Benefits[]>(() => {
  return [
    {
      title: t('CAREERS.BENEFITS.ITEMS.HEALTHCARE.TITLE'),
      description: t('CAREERS.BENEFITS.ITEMS.HEALTHCARE.DESCRIPTION'),
      iconClass: 'fas fa-heart',
    },
    {
      title: t('CAREERS.BENEFITS.ITEMS.PTO.TITLE'),
      description: t('CAREERS.BENEFITS.ITEMS.PTO.DESCRIPTION'),
      iconClass: 'fas fa-umbrella-beach',
    },
    {
      title: t('CAREERS.BENEFITS.ITEMS.FLEX_WORK.TITLE'),
      description: t('CAREERS.BENEFITS.ITEMS.FLEX_WORK.DESCRIPTION'),
      iconClass: 'fas fa-laptop-house',
    },
    {
      title: t('CAREERS.BENEFITS.ITEMS.LEARNING.TITLE'),
      description: t('CAREERS.BENEFITS.ITEMS.LEARNING.DESCRIPTION'),
      iconClass: 'fas fa-graduation-cap',
    },
    {
      title: t('CAREERS.BENEFITS.ITEMS.EQUITY.TITLE'),
      description: t('CAREERS.BENEFITS.ITEMS.EQUITY.DESCRIPTION'),
      iconClass: 'fas fa-chart-line',
    },
    {
      title: t('CAREERS.BENEFITS.ITEMS.PERKS.TITLE'),
      description: t('CAREERS.BENEFITS.ITEMS.PERKS.DESCRIPTION'),
      iconClass: 'fas fa-coffee',
    },
  ]
})

interface Department {
  name: string
  openPositions: OpenPosition[]
}

interface OpenPosition {
  department: string
  city: string
  location?: string
  type: string
  title: string
  description: string
}

const departments = computed<Department[]>(() => {
  return [
    {
      name: 'Customer Experience',
      openPositions: [
        {
          department: 'Customer Experience',
          city: 'New York City',
          location: 'On-site',
          type: 'Full time',
          title: t('CAREERS.OPEN_POSITIONS.CUSTOMER_EXPERIENCE.COMMUNITY_MANAGER.TITLE'),
          description: t('CAREERS.OPEN_POSITIONS.CUSTOMER_EXPERIENCE.COMMUNITY_MANAGER.DESCRIPTION'),
        },
        {
          department: 'Customer Experience',
          city: 'New York City',
          type: 'Contract',
          title: t('CAREERS.OPEN_POSITIONS.CUSTOMER_EXPERIENCE.SUPPORT_AGENT.TITLE'),
          description: t('CAREERS.OPEN_POSITIONS.CUSTOMER_EXPERIENCE.SUPPORT_AGENT.DESCRIPTION'),
        },
        {
          department: 'Customer Experience',
          city: 'New York City',
          location: 'On-site',
          type: 'Full time',
          title: t('CAREERS.OPEN_POSITIONS.CUSTOMER_EXPERIENCE.ENABLEMENT_LEAD.TITLE'),
          description: t('CAREERS.OPEN_POSITIONS.CUSTOMER_EXPERIENCE.ENABLEMENT_LEAD.DESCRIPTION'),
        },
      ],
    },
    {
      name: 'Marketing',
      openPositions: [
        {
          department: 'Marketing',
          city: 'New York City',
          location: 'On-site',
          type: 'Full time',
          title: t('CAREERS.OPEN_POSITIONS.MARKETING.CONTENT_LEAD.TITLE'),
          description: t('CAREERS.OPEN_POSITIONS.MARKETING.CONTENT_LEAD.DESCRIPTION'),
        },
        {
          department: 'Marketing',
          city: 'New York City',
          location: 'On-site',
          type: 'Full time',
          title: t('CAREERS.OPEN_POSITIONS.MARKETING.CREATIVE_STRATEGY.TITLE'),
          description: t('CAREERS.OPEN_POSITIONS.MARKETING.CREATIVE_STRATEGY.DESCRIPTION'),
        },
        {
          department: 'Marketing',
          city: 'New York City',
          location: 'On-site',
          type: 'Full time',
          title: t('CAREERS.OPEN_POSITIONS.MARKETING.PERFORMANCE_MANAGER.TITLE'),
          description: t('CAREERS.OPEN_POSITIONS.MARKETING.PERFORMANCE_MANAGER.DESCRIPTION'),
        },
        {
          department: 'Marketing',
          city: 'New York City',
          location: 'On-site',
          type: 'Full time',
          title: t('CAREERS.OPEN_POSITIONS.MARKETING.PRODUCT_MARKETING.TITLE'),
          description: t('CAREERS.OPEN_POSITIONS.MARKETING.PRODUCT_MARKETING.DESCRIPTION'),
        },
        {
          department: 'Marketing',
          city: 'New York City',
          location: 'On-site',
          type: 'Intern',
          title: t('CAREERS.OPEN_POSITIONS.MARKETING.SOCIAL_MEDIA.TITLE'),
          description: t('CAREERS.OPEN_POSITIONS.MARKETING.SOCIAL_MEDIA.DESCRIPTION'),
        },
      ],
    },
    {
      name: 'Product',
      openPositions: [
        {
          department: 'Product',
          city: 'New York City',
          location: 'On-site',
          type: 'Full time',
          title: t('CAREERS.OPEN_POSITIONS.PRODUCT.GROWTH_PM.TITLE'),
          description: t('CAREERS.OPEN_POSITIONS.PRODUCT.GROWTH_PM.DESCRIPTION'),
        },
      ],
    },
  ]
})

interface HiringProcess {
  step: number
  title: string
  description: string
}

const hiringProcess = computed<HiringProcess[]>(() => {
  return [
    {
      step: 1,
      title: t('CAREERS.HIRING_PROCESS.STEPS.APPLICATION_REVIEW.TITLE'),
      description: t('CAREERS.HIRING_PROCESS.STEPS.APPLICATION_REVIEW.DESCRIPTION'),
    },
    {
      step: 2,
      title: t('CAREERS.HIRING_PROCESS.STEPS.SCREENING.TITLE'),
      description: t('CAREERS.HIRING_PROCESS.STEPS.SCREENING.DESCRIPTION'),
    },
    {
      step: 3,
      title: t('CAREERS.HIRING_PROCESS.STEPS.ASSESSMENT.TITLE'),
      description: t('CAREERS.HIRING_PROCESS.STEPS.ASSESSMENT.DESCRIPTION'),
    },
    {
      step: 4,
      title: t('CAREERS.HIRING_PROCESS.STEPS.INTERVIEWS.TITLE'),
      description: t('CAREERS.HIRING_PROCESS.STEPS.INTERVIEWS.DESCRIPTION'),
    },
    {
      step: 5,
      title: t('CAREERS.HIRING_PROCESS.STEPS.OFFER.TITLE'),
      description: t('CAREERS.HIRING_PROCESS.STEPS.OFFER.DESCRIPTION'),
    },
  ]
})
</script>

<template>
  <div>
    <section class="pt-32 pb-16">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-5xl font-bold mb-6">
          {{ $t('CAREERS.HERO.TITLE') }}
        </h1>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('CAREERS.HERO.DESCRIPTION') }}
        </p>
      </div>
    </section>

    <!-- Why Join Us Section -->
    <section class="py-16">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-8 text-center">
            {{ $t('CAREERS.WHY_JOIN_US.TITLE') }}
          </h2>
          <div class="grid md:grid-cols-3 gap-8">
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-rocket text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4 text-center">
                {{ $t('CAREERS.WHY_JOIN_US.IMPACTFUL.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('CAREERS.WHY_JOIN_US.IMPACTFUL.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-brain text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4 text-center">
                {{ $t('CAREERS.WHY_JOIN_US.INNOVATION.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('CAREERS.WHY_JOIN_US.INNOVATION.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20 transition">
              <div class="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-users text-purple-400 text-xl" />
              </div>
              <h3 class="text-xl font-bold mb-4 text-center">
                {{ $t('CAREERS.WHY_JOIN_US.CULTURE.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('CAREERS.WHY_JOIN_US.CULTURE.DESCRIPTION') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Benefits Section -->
    <section class="py-16 bg-gray-900/30">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-12 text-center">
            {{ $t('CAREERS.BENEFITS.TITLE') }}
          </h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div
              v-for="benefit in benefits"
              :key="benefit.title"
              class="flex items-start space-x-4"
            >
              <div class="w-10 h-10 bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                <i
                  :class="benefit.iconClass"
                  class="text-purple-400"
                />
              </div>
              <div>
                <h3 class="text-xl font-bold mb-2">
                  {{ benefit.title }}
                </h3>
                <p class="text-gray-400">
                  {{ benefit.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Open Positions Section -->
    <section class="py-16">
      <div class="container mx-auto px-6">
        <h2 class="text-3xl font-bold mb-12 text-center">
          {{ $t('CAREERS.OPEN_POSITIONS.TITLE') }}
        </h2>

        <div
          v-for="department in departments"
          :key="department.name"
          class="mb-16"
        >
          <h3 class="text-2xl font-bold mb-8 text-gray-200">
            {{ department.name }}
          </h3>

          <div class="space-y-6">
            <div
              v-for="position in department.openPositions"
              :key="position.title"
              class="job-card bg-purple-900/10 rounded-xl p-6 hover:bg-purple-900/20"
            >
              <h4 class="text-xl font-bold mb-3 text-purple-400">
                {{ position.title }}
              </h4>
              <p class="text-gray-400 mb-4">
                {{ position.department }} • {{ position.city }} • {{ position.type }} • {{ position.location }}
              </p>
              <p class="text-gray-400 mb-6">
                {{ position.description }}
              </p>
              <a
                href="mailto:careers@capvibe.ai"
                class="inline-block bg-purple-900/30 text-white px-6 py-2 rounded-lg hover:bg-purple-900/50 transition"
              >{{ $t('CAREERS.OPEN_POSITIONS.APPLY_NOW') }}</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Application Process Section -->
    <section class="py-16 bg-gray-900/30">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-8 text-center">
            {{ $t('CAREERS.HIRING_PROCESS.TITLE') }}
          </h2>
          <div class="relative">
            <!-- Timeline Line -->
            <div class="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-purple-900" />

            <div
              v-for="step in hiringProcess"
              :key="step.step"
              class="relative z-10 mb-12"
            >
              <div class="flex items-center justify-center mb-4">
                <div class="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {{ step.step }}
                </div>
              </div>
              <div class="bg-purple-900/10 rounded-xl p-6 max-w-lg mx-auto">
                <h3 class="text-xl font-bold mb-2">
                  {{ step.title }}
                </h3>
                <p class="text-gray-400">
                  {{ step.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold mb-8">
          {{ $t('CAREERS.CTA.TITLE') }}
        </h2>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('CAREERS.CTA.DESCRIPTION') }}
        </p>
        <a
          href="mailto:careers@capvibe.ai"
          class="inline-block bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-500"
        >{{ $t('CAREERS.CTA.CONTACT_US') }}</a>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.job-card {
  transition: all 0.3s ease;
}
.job-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(147,51,234,0.2);
}
</style>
