const StatCard = ({ label, value }) => (
  <div className="glass-card p-5">
    <p className="text-sm text-blue-300">{label}</p>
    <h3 className="mt-2 text-2xl font-semibold text-white">{value}</h3>
  </div>
);

export default StatCard;
