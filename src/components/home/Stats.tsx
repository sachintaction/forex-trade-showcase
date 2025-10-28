const Stats = () => {
  const stats = [
    { value: '750K+', label: 'Active Traders' },
    { value: '$400B+', label: 'Monthly Volume' },
    { value: '$50M+', label: 'Daily Transactions' },
    { value: '10', label: 'Years Experience' },
  ];

  return (
    <section className="py-16 bg-secondary text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our numbers speak for themselves</h2>
          <p className="text-white/80">Data for the ForexCRM Group, correct as of 1 January 2025</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-6xl font-bold mb-2">{stat.value}</div>
              <div className="text-lg md:text-xl text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
