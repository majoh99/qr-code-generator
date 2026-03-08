<script setup>
import { ref, computed } from 'vue'
import QRCodeVue from 'qrcode.vue'
import { useClipboard } from '@vueuse/core'

/* --- STATE --- */
const content = ref('https://example.com')
const foregroundColor = ref('#4f46e5') // Indigo 600
const backgroundColor = ref('#ffffff')
const size = ref(300)
const level = ref('M') // L, M, Q, H
const renderAs = ref('svg') // svg or canvas
const showAdvanced = ref(false)
const qrContainer = ref(null) // Reference for the QR container

// Clipboard
const { copy, copied } = useClipboard()

/* --- COMPUTED --- */
const levels = ['L', 'M', 'Q', 'H']

// Contrast
const getContrastRatio = (hex1, hex2) => {
  const getLuminance = (hex) => {
    const rgb = parseInt(hex.slice(1), 16)
    const r = (rgb >> 16) & 0xff
    const g = (rgb >>  8) & 0xff
    const b = (rgb >>  0) & 0xff
    const [rs, gs, bs] = [r, g, b].map(c => {
      c /= 255
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
  }
  const l1 = getLuminance(hex1)
  const l2 = getLuminance(hex2)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

const contrastRatio = computed(() => getContrastRatio(foregroundColor.value, backgroundColor.value).toFixed(2))
const isContrastLow = computed(() => contrastRatio.value < 3.0) // Relaxed check for "design" context, strict is 4.5

/* --- ACTIONS --- */
const downloadQR = (format) => {
  if (!qrContainer.value) return

  const canvas = qrContainer.value.querySelector('canvas') || qrContainer.value.querySelector('svg')
  if (!canvas) return

  const link = document.createElement('a')
  link.download = `qrcode-pro.${format}`

  // Calculate specific sizes so final output matches the requested 'size'
  // We want the total output to be exactly size.value
  const totalSize = size.value
  const padding = totalSize * 0.05 // 5% padding on each side (10% total)
  const innerSize = totalSize - (padding * 2)

  if (format === 'png') {
    if (canvas.tagName === 'CANVAS') {
       // Create a new canvas with the exact requested size
       const finalCanvas = document.createElement('canvas')
       finalCanvas.width = totalSize
       finalCanvas.height = totalSize
       const ctx = finalCanvas.getContext('2d')

       // Fill Background
       ctx.fillStyle = backgroundColor.value
       ctx.fillRect(0, 0, finalCanvas.width, finalCanvas.height)

       // Draw original canvas centered within the padding
       ctx.drawImage(canvas, padding, padding, innerSize, innerSize)

       link.href = finalCanvas.toDataURL('image/png')
       link.click()

    } else {
       // SVG to PNG with Inset Padding
       const svgClone = canvas.cloneNode(true)
       // Set the SVG clone to the inner size we want it to render at
       svgClone.setAttribute('width', innerSize)
       svgClone.setAttribute('height', innerSize)

       const svgData = new XMLSerializer().serializeToString(svgClone)
       const img = new Image()
       const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'})
       const url = URL.createObjectURL(svgBlob)

       img.onload = () => {
         const canvasEl = document.createElement('canvas')
         canvasEl.width = totalSize
         canvasEl.height = totalSize
         const ctx = canvasEl.getContext('2d')

         // Fill background
         ctx.fillStyle = backgroundColor.value
         ctx.fillRect(0,0, canvasEl.width, canvasEl.height)

         // Draw image centered
         ctx.drawImage(img, padding, padding, innerSize, innerSize)

         link.href = canvasEl.toDataURL('image/png')
         link.click()
         URL.revokeObjectURL(url)
       }
       img.src = url
    }
  }
}
</script>

<template>
	<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
		<!-- LEFT PANEL: Configuration -->
		<div class="lg:col-span-7 space-y-6">
			<!-- Input Card -->
			<div class="bg-white rounded-3xl p-8 shadow-soft border border-gray-100">
				<div class="flex items-center space-x-3 mb-6">
					<div class="p-2 bg-indigo-50 rounded-lg text-indigo-600">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-5 w-5"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
							/>
						</svg>
					</div>
					<h3 class="text-lg font-display font-semibold text-gray-800">
						Content
					</h3>
				</div>

				<div class="relative">
					<textarea
						v-model="content"
						rows="3"
						class="w-full bg-gray-50 border-none rounded-2xl p-4 text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all resize-none shadow-inner text-base"
						placeholder="Type your URL or text here..."
					></textarea>
					<div
						class="absolute bottom-3 right-3 text-xs text-gray-400 font-medium bg-white px-2 py-1 rounded bg-opacity-60 backdrop-blur-sm"
					>
						{{ content.length }} chars
					</div>
				</div>
			</div>

			<!-- Customization Card -->
			<div class="bg-white rounded-3xl p-8 shadow-soft border border-gray-100">
				<div
					class="flex items-center justify-between mb-6 cursor-pointer"
					@click="showAdvanced = !showAdvanced"
				>
					<div class="flex items-center space-x-3">
						<div class="p-2 bg-pink-50 rounded-lg text-pink-500">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-5 w-5"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
								/>
							</svg>
						</div>
						<h3 class="text-lg font-display font-semibold text-gray-800">
							Appearance
						</h3>
					</div>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						:class="{'rotate-180': showAdvanced}"
						class="h-5 w-5 text-gray-400 transition-transform duration-300"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M19 9l-7 7-7-7"
						/>
					</svg>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
					<!-- Colors -->
					<div class="space-y-4">
						<label
							class="text-sm font-semibold text-gray-500 uppercase tracking-wider"
							>Colors</label
						>
						<div
							class="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
						>
							<span class="text-sm font-medium text-gray-700">Dot Color</span>
							<div class="flex items-center space-x-2">
								<span
									class="text-xs text-gray-400 font-mono"
									>{{ foregroundColor }}</span
								>
								<input
									type="color"
									v-model="foregroundColor"
									class="w-8 h-8 rounded-full border-2 border-white shadow-sm cursor-pointer"
								/>
							</div>
						</div>
						<div
							class="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
						>
							<span class="text-sm font-medium text-gray-700">Background</span>
							<div class="flex items-center space-x-2">
								<span
									class="text-xs text-gray-400 font-mono"
									>{{ backgroundColor }}</span
								>
								<input
									type="color"
									v-model="backgroundColor"
									class="w-8 h-8 rounded-full border-2 border-white shadow-sm cursor-pointer"
								/>
							</div>
						</div>

						<!-- Contrast Warning -->
						<div
							v-if="isContrastLow"
							class="text-xs text-amber-600 bg-amber-50 p-2 rounded-lg flex items-center space-x-2"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-4 w-4"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
								/>
							</svg>
							<span
								>Low contrast ({{contrastRatio}}). May be hard to scan.</span
							>
						</div>
					</div>

					<!-- Settings -->
					<div class="space-y-6">
						<label
							class="text-sm font-semibold text-gray-500 uppercase tracking-wider"
							>Settings</label
						>

						<!-- ECC -->
						<div>
							<div class="flex justify-between mb-2">
								<span class="text-sm text-gray-600">Precision</span>
								<span
									class="text-xs font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded"
									>{{ level }}</span
								>
							</div>
							<div class="flex bg-gray-100 p-1 rounded-lg">
								<button
									v-for="l in levels"
									:key="l"
									@click="level = l"
									:class="['flex-1 py-1 text-xs font-medium rounded-md transition-all', level === l ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700']"
								>
									{{ l }}
								</button>
							</div>
						</div>

						<!-- Size -->
						<div>
							<div class="flex justify-between mb-2">
								<span class="text-sm text-gray-600">Size</span>
								<span class="text-xs font-bold text-gray-400"
									>{{ size }}px</span
								>
							</div>
							<input
								type="range"
								v-model.number="size"
								min="200"
								max="1000"
								step="10"
								class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-600"
							/>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- RIGHT PANEL: Preview -->
		<div class="lg:col-span-5">
			<div class="sticky top-6">
				<div
					class="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-[2.5rem] p-1 shadow-2xl transform transition-transform hover:scale-[1.01] duration-500 relative group"
				>
					<!-- Inner White Card -->
					<div
						class="bg-white/90 backdrop-blur-xl rounded-[2.3rem] p-8 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden"
					>
						<!-- Decorative background blobs -->
						<div
							class="absolute top-[-50px] right-[-50px] w-48 h-48 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"
						></div>
						<div
							class="absolute bottom-[-50px] left-[-50px] w-48 h-48 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"
						></div>

						<!-- QR Header -->
						<div class="mb-8 text-center z-10">
							<h2 class="text-2xl font-display font-bold text-gray-800 mb-1">
								Scan Me
							</h2>
							<p class="text-sm text-gray-500">Use your camera app so scan</p>
						</div>

						<!-- QR Container -->
						<div
							ref="qrContainer"
							class="relative bg-white p-6 rounded-3xl shadow-lg border border-gray-100 z-10 transition-all duration-300 transform group-hover:-translate-y-2"
						>
							<!-- Corner Accents -->
							<div
								class="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-indigo-500 rounded-tl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
							></div>
							<div
								class="absolute -top-2 -right-2 w-8 h-8 border-t-4 border-r-4 border-pink-500 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
							></div>
							<div
								class="absolute -bottom-2 -left-2 w-8 h-8 border-b-4 border-l-4 border-indigo-500 rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
							></div>
							<div
								class="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-pink-500 rounded-br-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
							></div>

							<QRCodeVue
								:value="content"
								:size="240"
								:level="level"
								:render-as="renderAs"
								:foreground="foregroundColor"
								:background="backgroundColor"
								class="block"
							/>
						</div>

						<!-- Quick Actions -->
						<div class="mt-10 w-full px-6 z-10">
							<button
								@click="downloadQR('png')"
								class="w-full py-3 px-4 bg-gray-900 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex items-center justify-center space-x-2 group/btn"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-5 w-5 text-gray-300 group-hover/btn:text-white transition-colors"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
									/>
								</svg>
								<span>Download PNG</span>
							</button>
						</div>

						<div class="mt-4 flex justify-center w-full z-10">
							<button
								@click="copy(content)"
								class="text-xs text-gray-400 hover:text-indigo-500 transition-colors flex items-center space-x-1"
							>
								<span v-if="!copied">Copy Link to Clipboard</span>
								<span v-else class="text-green-500 font-medium">Copied!</span>
							</button>
						</div>
					</div>
				</div>

				<!-- Background Blur Effect for Card -->
				<div
					class="absolute top-4 left-4 right-4 bottom-[-10px] bg-indigo-500 blur-2xl opacity-20 -z-10 rounded-full"
				></div>
			</div>
		</div>
	</div>
</template>

<style scoped>
input[type="color"]::-webkit-color-swatch-wrapper {
	padding: 0;
}
input[type="color"]::-webkit-color-swatch {
	border: none;
  border-radius: 50%;
}

@keyframes blob {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}
.animate-blob {
  animation: blob 7s infinite;
}
.animation-delay-2000 {
  animation-delay: 2s;
}
</style>
