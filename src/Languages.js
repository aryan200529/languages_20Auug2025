import { useState, useRef } from "react";

function Languages() {
  const rName = useRef();
  const [name, setName] = useState("");
  const [javascript, setJavascript] = useState(false);
  const [java, setJava] = useState(false);
  const [python, setPython] = useState(false);
  const [msg, setMsg] = useState("");

  const hName = (event) => setName(event.target.value);
  const hJavascript = (event) => setJavascript(event.target.checked);
  const hJava = (event) => setJava(event.target.checked);
  const hPython = (event) => setPython(event.target.checked);

  const show = (event) => {
    event.preventDefault();

    if (name === "") {
      alert("Name cannot be empty");
      setMsg("");
      rName.current.focus();
      return;
    }

    if (name.trim() === "") {
      alert("Name cannot be just blank spaces");
      setMsg("");
      setName("");
      rName.current.focus();
      return;
    }

    if (!name.match(/^[A-Za-z ]+$/)) {
      alert("Name should contain only alphabets");
      setMsg("");
      setName("");
      rName.current.focus();
      return;
    }

    let lang = "";
    if (javascript) lang += "Javascript ";
    if (java) lang += "Java ";
    if (python) lang += "Python ";
    if (lang === "") lang = "I don’t know any language";

    let ans = `Name: ${name} | Languages: ${lang}`;
    setMsg(ans);
    setName("");
    setJavascript(false);
    setJava(false);
    setPython(false);
  };

  return (
    <>
      <h1>Feedback Form</h1>
      <form onSubmit={show}>
        <label>Enter Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          ref={rName}
          onChange={hName}
          value={name}
        />

        <label>Select Languages You Know</label>
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              onChange={hJavascript}
              checked={javascript}
            />
            Javascript
          </label>
          <label className="checkbox-label">
            <input type="checkbox" onChange={hJava} checked={java} />
            Java
          </label>
          <label className="checkbox-label">
            <input type="checkbox" onChange={hPython} checked={python} />
            Python
          </label>
        </div>

        <input type="submit" value="Submit" />
      </form>

      <h2>{msg}</h2>
    </>
  );
}

export default Languages;
