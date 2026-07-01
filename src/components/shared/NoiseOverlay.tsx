export const NoiseOverlay = () => {
  return (
    <div
      className="
        fixed
        inset-0
        pointer-events-none
        opacity-[0.03]
        mix-blend-multiply
        bg-[url('/noise.png')]
      "
    />
  );
};