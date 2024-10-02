export function parseQueryStringToJSON(queryStr) {
  if (!queryStr || typeof queryStr !== "string") return {};

  return queryStr.split("&").reduce((queryObject, q) => {
    const [key, value] = q.split("=");

    if (!key) {
      throw new Error(
        `Invalid query parameter: Key is missing or empty in '${q}'`
      );
    }

    if (!value) {
      throw new Error(
        `Invalid query parameter: Value is missing or empty for key '${key}'`
      );
    }

    queryObject[key.trim()] = value.trim();
    return queryObject;
  }, {});
}
