import { Suspense } from "react"
import MessageComponent from "./components/MessageComponent/MessageComponent"

const fetchMessage = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Привіт, дані завантажені через хук use().");
    }, 2000);
  });
};

const messagePromise = fetchMessage();

function App() {
  return (
    <div className="App">
      {}
      <Suspense fallback={<p>Завантаження даних...</p>}>
        <MessageComponent messagePromise={messagePromise} />
      </Suspense>
    </div>
  )
}

export default App
