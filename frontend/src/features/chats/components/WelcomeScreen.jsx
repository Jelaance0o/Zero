const WelcomeScreen = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 pb-16 text-center">
      <h2 className="text-5xl font-light tracking-[0.34em] text-white sm:text-6xl">
        ZERO
      </h2>
      <p className="mt-4 text-[0.68rem] font-medium uppercase tracking-[0.42em] text-gray-300/80 sm:text-xs">
        Your AI companion
      </p>
      <p className="mt-10 max-w-xl text-sm leading-6 text-gray-300/70 sm:text-base">
        Ask anything, create anything, explore ideas.
      </p>
    </div>
  );
}

export default WelcomeScreen
