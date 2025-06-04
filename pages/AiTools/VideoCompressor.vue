<script lang="ts" setup>
import { onMounted, ref } from 'vue'

import { FFmpeg } from '@ffmpeg/ffmpeg'
// Import types directly from the main package to avoid path issues
import type { LogEvent } from '@ffmpeg/ffmpeg'
import { fetchFile, toBlobURL } from '@ffmpeg/util'

const baseURL = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm'

// Reactive state
const isLoading = ref(true)
const isCompressing = ref(false)
const compressionProgress = ref(0)
const uploadedFile = ref<File | null>(null)
const compressedVideoUrl = ref('')
const message = ref('Loading FFmpeg...')
const originalSize = ref(0)
const compressedSize = ref(0)

// FFmpeg instance
const ffmpeg = new FFmpeg()

// Initialize FFmpeg
async function initFFmpeg() {
  try {
    ffmpeg.on('log', ({ message: msg }: LogEvent) => {
      console.log(msg)
    })
    
    ffmpeg.on('progress', ({ progress }) => {
      compressionProgress.value = Math.round(progress * 100)
    })

    await ffmpeg.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    })
    
    message.value = 'FFmpeg loaded successfully'
    isLoading.value = false
  } catch (error) {
    message.value = `Error loading FFmpeg: ${error}`
    isLoading.value = false
  }
}

// Compress video
async function compressVideo() {
  if (!uploadedFile.value || isCompressing.value) return
  
  try {
    isCompressing.value = true
    compressionProgress.value = 0
    message.value = 'Starting compression...'
    
    const fileName = uploadedFile.value.name
    const outputName = `compressed_${fileName.replace(/\.[^/.]+$/, '')}.mp4`
    
    // Get compression level
    const compressLevel = (document.querySelector('input[name="compressLevel"]:checked') as HTMLInputElement)?.value || 'medium'
    
    // Set parameters based on compression level
    let ffmpegArgs: string[]
    switch (compressLevel) {
      case 'low':
        ffmpegArgs = ['-i', fileName, '-crf', '23', '-preset', 'ultrafast', outputName]
        break
      case 'high':
        ffmpegArgs = ['-i', fileName, '-crf', '40', '-preset', 'ultrafast', outputName]
        break
      default: // medium
        ffmpegArgs = ['-i', fileName, '-crf', '28', '-preset', 'ultrafast', outputName]
    }
    
    // Record original file size
    originalSize.value = uploadedFile.value.size
    
    // Write file to FFmpeg
    await ffmpeg.writeFile(fileName, await fetchFile(uploadedFile.value))
    
    // Execute compression
    const startTime = Date.now()
    await ffmpeg.exec(ffmpegArgs)
    const duration = (Date.now() - startTime) / 1000
      // Read compressed file
    const data = await ffmpeg.readFile(outputName)
    const blob = new Blob([data as Uint8Array], { type: 'video/mp4' })
    compressedVideoUrl.value = URL.createObjectURL(blob)
    compressedSize.value = blob.size
    
    // Clean up temporary files
    await ffmpeg.deleteFile(fileName)
    await ffmpeg.deleteFile(outputName)
    
    const compressionRatio = ((originalSize.value - compressedSize.value) / originalSize.value * 100).toFixed(1)
    message.value = `Compression completed in ${duration.toFixed(2)} seconds. Size reduced by ${compressionRatio}%`
    
    // Trigger download
    const a = document.createElement('a')
    a.href = compressedVideoUrl.value
    a.download = outputName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    
  } catch (error) {
    message.value = `Compression failed: ${error}`
    console.error('Compression error:', error)
  } finally {
    isCompressing.value = false
    compressionProgress.value = 0
  }
}

// Add Font Awesome CSS
useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
    }
  ]
})

