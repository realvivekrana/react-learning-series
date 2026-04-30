import Header from "./components/Header";
import Slider from "./components/Slider";
import UseCase4 from "./components/JSX/UseCase4";

/*
import UseCase1 from "./components/JSX/UseCase1";
import UseCase2 from "./components/JSX/UseCase2";
import UseCase3 from "./components/JSX/UseCase3";
import Login from "./components/Login";
*/

function App() {
  return (
    <div className="container mt-3">

      {/* Navbar */}
      <Header />

      {/* Slider */}
      <Slider />

      {/* Product Section */}
      <UseCase4 />

      {/*  */}
      {/* <UseCase1 /> */}
      {/* <UseCase2 /> */}
      {/* <UseCase3 /> */}
      {/* <Login /> */}

    </div>
  );
}

export default App;