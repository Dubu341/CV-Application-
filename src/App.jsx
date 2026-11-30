import { useState } from "react";
import "./App.css";
import Input from "./components/input.jsx";

export default function Form() {
  const [isEditing, setIsEditing] = useState(true);
  const [info, setInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    tel: "",
    school: "",
    study: "",
    yearOfStudy: "",
    company: "",
    position: "",
    responsibilites: "",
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
      <h2>General Info</h2>
      <label>
        <span>First name:</span>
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
        <span>Last name:</span>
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
        <span>Email:</span>
        <Input
          type="email"
          name="email"
          value={info.email}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <label>
        <span>Phone number:</span>
        <Input
          type="tel"
          name="tel"
          value={info.tel}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <h2>Education</h2>
      <label>
        <span>School:</span>
        <Input
          type="text"
          name="school"
          value={info.school}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <label>
        <span>title of study:</span>
        <Input
          type="text"
          name="study"
          value={info.study}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <label>
        <span> Year:</span>
        <Input
          type="date"
          name="yearOfStudy"
          value={info.yearOfStudy}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <h2>Practical experience</h2>
      <label>
        <span>Company:</span>
        <Input
          type="text"
          name="company"
          value={info.company}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <label>
        <span>Position:</span>
        <Input
          type="text"
          name="position"
          value={info.position}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <label>
        <span>Responsibilites</span>
        <Input
          type="text"
          name="responsibilites"
          value={info.responsibilites}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <label>
        <span>Start date</span>
        <Input
          type="date"
          name="fromDate"
          value={info.fromDate}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <label>
        <span>End date</span>
        <Input
          type="date"
          name="untilDate"
          value={info.untilDate}
          onChange={handleChange}
          isEditing={isEditing}
        />
      </label>
      <button type="submit">{isEditing ? "Submit" : "Edit"} </button>
    </form>
  );
}
