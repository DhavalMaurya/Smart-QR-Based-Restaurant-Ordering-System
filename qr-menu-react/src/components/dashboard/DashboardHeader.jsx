
function formatDate(timestamp) {
  const date = new Date(timestamp);

  // Options for Intl.DateTimeFormat
  const options = {
    weekday: 'long', // "Sunday"
    year: 'numeric', // "2025"
    month: 'long', // "October"
    day: 'numeric' // "12"
  };

  const formattedDate = new Intl.DateTimeFormat('en-IN', options).format(date);

  return formattedDate;
}

export default function DashboardHeader({ data }) {
  // We can make this date dynamic later.
  const date = Date.now();
  const today = formatDate(date);

  return (
    <div>
      <h1 className="text-4xl font-bold font-cursive">
        Good Morning, {data?.name} 👋
      </h1>
      <p className="mt-2 text-(--color-subtext-light)">{today}</p>
    </div>);

}