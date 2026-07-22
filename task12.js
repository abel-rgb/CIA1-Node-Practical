const getStatus = (name, marks) => marks >= 40 ? `${name} - Pass` : `${name} - Fail`;
console.log(getStatus("Riya", 30));