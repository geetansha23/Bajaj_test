const axios = require("axios");

//Fibonacci 
const fibonacci = (n) => {
  if (typeof n !== "number" || n <= 0) {
    throw new Error("Invalid Fibonacci input");
  }

  let res = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    res.push(a);
    [a, b] = [b, a + b];
  }
  return res;
};

//Prime
const isPrime = (n) => {
  if (n <= 1) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
};

const prime = (arr) => {
  if (!Array.isArray(arr)) throw new Error("Invalid Prime input");
  return arr.filter(isPrime);
};

//HCF
const gcd = (a, b) => {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
};

const hcf = (arr) => {
  if (!Array.isArray(arr) || arr.length < 2) {
    throw new Error("Invalid HCF input");
  }
  return arr.reduce((a, b) => gcd(a, b));
};

//LCM 
const lcmTwo = (a, b) => (a * b) / gcd(a, b);

const lcm = (arr) => {
  if (!Array.isArray(arr) || arr.length < 2) {
    throw new Error("Invalid LCM input");
  }
  return arr.reduce((a, b) => lcmTwo(a, b));
};

//AI
const key = 'AIzaSyAunUAIfzMgnVYGcDmoglTIm9D0BDIXwEY'
const aiAnswer = async (question) => {
  if (typeof question !== "string") {
    throw new Error("Invalid AI input");
  }

  try {
    const prompt = `
Answer the following question with ONLY ONE WORD.
No punctuation. No explanation. No extra text.

Question: ${question}
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${key}`,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }]
          }
        ]
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    const text =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error("Empty AI response");
    }

    return text.trim().replace(/[^a-zA-Z]/g, "");

  } catch (err) {
    console.error(
      "Gemini API Error:",
      err.response?.data || err.message
    );
    throw new Error("AI service failed");
  }
};


module.exports = { fibonacci, isPrime, gcd, lcmTwo, aiAnswer };

