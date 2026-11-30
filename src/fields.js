const sections = [
  {
    title: "General Info",
    fields: [
      {
        label: "First name",
        name: "firstName",
        type: "text",
        required: true,
        autoFocus: true,
      },
      { label: "Last name", name: "lastName", type: "text", required: true },
      { label: "Email", name: "email", type: "email" },
      {
        label: "Phone number",
        name: "tel",
        type: "tel",
      },
    ],
  },
  {
    title: "Education",
    fields: [
      { label: "School", name: "school", type: "text" },
      { label: "Title of study", name: "study", type: "text" },
    ],
  },
  {
    title: "Practical experience",
    fields: [
      { label: "Company", name: "company", type: "text" },
      { label: "Position", name: "position", type: "text" },
      { label: "Responsibilities", name: "responsibilities", type: "text" },
      {
        label: "Start date",
        name: "fromDate",
        type: "date",
      },
      {
        label: "End date",
        name: "untilDate",
        type: "date",
      },
    ],
  },
];
export default sections;
