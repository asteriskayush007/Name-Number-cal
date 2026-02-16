const map = {
  A: 1,
  J: 1,
  S: 1,
  B: 2,
  K: 2,
  T: 2,
  C: 3,
  L: 3,
  U: 3,
  D: 4,
  M: 4,
  V: 4,
  E: 5,
  N: 5,
  W: 5,
  F: 6,
  O: 6,
  X: 6,
  G: 7,
  P: 7,
  Y: 7,
  H: 8,
  Q: 8,
  Z: 8,
  I: 9,
  R: 9,
};

const meanings = {
  1: "Leader, independent",
  2: "Cooperative and peaceful",
  3: "Creative and expressive",
  4: "Hardworking and practical",
  5: "Freedom loving",
  6: "Responsible and caring",
  7: "Analytical thinker",
  8: "Power and success oriented",
  9: "Humanitarian",
  11: "Spiritual messenger",
  22: "Master builder",
  33: "Healer",
};

function calculateNameNumber() {
    let name = document.getElementById("nameInput").value.toUpperCase();
    name = name.replace(/[^A-Z]/g, "");
  
    if (!name) {
      document.getElementById("result").innerHTML = "Enter valid name";
      return;
    }
  
    let sum = 0;
    for (let char of name) {
      sum += map[char] || 0;
    }
  
    let finalNumber = reduce(sum);
  
    document.getElementById("result").innerHTML = `
          <b>Name Number:</b> ${finalNumber}<br>
          <b>Meaning:</b> ${meanings[finalNumber]}`;
  }


function reduce(num) {
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    num = num
      .toString()
      .split("")
      .reduce((a, b) => a + Number(b), 0);
  }
  return num;
}


