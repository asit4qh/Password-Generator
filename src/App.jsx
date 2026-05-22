import { useCallback, useEffect, useRef, useState } from "react";

const App = () => {
  const [length, setLength] = useState(10);
  const [number, setNumber] = useState(false);
  const [character, setCharacter] = useState(false);
  const [password, setPassword] = useState("");
  const passRef = useRef(null);

  const passGenerate = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) {
      str = str + "1234567890";
    }
    if (character) {
      str = str + '@#$%^&*{}()"/';
    }
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [number, character, length, setPassword]);

  const copyPass = useCallback(() => {
    passRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passGenerate();
  }, [number, character, length, passGenerate]);

  return (
    <div className="main-container">
      <h1>Random Password Generator</h1>
      <div className="upper-container">
        <input type="text" readOnly value={password} ref={passRef} className="password"/>
        <button onClick={copyPass}>Copy</button>
      </div>
      <div className="lower-container">
        <div className="container-1">
          <input className="range"
            type="range"
            min={6}
            max={20}
            value={length}
            onChange={(e) => {
              setLength(e.target.value);
            }}
          />
          <label className="labels">Length: {length}</label>
        </div>
        <div>
          <input className="checkbox"
            type="checkbox"
            defaultChecked={number}
            id="numberInput"
            value={number}
            onChange={() => {
              setNumber((prev) => !prev);
            }}
          />
          <label className=" labels">Numbers</label>
          <input className="checkbox"
            type="checkbox"
            defaultChecked={character}
            id="characterInput"
            value={character}
            onChange={() => {
              setCharacter((prev) => !prev);
            }}
          />
          <label className="labels">Characters</label>
        </div>
      </div>
    </div>
  );
};
export default App;
