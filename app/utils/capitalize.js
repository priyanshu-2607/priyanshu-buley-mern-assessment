const capitalize = (value = "") =>
  value.length ? value[0].toUpperCase() + value.slice(1) : value;

export default capitalize;
