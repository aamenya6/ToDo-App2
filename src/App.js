import React from "react";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import './App.css';


function App() {
  return (
    <Provider store={store}>
      <div className="app-container">
        <h1>ToDo App</h1>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
}

export default App;
