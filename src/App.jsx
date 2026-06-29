import { Provider } from "react-redux";
import { store } from "./app/store";
import Todo from './components/Todo';

function App() {
  return (
    <Provider store={store}>
      <div style={{ padding: "20px" }}>
        <h1>Redux App</h1>
        <Todo />
      </div>
    </Provider>
  );
}

export default App;
