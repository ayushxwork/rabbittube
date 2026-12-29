export default function Footer() {
  return (
    <footer className="border-t border-neutral-200/60 dark:border-neutral-800/60 mt-20 py-6 text-xs text-neutral-400 dark:text-neutral-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          RabbitTube ·{" "}
          <a
            href="https://huggingface.co/datasets/open-index/hacker-news"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-700 dark:hover:text-neutral-300 transition-smooth"
          >
            HN Index
          </a>{" "}
          (
          <a
            href="https://opendatacommons.org/licenses/by/1-0/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-700 dark:hover:text-neutral-300 transition-smooth"
          >
            ODC-By
          </a>
          )
        </p>
        <p>AI-generated topics &amp; summaries</p>
      </div>
    </footer>
  );
}
