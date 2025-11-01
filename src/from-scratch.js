// find
const getUserById = (users, id) => { 
 return users.find((user) => user.id === id)
};

// findIndex
const getIndexOfApple = (food) => { 
  return food.findIndex((fruits)=> fruits.name === "apple")
};

// reduce
const getSquaredTotal = (arr) => { 
  return arr.reduce((total, currentVal)=>{
    return total + (currentVal * currentVal)
  }, 0)
};

// every
const hasOnlyEvenNumbers = (arr) => {
  if(arr[0]===undefined){
    return false
  }
  return arr.every((num)=>num % 2 === 0)
};

// some
const anyGreaterThan10 = (arr) => { 
  return arr.some((num)=>num>10)
};

// Use your judgement to decide which array method to use!
const roundAll = (arr) => { 
  return arr.map((num)=>Math.round(num))
};

const onlyStrings = (arr) => { 
  return arr.filter((element)=>
    typeof element == "string")
};

const stringsToLength = (arr) => { 
  return arr.map((element)=>element.length)
};

const totalGreaterThanGiven = (arr, num) => { 
  const totalSum = arr.reduce((acc, currentVal)=>{
    return acc + currentVal
  }, 0)
  if(totalSum>num){
    return true
  } else {
    return false
  }
};

const numberOfLongWords = (arr) => { 
};

const numberOfCharacters = (str) => { 
  const obj ={};
  str.split("").forEach((element)=>{
    if(obj[element]){
      obj[element]++
    } else obj[element] = 1
  })
  return obj
};

const removeJerkFromCompany = (arr) => { 
  const jerk = arr.findIndex((person)=>person.personality === "jerk");
    if(jerk){
      arr.splice(jerk, 1)
    }
};

const chosenCoordinates = (arr) => { 

};

// Sorting Functions
const sortWords = (arr) => {
  return arr.toSorted((a, b)=>a.localeCompare(b));
};

const sortNumbers = (arr) => { 
  return arr.toSorted((a, b)=>a-b);
};

const sortNumbersBetter = (arr, isDescending) => { 
  if(isDescending){
    return arr.toSorted((a, b)=>b-a)
  } else {
    return arr.toSorted((a, b)=>a-b)
  }
};

const sortUsersByOrder = (arr) => { 
  return arr.toSorted((a, b)=>a.order-b.order);
};

const sortUsersByName = (arr) => { 
  return arr.toSorted((a, b)=>a.name.localeCompare(b.name));
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
