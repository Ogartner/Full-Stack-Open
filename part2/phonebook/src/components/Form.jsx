const Form = ({ onSubmit, name, number, onNameChange, onNumberChange }) => {
    return (
        <form
            className="flex flex-col gap-2 border-2 rounded-2xl w-fit p-3 font-black"
            onSubmit={onSubmit}
        >
            <div>
                name:{" "}
                <input
                    className="border-2 rounded-2xl p-1.5"
                    value={name}
                    onChange={onNameChange}
                />
            </div>
            <div>
                number:{" "}
                <input
                    className="border-2 rounded-2xl p-1.5"
                    value={number}
                    onChange={onNumberChange}
                />
            </div>
            <div>
                <button
                    className="border-4 rounded-2xl w-full hover:bg-green-500"
                    type="submit"
                >
                    add
                </button>
            </div>
        </form>
    );
};

export default Form;
