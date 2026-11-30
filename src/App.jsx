import { useState } from "react";
import "./App.css";

function Input({ name, value, onChange, isEditing, ...rest }) {
  return isEditing ? (
    <input {...rest} name={name} value={value} onChange={onChange} />
  ) : (
    <p>{value}</p>
  );
}
export default function Form() {
  const [isEditing, setIsEditing] = useState(true);
  const [info, setInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    tel: "",
  });
  function handleChange(e) {
    const { name, value } = e.target;
    setInfo((preInfo) => ({ ...preInfo, [name]: value }));
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setIsEditing(!isEditing);
      }}
    >
      <label>
        First name:
        <Input
          autoFocus
          type="text"
          required
          name="firstName"
          value={info.firstName}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>

      <label>
        Last name:
        <Input
          type="text"
          required
          name="lastName"
          value={info.lastName}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <label>
        Email:
        <Input
          type="email"
          name="email"
          value={info.email}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <label>
        Phone number:
        <Input
          type="tel"
          name="tel"
          value={info.tel}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <button type="submit">{isEditing ? "Submit" : "Edit"} </button>
    </form>
  );
}
