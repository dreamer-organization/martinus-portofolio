export const Footer = () => {
  return (
    <footer
      className="
        border-t
        border-purple-700/80
        bg-[#030712]
        py-5
        text-white
      "
    >
      <div
        className="
          mx-auto
          max-w-7xl
          px-6
          text-center
        "
      >
        <h3
          className="
            text-2xl
            font-bold
          "
        >
          Martinus Richard
        </h3>

        <p
          className="
            mt-2
            text-zinc-500
          "
        >
          Frontend Engineer
        </p>

        <p
          className="
            mt-8
            text-sm
            text-zinc-600
          "
        >
          © {new Date().getFullYear()} All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};