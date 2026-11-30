import { useState } from "react";
import Input from "./components/Input.jsx";
import "./styles/app.css";
import sections from "./fields.js";
console.log("hello!");
export default function App() {
  const [isEditing, setIsEditing] = useState(true);
  const [info, setInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    tel: "",
    school: "",
    study: "",
    company: "",
    position: "",
    responsibilities: "",
    fromDate: "",
    untilDate: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setInfo((preInfo) => ({ ...preInfo, [name]: value }));
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setIsEditing((prev) => !prev);
      }}
    >
      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>

          {section.fields.map(({ label, name, ...rest }) => (
            <label key={name}>
              <span className="label">{label}</span>
              <Input
                {...rest}
                className="inputField"
                name={name}
                value={info[name]}
                onChange={handleChange}
                isEditing={isEditing}
              />
            </label>
          ))}
        </section>
      ))}
      <button className="submitButton" type="submit">
        {isEditing ? "Submit" : "Edit"}{" "}
      </button>
    </form>
  );
}
