const Persons = ({ persons, handleDelete }) => (
    <ul className="border-8 border-s-amber-400 w-fit rounded-2xl p-2 bg-amber-50">
        {persons.map((person) => (
            <li key={person.id}>
                {person.name} {person.number}
                <button
                    className="mx-3 p-1 border-2 rounded-2xl border-amber-700 
          bg-amber-100 text-amber-700 font-bold hover:bg-amber-700 
          hover:text-amber-100"
                    onClick={() => handleDelete(person)}
                >
                    delete
                </button>
            </li>
        ))}
    </ul>
);

export default Persons;
