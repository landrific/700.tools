type Repo = {
  name: string
  stargazers_count: number
}
 
async function getServerSideProps()
{
  const res = await fetch('https://api.github.com/repos/vercel/next.js');
  const repo = await res.json();
  return repo;
}
 
export default async function Page() {
  try{
  const repo = await getServerSideProps();
  return <div>Stargazers : {repo.stargazers_count}</div>
  } catch( error ){
    return <div>Error fetching: {JSON.stringify( error) }</div>
  }
}