interface Props{
    title:string;
    value:string;

}

export default function MetricCard({title,value}:Props){
    return (
    <div className="p-4 border rounded-lg shadow-sm bg-white">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
}