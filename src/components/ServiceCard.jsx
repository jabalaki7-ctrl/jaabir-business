function ServiceCard({ title, description }) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-5">
      <h2 className="font-bold text-xl">{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default ServiceCard;