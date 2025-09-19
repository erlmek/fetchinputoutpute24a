function getKeysAndValuesFromObj1(obj) {
    const keys = Object.keys(obj)
    return keys.map(key => `${key}`)
}

function getKeysAndValuesFromObj(obj) {
    const keys = Object.keys(obj)
    return keys.map(key => `${key} : ${obj[key]}`)
}

let obj1 = {"name" : "erik", "street" : "havnevej 7"}

let obj2 = obj1["name"];
console.log(obj2)


let str = getKeysAndValuesFromObj(obj1)
console.log(str)

