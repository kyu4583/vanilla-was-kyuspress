export function parseQueryStringToJSON(queryStr) {
  if (!queryStr || typeof queryStr !== "string") return {};

  const queryObject = {};

  queryStr.split("&").forEach((q) => {
    const [key, value] = q.split("=");

    if (key === undefined || key === "" || key === null) {
      throw new Error(
        `Invalid query parameter: Key is missing or empty in '${q}'`,
      );
    }

    if (value === undefined || value === "" || value === null) {
      throw new Error(
        `Invalid query parameter: Value is missing or empty for key '${key}'`,
      );
    }

    queryObject[key.trim()] = value.trim();
  });

  return queryObject;
}
