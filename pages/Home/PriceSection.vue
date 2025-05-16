<script lang="ts" setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

interface CreditPackCard {
  name: string
  price: string
  description: string
  features: string[]
  recommended?: boolean
}

const creditPackCards = computed<CreditPackCard[]>(() => {
  return [
    {
      name: '200 Credits',
      price: '$6.99',
      description: t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.VALID_DAYS'),
      features: [
        t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.SMALL_PROJECT'),
        t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.NO_SUBSCRIPTION'),
      ],
    },
    {
      name: '500 Credits',
      price: '$12.99',
      description: t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.VALID_DAYS'),
      features: [
        t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.CONTENT_CREATOR'),
        t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.SAVINGS_13'),
      ],
    },
    {
      name: '3000 Credits',
      price: '$69.99',
      description: t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.VALID_DAYS'),
      features: [
        t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.REGULAR_CREATOR'),
        t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.SAVINGS_17'),
      ],
      recommended: true,
    },
    {
      name: '10000 Credits',
      price: '$169.99',
      description: t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.VALID_DAYS'),
      features: [
        t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.TEAM_BUSINESS'),
        t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.SAVINGS_39'),
      ],
    },
  ]
})

interface CreditUsageTable {
  feature: string
  cost: string
  usageType: string
}

const creditUsageTable = computed<CreditUsageTable[]>(() => {
  return [
    {
      feature: 'Video Fetching',
      cost: '1 credit/30sec',
      usageType: 'Download Video',
    },
    {
      feature: 'Deconstruct Video',
      cost: '1 credit/30sec',
      usageType: 'Segment Shots',
    },
    {
      feature: 'Text Translation',
      cost: '2 credits/30sec',
      usageType: 'Translate Text',
    },
    {
      feature: 'AI Voice Cloning',
      cost: '4 credits/10sec',
      usageType: 'Clone Voice',
    },
    {
      feature: 'Text to Speech',
      cost: '20 credits/30sec',
      usageType: 'Generate Speech',
    },
    {
      feature: 'Dynamic Caption',
      cost: '20 credits/30sec',
      usageType: 'Generate Video',
    },
  ]
})
</script>

<template>
  <section
    id="pricing"
    class="py-20 bg-gray-900/30"
  >
    <div class="container mx-auto px-6">
      <h2 class="text-3xl font-bold text-center mb-8">
        {{ $t('FOREGROUND_HOME.PRICE_SECTION.TITLE') }}
      </h2>
      <p class="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
        {{ $t('FOREGROUND_HOME.PRICE_SECTION.SUBTITLE') }}
      </p>

      <!-- Credit Pack Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
        <div
          v-for="credit in creditPackCards"
          :key="credit.name"
          :class="credit.recommended ? ['border-purple-900', 'hover:shadow-purple-900/20'] : ['border-gray-800', 'hover:shadow-gray-700/20']"
          class="bg-black rounded-2xl p-6 hover:shadow-lg transition border flex flex-col"
        >
          <div class="flex-1">
            <h3 class="text-2xl font-bold mb-1">
              {{ credit.name }}
            </h3>
            <p class="text-gray-400 mb-6">
              {{ credit.description }}
            </p>
            <p class="text-4xl font-bold mb-8">
              {{ credit.price }}
            </p>
            <ul class="text-gray-400 mb-8 space-y-2 text-sm">
              <li
                v-for="feature in credit.features"
                :key="feature"
                class="flex items-center"
              >
                <v-svg-icon
                  name="right"
                  class="h-5 w-5 text-purple-400 mr-2"
                />
                {{ feature }}
              </li>
            </ul>
          </div>

          <TryFree>
            <button
              :class="credit.recommended ? ['bg-purple-600', 'hover:bg-purple-500'] : ['bg-gray-800', 'hover:bg-gray-700']"
              class="w-full text-white font-medium py-3 px-4 rounded-lg flex items-center justify-between transition"
            >
              <span>{{ $t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_PACKS.GET_STARTED') }}</span>
              <VSvgIcon
                name="arrow-right"
                class="h-5 w-5"
              />
            </button>
          </TryFree>
        </div>
      </div>

      <!-- Credit Usage Table -->
      <div class="max-w-4xl mx-auto">
        <h3 class="text-xl font-bold mb-6 text-center">
          {{ $t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_USAGE.TITLE') }}
        </h3>
        <div class="overflow-x-auto rounded-xl border border-gray-800">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-800 text-gray-400 border-b border-gray-700">
                <th class="p-3 text-left">
                  {{ $t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_USAGE.TABLE.FEATURE') }}
                </th>
                <th class="p-3 text-center">
                  {{ $t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_USAGE.TABLE.CREDIT_COST') }}
                </th>
                <th class="p-3 text-right">
                  {{ $t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_USAGE.TABLE.USAGE_TYPE') }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-800 bg-black/40">
              <tr
                v-for="creditUsage in creditUsageTable"
                :key="creditUsage.feature"
                class="hover:bg-gray-800/50"
              >
                <td class="p-3">
                  {{ creditUsage.feature }}
                </td>
                <td class="p-3 text-center">
                  {{ creditUsage.cost }}
                </td>
                <td class="p-3 text-right">
                  {{ creditUsage.usageType }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- Information / Disclaimer -->
        <div class="mt-6 flex items-start space-x-2 text-gray-400 text-sm">
          <VSvgIcon
            name="warning"
            class="h-5 w-5 flex-shrink-0 mt-0.5"
          />
          <p>{{ $t('FOREGROUND_HOME.PRICE_SECTION.CREDIT_USAGE.DISCLAIMER') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>

</style>
