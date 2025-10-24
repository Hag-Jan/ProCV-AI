export default function MarketingHome() {
  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-black dark:text-white">
      <section className="mx-auto max-w-7xl px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 ring-1 ring-blue-200 dark:bg-blue-950 dark:text-blue-200 dark:ring-blue-800">AI-powered</span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
            Build your career in minutes with AI
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            ProCV AI helps you create ATS-optimized resumes and stunning portfolios with intelligent suggestions and instant checks.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <a href="#checker" className="rounded-md bg-blue-600 px-6 py-3 text-white shadow hover:bg-blue-700">Check your resume</a>
            <a href="#templates" className="rounded-md border border-gray-300 px-6 py-3 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-900">Choose a template</a>
          </div>
        </div>
      </section>

      <section id="checker" className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-800">
          <h2 className="text-xl font-semibold">Is your resume good enough?</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Upload your resume to get a quick ATS score. Sign up for a full report.</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input type="file" className="w-full rounded-md border border-gray-300 p-2 text-sm dark:border-gray-700" />
            <button className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Get quick score</button>
          </div>
        </div>
      </section>
    </main>
  );
}
