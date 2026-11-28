import express from "express";
import morgan from "morgan";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("dist"));

morgan.token("body", function (req, res) {
    return JSON.stringify(req.body);
});

app.use(
    morgan(
        ":method :url :status :res[content-length] - :response-time ms :body",
    ),
);

let persons = [
    {
        id: "1",
        name: "Arto Hellas",
        number: "040-123456",
    },
    {
        id: "2",
        name: "Ada Lovelace",
        number: "39-44-5323523",
    },
    {
        id: "3",
        name: "Dan Abramov",
        number: "12-43-234345",
    },
    {
        id: "4",
        name: "Mary Poppendieck",
        number: "39-23-6423122",
    },
];

app.get("/", (request, response) => {
    response.send("<h1>Hello Wolrd</h1>");
});

app.get("/api/persons", (request, response) => {
    response.json(persons);
});

app.get("/info", (request, response) => {
    const info = `Phonebook has info for ${persons.length} people`;
    response.send(`<p>${info}</p> <br> <p>${new Date()}</p>`);
});

app.get("/api/persons/:id", (request, response) => {
    const id = request.params.id;
    const person = persons.find((person) => person.id === id);
    if (person) return response.json(person);
    response.status(404).end();
});

app.delete("/api/persons/:id", (request, response) => {
    const id = request.params.id;
    persons = persons.filter((person) => person.id !== id);
    response.status(204).end();
});

const randId = () => {
    return String(Math.floor(Math.random() * 1001010102));
};

app.post("/api/persons", (request, response) => {
    const body = request.body;
    if (!body.name || !body.number)
        return response.status(400).json({
            error: "The name or number is missing",
        });
    if (persons.find((person) => person.name === body.name))
        return response.status(400).json({
            error: "name must be unique",
        });

    const person = {
        id: randId(),
        name: body.name,
        number: body.number,
    };
    persons = [...persons, person];
    response.json(person);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
