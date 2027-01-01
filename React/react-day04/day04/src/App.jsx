
import Card from "./component/Card.jsx";

const users = ["Anubhav", "Sarthak", "Harsh", "Chetan"];

const App = () => {
  return (
    <main className="min-h-screen bg-black p-6">
      <h1 className="mb-4 text-2xl font-bold text-white">Developers</h1>
      <div className="flex flex-wrap gap-3">
        {users.map((user) => (
          <Card key={user} name={user} />
        ))}
      </div>
    </main>
  );
};

export default App;