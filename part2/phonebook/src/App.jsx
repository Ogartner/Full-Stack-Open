import { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import Form from "./components/Form";
import Persons from "./components/Persons";
import FilterInput from "./components/FilterInput";

function App() {
  const [newName, setNewName] = useState("");
  const [persons, setPersons] = useState([]);
  const [newNumber, setNewNumber] = useState("");
  const [newFilter, setNewFilter] = useState("");

  useEffect(() => {
    console.log("effect");
    axios.get("http://localhost:3001/persons").then((response) => {
      console.log("promise fulfilled");
      setPersons(response.data);
    });
  }, []);

  const handleNaming = (event) => {
    setNewName(event.target.value);
  };

  const handleNumbering = (event) => {
    setNewNumber(event.target.value);
  };

  const handleFiltering = (event) => {
    setNewFilter(event.target.value);
  };

  const addPerson = (event) => {
    event.preventDefault();
    if (persons.some((person) => person.name === newName))
      return alert(`${newName} is already in the phonebook`);

    const newPerson = {
      id: crypto.randomUUID(),
      name: newName,
      number: newNumber,
    };
    setPersons([...persons, newPerson]);
    setNewName("");
    setNewNumber("");
  };

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(newFilter.toLowerCase()),
  );

  return (
    <>
      <Header title="Phonebook" />
      <FilterInput name={newFilter} onChange={handleFiltering} />
      <Header title="add a new" />
      <Form
        onSubmit={addPerson}
        name={newName}
        number={newNumber}
        onNameChange={handleNaming}
        onNumberChange={handleNumbering}
      />
      <Header title="Numbers" />
      <Persons persons={personsToShow} />
    </>
  );
}

export default App;
