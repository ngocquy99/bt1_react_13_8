import UserInfo from "./components/UserInfo";

function App() {
  const name = "Nguyễn Ngọc Qúy";
  const age = 100;
  return (
    <div className="container">
      <UserInfo name={name} age={age} />
    </div>
  );
}

export default App;