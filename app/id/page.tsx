import prismadb from "@/lib/prismadb"

export default async function App() {

  const count = await prismadb.tools.count({
    where: {
      isRejected: true,
      isAccepted: {
        not: true,
      },
    },
  });


  return (
    <>
    {count}
    </>
  )
}