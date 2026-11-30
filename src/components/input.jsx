export default function Input({ name, value, onChange, isEditing, ...rest }) {
  return isEditing ? (
    <input {...rest} name={name} value={value} onChange={onChange} />
  ) : (
    <p>{value}</p>
  );
}
