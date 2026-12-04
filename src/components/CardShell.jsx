/** The framed business-card column shared by every page. */
export default function CardShell({ children }) {
  return (
    <div className="relative min-h-dvh overflow-x-clip pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] sm:px-6 sm:py-10">
      {/* Desktop backdrop — soft neutral glow behind the card */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 hidden sm:block">
        <div className="absolute top-[-20%] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-charcoal/10 blur-[120px]" />
        <div className="absolute right-[-10%] bottom-[-20%] h-[400px] w-[500px] rounded-full bg-ink/5 blur-[120px]" />
      </div>

      <main
        id="main"
        className="relative mx-auto w-full max-w-[480px] overflow-hidden bg-white pb-[max(2rem,env(safe-area-inset-bottom))] sm:rounded-[36px] sm:border sm:border-line sm:shadow-[0_40px_80px_-40px_#30303040]"
      >
        {children}
      </main>
    </div>
  );
}
