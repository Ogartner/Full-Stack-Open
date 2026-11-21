import { useState, useEffect } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import Persons from "./components/Persons";
import FilterInput from "./components/FilterInput";
import personsService from "./services/persons";

function App() {
  const [newName, setNewName] = useState("");
  const [persons, setPersons] = useState([]);
  const [newNumber, setNewNumber] = useState("");
  const [newFilter, setNewFilter] = useState("");

  useEffect(() => {
    personsService.getAll().then((initialPersons) => {
      setPersons(initialPersons);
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

    const newPerson = {
      name: newName,
      number: newNumber,
    };

    const existingPerson = persons.find((person) => person.name === newName);
    if (existingPerson) {
      if (
        window.confirm(
          `${newName} is already added to phonebook, replace the old number with a new one?`,
        )
      ) {
        personsService
          .update(existingPerson.id, { ...existingPerson, number: newNumber })
          .then((updatedPerson) => {
            setPersons(
              persons.map((person) =>
                person.id !== existingPerson.id ? person : updatedPerson,
              ),
            );
            setNewName("");
            setNewNumber("");
          });
      }
    } else {
      personsService.create(newPerson).then((returnedPerson) => {
        setPersons([...persons, returnedPerson]);
        setNewName("");
        setNewNumber("");
      });
    }
  };

  const handleDelete = (person) => {
    if (window.confirm(`Delete: ${person.name}?`)) {
      personsService
        .terminate(person.id)
        .then(() =>
          setPersons(
            persons.filter((currentPerson) => currentPerson.id !== person.id),
          ),
        );
    }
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
      <Persons persons={personsToShow} handleDelete={handleDelete} />
    </>
  );
}

export default App;
