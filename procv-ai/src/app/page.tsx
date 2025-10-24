export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-2xl text-4xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Build your career in minutes with AI
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            ProCV AI creates ATS-optimized resumes and portfolios with intelligent suggestions and instant checks.
          </p>
          <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
            <a className="flex h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-white hover:bg-blue-700" href="#checker">Check your resume</a>
            <a className="flex h-12 items-center justify-center rounded-full border border-solid border-black/[.08] px-6 hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]" href="#templates">Choose a template</a>
          </div>
        </div>
      </main>
    </div>
  );
}
