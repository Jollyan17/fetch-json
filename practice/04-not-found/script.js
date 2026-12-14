// Task 4: notFound (Medium)
// See what fetch does when the server answers 404.
//
// - Fetch API + "/posts/999999". This post does not exist.
// - Log response.status and then response.ok.
// - If response.ok is false, log "Not found".
//
// Expected result:
// 404
// false
// Not found

const API = "https://jsonplaceholder.typicode.com";

// your code

async function main() {
  const res = await fetch(API + "/posts/999999");
  console.log(res.status);
  console.log(res.ok);
  if (!res.ok) {
    console.log("Not found");
  }
}

main();

// 

async function main() {
  try {
    const res = await fetch(API + "/posts/999999");
    console.log(res.status);
    console.log(res.ok);
    if (!res.ok) {
      throw new Error("Not found");
    }
  } catch (error) {
    console.log(error.message);
  }
}

main();