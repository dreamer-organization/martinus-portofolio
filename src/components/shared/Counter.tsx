import CountUp from "react-countup";

interface CounterProps {
  end: number;
  suffix?: string;
  label: string;
}

export const Counter = ({
  end,
  suffix = "",
  label,
}: CounterProps) => {
  return (
    <div>
      <h3 className="text-4xl font-bold text-slate-900">
        <CountUp
          end={end}
          duration={2}
        />
        {suffix}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {label}
      </p>
    </div>
  );
};