const Part = ({ name, exercises }) => {
  return (
    <p>
      {name} {exercises}
    </p>
  );
};

const Content = ({ parts }) => {
  return (
    <div>
      {parts.map((part) => (
        <Part key={part.id} name={part.name} exercises={part.exercises} />
      ))}
      <p>
        A total of {parts.reduce((total, part) => total + part.exercises, 0)}{" "}
        Exercises
      </p>
    </div>
  );
};

export default Content;
