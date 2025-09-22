import Post from "@/app/componets/Post";



async function fettchData(id) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/" + id);
  const result = await res.json();
  return result;
}



export async function generateMetadata(params, searchParams) {
  const { id } = await params;
  const post = await fettchData(id);
  console.log(post)
  return {
    title: post.title + "- статья на сайте ",
    description: post.body,
  };
}

const PagePost = async ({ params }) => {
  const { id } = await params;
  const post = await fettchData(id);
console.log(post)
  return (
    <div className="post">
      <Post post={post} />
    </div>
  );
};

export default PagePost;
