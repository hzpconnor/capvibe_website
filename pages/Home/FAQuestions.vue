<script lang="ts" setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const questionOpenIndex = ref(-1)

interface Question {
  question: string
  answer: string
}

const questions = computed<Question[]>(() => {
  return [
    {
      question: t('FOREGROUND_HOME.FAQ.ITEMS.AI_CAPTION.QUESTION'),
      answer: t('FOREGROUND_HOME.FAQ.ITEMS.AI_CAPTION.ANSWER'),
    },
    {
      question: t('FOREGROUND_HOME.FAQ.ITEMS.VIDEO_FORMATS.QUESTION'),
      answer: t('FOREGROUND_HOME.FAQ.ITEMS.VIDEO_FORMATS.ANSWER'),
    },
    {
      question: t('FOREGROUND_HOME.FAQ.ITEMS.LANGUAGES.QUESTION'),
      answer: t('FOREGROUND_HOME.FAQ.ITEMS.LANGUAGES.ANSWER'),
    },
    {
      question: t('FOREGROUND_HOME.FAQ.ITEMS.ACCURACY.QUESTION'),
      answer: t('FOREGROUND_HOME.FAQ.ITEMS.ACCURACY.ANSWER'),
    },
    {
      question: t('FOREGROUND_HOME.FAQ.ITEMS.CUSTOMIZATION.QUESTION'),
      answer: t('FOREGROUND_HOME.FAQ.ITEMS.CUSTOMIZATION.ANSWER'),
    },
    {
      question: t('FOREGROUND_HOME.FAQ.ITEMS.EXPORT.QUESTION'),
      answer: t('FOREGROUND_HOME.FAQ.ITEMS.EXPORT.ANSWER'),
    },
  ]
})

const toggleQuestion = (index: number) => {
  questionOpenIndex.value = questionOpenIndex.value === index ? -1 : index
}
</script>

<template>
  <section class="py-20">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl font-bold text-center mb-16">
        {{ $t('FOREGROUND_HOME.FAQ.TITLE') }}
      </h2>
      <div class="max-w-3xl mx-auto space-y-4">
        <div
          v-for="(question, index) in questions"
          :key="index"
          class="p-6 border border-purple-900 rounded-xl overflow-hidden"
        >
          <button
            class="faq-toggle flex justify-between items-center w-full hover:bg-purple-900/10 transition"
            @click="toggleQuestion(index)"
          >
            <span class="text-lg font-medium">
              {{ question.question }}
            </span>
            <i
              class="fas fa-chevron-down text-purple-400 transition-transform"
              :style="{ transform: questionOpenIndex === index ? 'rotate(180deg)' : 'rotate(0deg)' }"
            />
          </button>
          <div
            :class="questionOpenIndex === index ? 'faq-content-open' : ''"
            class="faq-content bg-gray-900/30"
          >
            <p class="text-gray-400 pt-6">
              {{ question.answer }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.faq-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 150ms cubic-bezier(0.4, 0, 0.2, 1);
}

.faq-content-open {
  max-height: 500px;
}
</style>
