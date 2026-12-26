export default function RootError() {
  return (
    <section
      role="alert"
      className="flex min-h-screen flex-col items-center justify-center gap-4"
    >
      <h1 className="font-baloo text-4xl font-bold">Something went wrong</h1>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="text-orange-primary underline"
      >
        Try again
      </button>
    </section>
  );
}
