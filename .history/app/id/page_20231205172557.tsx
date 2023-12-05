import prismadb from "@/lib/prismadb"

export default async function App() {

  const count = await prismadb.tools.count({
    where: {
      isAccepted: true,
    }
  });


  return (
    <>
    {count}
    </>
  )
}