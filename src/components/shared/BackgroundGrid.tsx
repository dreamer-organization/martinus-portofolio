export const BackgroundGrid = () => {
  return (
    <>
      <div
        className="
        fixed
        inset-0
        -z-20
        bg-[#F5F7FB]
      "
      />

      <div
        className="
        fixed
        inset-0
        -z-10
        opacity-[0.4]
        [background-size:40px_40px]
        [background-image:
          linear-gradient(to_right,#e2e8f0_1px,transparent_1px),
          linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)
        ]
      "
      />
    </>
  );
};