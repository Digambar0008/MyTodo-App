// App.jsx
import React, { useState } from "react";
import Header from "./Components/Header";
import AddListBtn from "./Components/AddListBtn";

function App() {
  const [SearchItem, setSearchItem] = useState(""); // shared state

  return (
    <>
      <Header SearchItem={SearchItem} setSearchItem={setSearchItem} />
      <AddListBtn SearchItem={SearchItem} setSearchItem={setSearchItem} />
    </>
  );
}

export default App;
