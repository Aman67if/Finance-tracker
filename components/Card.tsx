interface Card {
  title: string;
  amount: string;
  change: string;
}

const Card = ({ title, amount, change }: Card) => {
  return (
    <div
      className="flex-1 min-w-0 border-2 rounded-xl p-4 shadow-md hover:shadow-xl transition-shadow duration-300"
      style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)", color: "var(--text-primary)" }}
    >
      <h1 className="h-fit w-fit mb-2" style={{ color: "var(--text-primary)" }}>{title}</h1>
      <p className="text-4xl font-bold mb-8" style={{ color: "var(--text-primary)" }}>{amount}</p>
      <div className="h-fit w-fit px-2 bg-green-100 rounded-3xl text-green-600 border border-green-600">
        {change}
      </div>
    </div>
  );
};

export default Card;
