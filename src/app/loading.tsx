export default function Loading() {
  return (
    <section className="flex min-h-[70dvh] items-center justify-center bg-paper py-28">
      <div className="mms-container flex flex-col items-center gap-4 text-center">
        <div
          aria-hidden="true"
          className="h-10 w-10 animate-spin rounded-full border-2 border-rule border-t-primary motion-reduce:animate-none"
        />
        <p className="font-display text-lg font-semibold text-primary">
          Loading campus page…
        </p>
      </div>
    </section>
  );
}
