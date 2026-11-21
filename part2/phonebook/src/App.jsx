import { useState, useEffect } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import Persons from "./components/Persons";
import FilterInput from "./components/FilterInput";
import personsService from "./services/persons";
import Message from "./components/Notification";

function App() {
    const [newName, setNewName] = useState("");
    const [persons, setPersons] = useState([]);
    const [newNumber, setNewNumber] = useState("");
    const [newFilter, setNewFilter] = useState("");
    const [message, setMessage] = useState("");
    const [type, setType] = useState("");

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

        const existingPerson = persons.find(
            (person) => person.name === newName,
        );
        if (existingPerson) {
            if (
                window.confirm(
                    `${newName} is already added to phonebook, replace the old number with a new one?`,
                )
            ) {
                personsService
                    .update(existingPerson.id, {
                        ...existingPerson,
                        number: newNumber,
                    })
                    .then((updatedPerson) => {
                        setPersons(
                            persons.map((person) =>
                                person.id !== existingPerson.id
                                    ? person
                                    : updatedPerson,
                            ),
                        );
                        setNewName("");
                        setNewNumber("");
                    })
                    .catch(() => {
                        setMessage(
                            `Information of ${newName} was already removed from the server`,
                        );
                        setType("error");
                        setTimeout(() => {
                            setMessage("");
                            setType("");
                        }, 3000);
                        setPersons(
                            persons.filter(
                                (person) => person.id !== existingPerson.id,
                            ),
                        );
                    });
            }
        } else {
            personsService.create(newPerson).then((returnedPerson) => {
                setPersons([...persons, returnedPerson]);
                setNewName("");
                setNewNumber("");
                setMessage(`Added ${newName}`);
                setType("success");
                setTimeout(() => {
                    setMessage("");
                    setType("");
                }, 3000);
            });
        }
    };

    const handleDelete = (person) => {
        if (window.confirm(`Delete: ${person.name}?`)) {
            personsService
                .terminate(person.id)
                .then(() =>
                    setPersons(
                        persons.filter(
                            (currentPerson) => currentPerson.id !== person.id,
                        ),
                    ),
                );
        }
    };

    const personsToShow = persons.filter((person) =>
        person.name.toLowerCase().includes(newFilter.toLowerCase()),
    );

    return (
        <div className="p-8">
            <Header title="Phonebook" />
            <Message message={message} type={type} />
            <FilterInput name={newFilter} onChange={handleFiltering} />
            <Header title="add a new Person" />
            <Form
                onSubmit={addPerson}
                name={newName}
                number={newNumber}
                onNameChange={handleNaming}
                onNumberChange={handleNumbering}
            />
            <Header title="Numbers" />
            <Persons persons={personsToShow} handleDelete={handleDelete} />
        </div>
    );
}

export default App;
