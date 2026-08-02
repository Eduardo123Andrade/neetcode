const encode = (strs = []) => {
  const mapped = strs.map((item) =>
    item.replace(/./g, (char) => {
      //   if (char === "") return "";

      const charNum = char.charCodeAt(0);
      return String.fromCharCode(charNum + 500);
    }),
  );

  return mapped.join("[_]");
};

const decode = (str = "") => {
  //   if (!str.includes("[_]")) return [];

  return str.split("[_]").map((item) =>
    item.replace(/./g, (char) => {
      const charNum = char.charCodeAt(0);
      return String.fromCharCode(charNum - 500);
    }),
  );
};

// let y = encode(["Hello", "World"]);
// console.log(y);
// let z = decode(y);
// console.log(z);

var y = encode([""]);
console.log({ y });
var z = decode(y);
console.log(z);

// console.log("".split("[_]"));

// console.log("".replace(/\''/g, "[__]"));
