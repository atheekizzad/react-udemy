import logo from "./logo.svg";
import "./App.css";
import Functional from "./Functional";
import Greet from "./Greet";
import { Fragment } from "react";
import LifeCycle from "./LifeCycle";
import List from "./List";
import Keyss from "./Keys";
import {
  ConditionalRendering,
  ConditionalRendering2,
  ConditionalRendering3,
} from "./ConditionalRendering";
import Style from "./Style";
import Greets from "./Greets";
import StateExample from "./StateExample";
import Hook from "./Hook";
import Useref from "./Useref";
import UseReducer from "./UseReducer";
import UseCallback from "./UseCallback";
import UseMemo from "./UseMemo";
import PracticeHooks from "./PracticeHooks";
import CallBackex from "./CallBackex";
import UseMemoEX from "./UseMemoEX";
import Customhooks from "./Customhooks";
import ClickCounter from "./ClickCounter";
import Forms from "./Forms";
import Post from "./Post";
import Post2 from "./Post2";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
function App() {
  return (
    <Fragment>
      <PracticeHooks></PracticeHooks>
      <Useref></Useref>
      <CallBackex></CallBackex>
      <UseMemoEX></UseMemoEX>
      <Customhooks></Customhooks>
      <ClickCounter></ClickCounter>
      <Forms></Forms>
      <Post></Post>
      <Post2></Post2>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout></Layout>}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Fragment>
  );
}

export default App;
