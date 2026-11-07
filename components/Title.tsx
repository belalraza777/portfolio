type Props = {
  first: string;
  accent: string;
  sub?: string;
  center?: boolean;
};

export default function Title({ first, accent, sub, center = false }: Props) {
  return (
    <div className={center ? "text-center" : ""}>
      <h2 className="text-4xl font-extrabold md:text-5xl">
        {first} <span className="text-orange">{accent}</span>
      </h2>
      <div
        className={`mt-3 h-1 w-16 rounded-full bg-linear-to-r from-orange to-pink ${
          center ? "mx-auto" : ""
        }`}
      />
      {sub && <p className="mt-4 font-medium text-white/80">{sub}</p>}
    </div>
  );
}