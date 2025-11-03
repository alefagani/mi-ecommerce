import Navbar from "./components/Navbar";

import ItemListContainer from "./components/ItemListContainer";

function App() {
  return (
    <>
      <Navbar />
      <ItemListContainer greeting="¡Bienvenido a nuestra tienda online!" />
    </>
  );
}

export default App;
