<script setup>
import QRGenerator from './components/QRGenerator.vue'
</script>

<template>
	<div
		class="flex h-screen bg-brand-light font-sans text-gray-800 overflow-hidden"
	>
		<!-- Sidebar -->
		<aside
			class="w-20 md:w-64 bg-brand-dark text-white flex flex-col justify-between py-8 px-4 shadow-xl transition-all duration-300"
		>
			<div class="space-y-8">
				<!-- Logo -->
				<div
					class="flex items-center justify-center md:justify-start space-x-3 text-brand-purple"
				>
					<div
						class="bg-gradient-to-tr from-brand-purple to-pink-500 p-2 rounded-xl shadow-glow"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-6 w-6 text-white"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 4v1m6 11h2m-6 0h-2v4h2v-4zM6 6h12v12H6z"
							/>
							<!-- Simplified logo -->
							<rect
								x="3"
								y="3"
								width="7"
								height="7"
								stroke="currentColor"
								fill="currentColor"
								fill-opacity="0.2"
							/>
							<rect
								x="14"
								y="3"
								width="7"
								height="7"
								stroke="currentColor"
								fill="currentColor"
								fill-opacity="0.2"
							/>
							<rect
								x="3"
								y="14"
								width="7"
								height="7"
								stroke="currentColor"
								fill="currentColor"
								fill-opacity="0.2"
							/>
						</svg>
					</div>
					<span
						class="text-xl font-display font-bold hidden md:block tracking-wide"
						>QR Pro</span
					>
				</div>

				<!-- Navigation -->
				<nav class="space-y-2">
					<a
						href="#"
						class="flex items-center space-x-3 px-4 py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-all duration-200 group"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-5 w-5 group-hover:text-brand-purple transition-colors"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
							/>
						</svg>
						<span class="hidden md:block">Generator</span>
					</a>
				</nav>
			</div>
		</aside>

		<!-- Main Content -->
		<main class="flex-1 flex flex-col h-screen overflow-hidden relative">
			<!-- Top Header -->
			<header
				class="h-16 flex items-center justify-between px-8 bg-white border-b border-gray-100 shrink-0"
			>
				<h2 class="text-xl font-display font-bold text-gray-800">
					New QR Code
				</h2>
			</header>

			<!-- Scrollable Content Area -->
			<div class="flex-1 overflow-y-auto p-6 md:p-10 bg-gray-50">
				<div class="max-w-6xl mx-auto h-full">
					<QRGenerator />
				</div>
			</div>
		</main>
	</div>
</template>

<style>
/* Custom scrollbar for webkit */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