// Initialize
onMounted(() => {
  initFFmpeg()
  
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
        uploadedFile.value = file; // Save file to reactive variable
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
        uploadedFile.value = null; // Clear file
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

  // Initial highlight
  const mediumOption = document.getElementById('option-medium');
  if (mediumOption) {
    mediumOption.classList.remove('border-gray-200', 'hover:border-purple-500', 'hover:bg-purple-50');
    mediumOption.classList.add('border-purple-500', 'bg-purple-50');
  }
  // File select button click triggers input
  const chooseFileBtn = document.getElementById('chooseFileBtn');
  if (chooseFileBtn && fileInput) {
    chooseFileBtn.addEventListener('click', function (e) {
      e.preventDefault();
      fileInput.click();
    });
  }

  // Compress button event handler
  const compressConfirmBtn = document.getElementById('compressConfirmBtn');
  if (compressConfirmBtn) {
    compressConfirmBtn.addEventListener('click', function (e) {
      e.preventDefault();
      compressVideo();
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
            <span id="chooseFileText">{{ $t('VIDEO_COMPRESSOR.FILE_UPLOAD.CHOOSE_FILES') }}</span>
            <i class="fa-solid fa-chevron-down ml-2 text-base"></i>
          </button>
          <input id="fileInput" type="file" accept="video/*" class="hidden" />
          <div id="fileNameDisplay"
            class="mt-3 text-purple-400 text-base font-medium hidden w-full text-center truncate"></div>
          <div id="fileSizeDisplay" class="text-gray-400 text-sm hidden w-full text-center"></div>
        </label>
        <div id="fileInfo" class="mt-4 text-gray-700 text-base font-medium hidden"></div>
        <div class="mt-2 text-gray-500 text-sm">
          {{ $t('VIDEO_COMPRESSOR.FILE_UPLOAD.MAX_SIZE') }} <a href="/signup.html" class="text-purple-600 hover:underline">{{ $t('VIDEO_COMPRESSOR.FILE_UPLOAD.SIGN_UP') }}</a> {{ $t('VIDEO_COMPRESSOR.FILE_UPLOAD.FOR_MORE') }}
        </div>
        <div class="mt-1 text-xs text-gray-400">
          {{ $t('VIDEO_COMPRESSOR.FILE_UPLOAD.AGREEMENT_PREFIX') }} <a href="/terms.html" class="underline hover:text-purple-400">{{ $t('VIDEO_COMPRESSOR.FILE_UPLOAD.TERMS_OF_USE') }}</a>.
        </div>
      </div>
    </section>

    <!-- Compress Option Section -->
    <section class="max-w-2xl mx-auto px-4 mb-16">
      <div class="bg-white/90 rounded-2xl shadow-lg p-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">{{ $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.TITLE') }}</h2>
        <div id="compressOptions" class="flex flex-col gap-4">
          <label
            class="bg-white border-2 border-gray-200 rounded-2xl cursor-pointer transition-all p-5 group hover:border-purple-500 hover:bg-purple-50"
            id="option-medium">
            <div class="flex items-center gap-4">
              <input type="radio" name="compressLevel" value="medium"
                class="w-5 h-5 text-purple-600 border-purple-300 focus:ring-purple-500" checked />
              <span class="text-xl font-semibold text-gray-900">{{ $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.MEDIUM_LABEL') }}</span>
            </div>
            <div class="ml-10 text-gray-600 text-base">{{ $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.MEDIUM_DESCRIPTION') }}</div>
          </label>
          <label
            class="bg-white border-2 border-gray-200 rounded-2xl cursor-pointer transition-all p-5 group hover:border-purple-500 hover:bg-purple-50"
            id="option-high">
            <div class="flex items-center gap-4">
              <input type="radio" name="compressLevel" value="high"
                class="w-5 h-5 text-purple-600 border-purple-300 focus:ring-purple-500" />
              <span class="text-xl font-semibold text-gray-900">{{ $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.HIGH_LABEL') }}</span>
            </div>
            <div class="ml-10 text-gray-600 text-base">{{ $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.HIGH_DESCRIPTION') }}</div>
          </label>
          <label
            class="bg-white border-2 border-gray-200 rounded-2xl cursor-pointer transition-all p-5 group hover:border-purple-500 hover:bg-purple-50"
            id="option-low">
            <div class="flex items-center gap-4">
              <input type="radio" name="compressLevel" value="low"
                class="w-5 h-5 text-purple-600 border-purple-300 focus:ring-purple-500" />
              <span class="text-xl font-semibold text-gray-900">{{ $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.LOW_LABEL') }}</span>
            </div>
            <div class="ml-10 text-gray-600 text-base">{{ $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.LOW_DESCRIPTION') }}</div>
          </label>
        </div>        <div class="flex justify-center mt-8">
          <button id="compressConfirmBtn"
            :disabled="!uploadedFile || isCompressing || isLoading"
            class="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white text-lg font-semibold px-10 py-4 rounded-xl shadow-lg transition">
            {{ isCompressing ? $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.BUTTON_COMPRESSING') : $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.BUTTON_CONFIRM') }}
          </button>
        </div>
        
        <!-- Progress and Status Display -->
        <div v-if="isCompressing || message !== 'Loading FFmpeg...'" class="mt-6">
          <div v-if="isCompressing" class="mb-4">
            <div class="flex justify-between text-sm text-gray-600 mb-1">
              <span>{{ $t('VIDEO_COMPRESSOR.COMPRESS_OPTIONS.PROGRESS_LABEL') }}</span>
              <span>{{ compressionProgress }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-purple-600 h-2 rounded-full transition-all duration-300" 
                   :style="{ width: compressionProgress + '%' }"></div>
            </div>
          </div>
          <p class="text-center text-gray-700 font-medium">{{ message }}</p>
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
