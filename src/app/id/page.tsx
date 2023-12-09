import prisma from "@/src/lib/prisma"

export default async function App() {

  const count = await prisma.tools.count({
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