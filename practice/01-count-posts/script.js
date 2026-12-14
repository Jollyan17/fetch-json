// Task 1: countPosts (Easy)
// Load the posts and log how many there are.
//
// - API is the address of the service. Fetch API + "/posts".
// - Read the response with response.json().
// - Log the number of posts.
//
// Expected result:
// 100

const API_URL = "https://jsonplaceholder.typicode.com";

async function getPosts() {
  const response = await fetch(API_URL + "/posts");
  const posts = await response.json();
  console.log(posts.length);
}

getPosts();
