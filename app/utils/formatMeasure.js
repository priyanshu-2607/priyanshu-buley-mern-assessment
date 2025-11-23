const formatMeasure = (value, unit) =>
  typeof value === "number" ? `${value} ${unit}` : value;

export default formatMeasure;
