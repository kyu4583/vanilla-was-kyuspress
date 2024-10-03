export function parseQueryStringToJSON(queryStr) {
  if (!queryStr || typeof queryStr !== "string") return {};

  return decodeQueryString(queryStr).split("&").reduce((queryObject, q) => {
    const [key, value] = q.split("=");

    if (!key) throw new Error(`Invalid query parameter: Key is missing or empty in '${q}'`);
    if (!value) throw new Error(`Invalid query parameter: Value is missing or empty for key '${key}'`);

    if (queryObject[key]) combineToArrayByDupKeys(queryObject, key, value);
    else queryObject[key] = value;

    return queryObject;
  }, {});
}

function decodeQueryString(queryStr) {
  return decodeURIComponent(queryStr.replaceAll("+", "%20"));
}

function combineToArrayByDupKeys(obj, key, value) {
  if (Array.isArray(obj[key])) {
    obj[key].push(value);
  }
  else {
    obj[key] = [obj[key], value];
  }
}