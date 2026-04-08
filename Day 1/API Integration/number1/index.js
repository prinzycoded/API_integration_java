async function fetchpost() {
    const postsResponse = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1",
    )
    const postsObjects = await postsResponse.json();
    console.log(postsObjects.title)
}
    fetchpost()
