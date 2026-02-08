import "../src/index.css";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";

function App() {
  return (
    <>
      <div className="flex min-h-svh flex-col items-center justify-center">
        <Button className="cursor-pointer">Click me</Button>
        <Input />
      </div>
    </>
  );
}

export default App;
