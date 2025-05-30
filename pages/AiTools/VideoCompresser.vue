<script lang="ts" setup>
import { onMounted } from 'vue'

// Add Font Awesome CSS
useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
    }
  ]
})

onMounted(() => {
  // File input logic
  const fileInput = document.getElementById('fileInput') as HTMLInputElement;
  const fileNameDisplay = document.getElementById('fileNameDisplay') as HTMLElement;
  const fileSizeDisplay = document.getElementById('fileSizeDisplay') as HTMLElement;
  const chooseFileText = document.getElementById('chooseFileText') as HTMLElement;
  const dropzone = document.getElementById('dropzone') as HTMLElement;

  if (fileInput) {
    fileInput.addEventListener('change', function () {
      if (fileInput.files && fileInput.files.length > 0) {
        const file = fileInput.files[0];
        let name = file.name;
        if (name.length > 28) name = name.slice(0, 12) + '...' + name.slice(-12);
        if (chooseFileText) chooseFileText.textContent = name;
        if (fileNameDisplay) {
          fileNameDisplay.textContent = file.name;
          fileNameDisplay.classList.remove('hidden');
        }
        if (fileSizeDisplay) {
          fileSizeDisplay.textContent = (file.size / 1024 / 1024).toFixed(2) + ' MB';
          fileSizeDisplay.classList.remove('hidden');
        }
      } else {
        if (chooseFileText) chooseFileText.textContent = 'Choose Files';
        if (fileNameDisplay) fileNameDisplay.classList.add('hidden');
        if (fileSizeDisplay) fileSizeDisplay.classList.add('hidden');
      }
    });
  }

  // Drag & drop logic
  if (dropzone) {
    dropzone.addEventListener('dragover', function (e) {
      e.preventDefault();
      dropzone.classList.add('border-purple-500', 'bg-purple-200/40');
    });
    dropzone.addEventListener('dragleave', function (e) {
      e.preventDefault();
      dropzone.classList.remove('border-purple-500', 'bg-purple-200/40');
    });
    dropzone.addEventListener('drop', function (e) {
      e.preventDefault();
      dropzone.classList.remove('border-purple-500', 'bg-purple-200/40');
      if (e.dataTransfer && e.dataTransfer.files.length > 0 && fileInput) {
        fileInput.files = e.dataTransfer.files;
        fileInput.dispatchEvent(new Event('change'));
      }
    });
  }
  // Compress option card highlight logic
  const compressOptions = document.getElementById('compressOptions');
  if (compressOptions) {
    compressOptions.addEventListener('change', function (e) {
      const target = e.target as HTMLInputElement;
      if (target.name === 'compressLevel') {
        ['medium', 'high', 'low'].forEach(level => {
          const card = document.getElementById(`option-${level}`);
          if (card) {
            if (target.value === level) {
              card.classList.remove('border-gray-200', 'hover:border-purple-500', 'hover:bg-purple-50');
              card.classList.add('border-purple-500', 'bg-purple-50');
            } else {
              card.classList.remove('border-purple-500', 'bg-purple-50');
              card.classList.add('border-gray-200', 'hover:border-purple-500', 'hover:bg-purple-50');
            }
          }
        });
      }
    });
  }

  // 初始高亮
  const mediumOption = document.getElementById('option-medium');
  if (mediumOption) {
    mediumOption.classList.remove('border-gray-200', 'hover:border-purple-500', 'hover:bg-purple-50');
    mediumOption.classList.add('border-purple-500', 'bg-purple-50');
  }

  // 文件选择按钮点击触发input
  const chooseFileBtn = document.getElementById('chooseFileBtn');
  if (chooseFileBtn && fileInput) {
    chooseFileBtn.addEventListener('click', function (e) {
      e.preventDefault();
      fileInput.click();
    });
  }
})
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="pt-32 pb-16">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-5xl font-bold mb-6">
          <span class="gradient-text">{{ $t('VIDEO_COMPRESSOR.HERO.TITLE') }}</span>
        </h1>
        <p class="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          {{ $t('VIDEO_COMPRESSOR.HERO.DESCRIPTION') }}
        </p>
      </div>
    </section>
    <!-- File Upload Section -->
    <section class="max-w-2xl mx-auto px-4 mb-10">
      <div id="dropzone"
        class="border-2 border-dashed border-purple-300 bg-purple-100/30 rounded-2xl p-8 flex flex-col items-center justify-center relative transition hover:border-purple-400">
        <label for="fileInput" class="cursor-pointer flex flex-col items-center w-full">
          <button id="chooseFileBtn" type="button"
            class="bg-purple-500 hover:bg-purple-600 text-white font-semibold text-xl px-10 py-4 rounded-lg shadow-lg flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-purple-400 w-full max-w-xs justify-center">
            <i class="fa-solid fa-file-arrow-up text-2xl"></i>
            <span id="chooseFileText">Choose Files</span>
            <i class="fa-solid fa-chevron-down ml-2 text-base"></i>
          </button>
          <input id="fileInput" type="file" accept="video/*" class="hidden" />
          <div id="fileNameDisplay"
            class="mt-3 text-purple-400 text-base font-medium hidden w-full text-center truncate"></div>
          <div id="fileSizeDisplay" class="text-gray-400 text-sm hidden w-full text-center"></div>
        </label>
        <div id="fileInfo" class="mt-4 text-gray-700 text-base font-medium hidden"></div>
        <div class="mt-2 text-gray-500 text-sm">
          Max file size 1GB. <a href="/signup.html" class="text-purple-600 hover:underline">Sign Up</a> for more
        </div>
        <div class="mt-1 text-xs text-gray-400">
          By proceeding, you agree to our <a href="/terms.html" class="underline hover:text-purple-400">Terms of
            Use</a>.
        </div>
      </div>
    </section>

    <!-- Compress Option Section -->
    <section class="max-w-2xl mx-auto px-4 mb-16">
      <div class="bg-white/90 rounded-2xl shadow-lg p-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Compress</h2>
        <div id="compressOptions" class="flex flex-col gap-4">
          <label
            class="bg-white border-2 border-gray-200 rounded-2xl cursor-pointer transition-all p-5 group hover:border-purple-500 hover:bg-purple-50"
            id="option-medium">
            <div class="flex items-center gap-4">
              <input type="radio" name="compressLevel" value="medium"
                class="w-5 h-5 text-purple-600 border-purple-300 focus:ring-purple-500" checked />
              <span class="text-xl font-semibold text-gray-900">Medium Compression</span>
            </div>
            <div class="ml-10 text-gray-600 text-base">Balanced quality, size, and speed.</div>
          </label>
          <label
            class="bg-white border-2 border-gray-200 rounded-2xl cursor-pointer transition-all p-5 group hover:border-purple-500 hover:bg-purple-50"
            id="option-high">
            <div class="flex items-center gap-4">
              <input type="radio" name="compressLevel" value="high"
                class="w-5 h-5 text-purple-600 border-purple-300 focus:ring-purple-500" />
              <span class="text-xl font-semibold text-gray-900">High Compression</span>
            </div>
            <div class="ml-10 text-gray-600 text-base">Maximum file size reduction with good quality.</div>
          </label>
          <label
            class="bg-white border-2 border-gray-200 rounded-2xl cursor-pointer transition-all p-5 group hover:border-purple-500 hover:bg-purple-50"
            id="option-low">
            <div class="flex items-center gap-4">
              <input type="radio" name="compressLevel" value="low"
                class="w-5 h-5 text-purple-600 border-purple-300 focus:ring-purple-500" />
              <span class="text-xl font-semibold text-gray-900">Low Compression</span>
            </div>
            <div class="ml-10 text-gray-600 text-base">Preserve maximum quality with slight size reduction.</div>
          </label>
        </div>
        <div class="flex justify-center mt-8">
          <button id="compressConfirmBtn"
            class="bg-purple-600 hover:bg-purple-700 text-white text-lg font-semibold px-10 py-4 rounded-xl shadow-lg transition">Confirm</button>
        </div>
      </div>
    </section>

    <!-- Why Join Us Section -->
    <section class="py-16">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-8 text-center">
            {{ $t('VIDEO_COMPRESSOR.FEATURES.TITLE') }}
          </h2>
          <div class="grid md:grid-cols-3 gap-12">
            <div class="bg-purple-900/5 rounded-xl p-6 hover:bg-purple-900/10 transition">
              <h3 class="text-xl font-bold mb-4 text-center">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.REDUCE_FILE_SIZE.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.REDUCE_FILE_SIZE.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/5 rounded-xl p-6 hover:bg-purple-900/10 transition">
              <h3 class="text-xl font-bold mb-4 text-center">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.FAST_SECURE.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.FAST_SECURE.DESCRIPTION') }}
              </p>
            </div>
            <div class="bg-purple-900/5 rounded-xl p-6 hover:bg-purple-900/10 transition">
              <h3 class="text-xl font-bold mb-4 text-center">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.NO_WATERMARK.TITLE') }}
              </h3>
              <p class="text-gray-400">
                {{ $t('VIDEO_COMPRESSOR.FEATURES.NO_WATERMARK.DESCRIPTION') }}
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
          {{ $t('VIDEO_COMPRESSOR.CTA.TITLE') }}
        </h2>
        <div class="flex justify-center space-x-4">
          <a class="bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-500">{{
            $t('VIDEO_COMPRESSOR.CTA.BUTTON') }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped></style>
