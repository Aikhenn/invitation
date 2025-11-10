type NameListProps = {
    title: string
    names: string[];
};

type ListProps = {
  names: string[];
};


const List = ({ names }: ListProps) => {
  const columns = [names.slice(0, 6), names.slice(6, 12), names.slice(12, 18)];
  return ( 
   <div className="font-tangerine flex flex-wrap justify-center gap-8 font-bold text-3xl sm:text-4xl">
  {columns.map((col, colIndex) => (
    <ul key={colIndex} className="min-w-[120px] sm:min-w-[180px]">
      {col.map((name, index) => (
        <li key={`${colIndex}-${index}`}>
          {index + 1 + colIndex * 6}. {name}
        </li>
      ))}
    </ul>
  ))}
</div>
  );
};

function Namelist({ title, names }: NameListProps) {
  return (
    <section className="mt-20 flex flex-col items-center z-10">
      <h2 className="font-italianno font-bold text-shadow-2xs text-5xl mb-10 border-x-2 px-10 border-gray-400">
        {title}
      </h2>
     <List names={names} />
    </section>
  );
}

export default Namelist;
