const fs = require("fs");

// Read JSON file
let rawData = fs.readFileSync("input.json");
let data = JSON.parse(rawData);

// Extract keys
let n = data.keys.n;
let k = data.keys.k;

console.log(`n = ${n}, k = ${k}`);

for (let key in data) {
    if (key !== "keys") {
        let base = parseInt(data[key].base);
        let valueStr = data[key].value;

        // Convert to decimal (BigInt because numbers are huge)
        let decimalValue = BigInt(parseInt(valueStr, base));

        console.log(`${key} → base ${base}, value ${valueStr} = ${decimalValue}`);
    }
}
