<template>
  <UApp>
    <div class="bg-gray-50 text-gray-900">
      <header class="py-4 px-6 md:px-12 bg-white shadow-lg sticky top-0 z-20">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
          <!-- Replace with dynamic data access or a fixed name -->
          <h1 class="text-xl font-bold text-gray-900 tracking-wider cursor-pointer">Pranav Peter</h1>
          <nav class="hidden sm:flex space-x-6 text-gray-600 font-medium">
            <!-- NuxtLink is used for navigation -->
            <NuxtLink to="/#about" class="hover:text-blue-600 transition duration-300">About</NuxtLink>
            <NuxtLink to="/#skills" class="hover:text-blue-600 transition duration-300">Skills</NuxtLink>
            <NuxtLink to="/#projects" class="hover:text-blue-600 transition duration-300">Projects</NuxtLink>
            <NuxtLink to="/#contact" class="hover:text-blue-600 transition duration-300">Contact</NuxtLink>
          </nav>
        </div>
      </header>

      <!-- 
        <NuxtPage /> is the most important part. 
        It renders the component for the current route (which is pages/index.vue in this case).
        -->
      <NuxtPage />

      <footer id="contact" class="py-12 md:py-16 px-6 md:px-12 bg-gray-800 text-white">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-3xl font-bold mb-4">Let's Collaborate</h2>
          <p class="text-gray-300 mb-8">
            I'm currently open to challenging Full Stack roles. Ping me if you have a project or opportunity!
          </p>
          <a href="mailto:pranavpeter113@gmail.com"
            class="inline-block bg-blue-600 text-white text-lg px-8 py-3 rounded-lg font-medium shadow-xl hover:bg-blue-700 transition duration-300">
            Say Hello
          </a>

          <div class="flex justify-center space-x-6 mt-8">
            <a href="https://www.linkedin.com/in/pranavpeter/" target="_blank" rel="noopener noreferrer"
              class="text-gray-300 hover:text-blue-400 transition duration-300">
              <!-- We cannot access resumeData here, so we'll use fixed icons -->
              <i data-lucide="linkedin" class="w-8 h-8"></i>
            </a>
            <a href="https://github.com/pranavpeter2050" target="_blank" rel="noopener noreferrer"
              class="text-gray-300 hover:text-blue-400 transition duration-300">
              <i data-lucide="github" class="w-8 h-8"></i>
            </a>
          </div>

          <p class="text-sm text-gray-500 mt-12">© {{ new Date().getFullYear() }} Pranav Peter. Built for performance.
          </p>
        </div>
      </footer>
    </div>
  </UApp>
</template>