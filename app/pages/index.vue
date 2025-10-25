<script setup>
// 1. Import the static data we created
import { useResumeData } from '~/composables/useResumeData';

// 2. Access the data within the component
const { resumeData } = useResumeData();

// 3. Set page metadata (good for SEO)
useHead({
  title: `${resumeData.name} | ${resumeData.title}`,
  meta: [
    { name: 'description', content: 'Full Stack Developer portfolio showcasing expertise in Laravel, Vue, React, and robust system architecture.' }
  ],
  // 4. Import Lucide icons dynamically (Nuxt 3 is already integrated with Tailwind)
  script: [
    { src: 'https://unpkg.com/lucide@latest', async: true, tagPosition: 'bodyClose' }
  ]
});

// A function to initialize Lucide icons, called after the component is mounted
const initLucide = () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Watch for the component to be mounted to ensure the icons are created
onMounted(() => {
  // A small delay ensures the script has loaded, which is good practice for external libraries
  setTimeout(initLucide, 100);
});

</script>

<template>
  <main>
    <!-- 1. Hero Section (Catchy Intro - The Code Whisperer) -->
    <section id="about" class="bg-gray-50 py-20 md:py-28 px-6 md:px-12 text-center">
      <div class="max-w-4xl mx-auto">
        <p class="text-sm font-semibold text-blue-600 uppercase mb-2">Full Stack Developer | {{
          resumeData.experienceYears }} Years of Expertise</p>
        <h2 class="text-2xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
          Hi, I'm Pranav.
        </h2>
        <p class="text-lg text-gray-700 font-normal mb-10 max-w-3xl mx-auto">
          "<strong>I brew highly reliable web applications - my specialty is the perfect Full Stack blend.</strong>
          I'm Pranav, a developer who meticulously combines the bold foundation of <strong>Laravel</strong> with the
          dynamic flavor of <strong>Vue/React</strong>.
          I also master the art of custom theming and data integration with WordPress, ensuring every project is
          well-steeped in security, versatility, and precision."
        </p>
        <div class="flex justify-center space-x-4">
          <a href="#contact"
            class="flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg shadow-xl hover:bg-blue-700 transition duration-300 transform hover:scale-[1.02]">
            Let's Connect <i data-lucide="send" class="icon-size ml-2"></i>
          </a>
          <a :href="resumeData.resumeLink" target="_blank" rel="noopener noreferrer"
            class="flex items-center bg-white text-gray-900 border border-gray-300 px-6 py-3 rounded-lg shadow-xl hover:bg-gray-100 transition duration-300 transform hover:scale-[1.02]">
            Resume <i data-lucide="download" class="icon-size ml-2"></i>
          </a>
        </div>
      </div>
    </section>

    <!-- 2. Skills Section -->
    <section id="skills" class="py-16 md:py-20 px-6 md:px-12 bg-white">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-3xl font-bold text-gray-900 mb-4 text-center">Core Stack and Tools</h2>
        <p class="text-center text-gray-600 mb-12">Expertise refined over five years in scalable web development.</p>
        <div class="grid md:grid-cols-3 gap-8">
          <!-- Frontend Card -->
          <div class="p-6 bg-white rounded-lg shadow-lg border-t-4 border-blue-500 card-transition">
            <div class="flex items-center text-blue-600 text-xl font-semibold mb-4">
              <i data-lucide="code" class="icon-size"></i>
              <h3 class="ml-3">Frontend Development</h3>
            </div>
            <ul class="space-y-2">
              <li v-for="item in resumeData.skills.frontend" :key="item"
                class="flex items-center text-gray-700 text-sm">
                <i data-lucide="chevron-right" class="icon-size mr-2 text-blue-500 flex-shrink-0"></i>
                {{ item }}
              </li>
            </ul>
          </div>
          <!-- Backend Card -->
          <div class="p-6 bg-white rounded-lg shadow-lg border-t-4 border-green-500 card-transition">
            <div class="flex items-center text-green-600 text-xl font-semibold mb-4">
              <i data-lucide="server" class="icon-size"></i>
              <h3 class="ml-3">Backend & Database</h3>
            </div>
            <ul class="space-y-2">
              <li v-for="item in resumeData.skills.backend" :key="item" class="flex items-center text-gray-700 text-sm">
                <i data-lucide="chevron-right" class="icon-size mr-2 text-green-500 flex-shrink-0"></i>
                {{ item }}
              </li>
            </ul>
          </div>
          <!-- Tools Card -->
          <div class="p-6 bg-white rounded-lg shadow-lg border-t-4 border-purple-500 card-transition">
            <div class="flex items-center text-purple-600 text-xl font-semibold mb-4">
              <i data-lucide="terminal" class="icon-size"></i>
              <h3 class="ml-3">CMS & Workflow</h3>
            </div>
            <ul class="space-y-2">
              <li v-for="item in resumeData.skills.tools" :key="item" class="flex items-center text-gray-700 text-sm">
                <i data-lucide="chevron-right" class="icon-size mr-2 text-purple-500 flex-shrink-0"></i>
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Projects Section (The centerpiece) -->
    <section id="projects" class="py-16 md:py-20 px-6 md:px-12 bg-gray-50">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-3xl font-bold text-gray-900 mb-4 text-center">Featured Applications & Solutions</h2>
        <p class="text-center text-gray-600 mb-12">Showcasing my full stack ability to deliver complete, scalable
          solutions.</p>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(project, index) in resumeData.projects" :key="index"
            class="p-6 bg-white rounded-lg shadow-lg border-t-4 border-blue-600 flex flex-col h-full card-transition">
            <h3 class="text-xl font-bold text-gray-900 mb-3">{{ project.name }}</h3>
            <p class="text-gray-600 flex-grow mb-4 text-sm">{{ project.description }}</p>
            <div class="mt-auto">
              <p class="text-sm font-semibold text-gray-700 mb-2">Key Stack:</p>
              <div class="flex flex-wrap gap-2">
                <span v-for="(tech, i) in project.stack" :key="i"
                  class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
