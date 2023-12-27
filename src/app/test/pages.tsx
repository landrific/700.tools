// Import necessary modules and libraries
import prisma from "@/src/lib/prisma";

// Define the component
export default async function Test() {
  // Fetch the tool data using Prisma
  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: "AnimStats",
    },
  });

  // Return the JSX for the component
  return (
    <>
      {tool && (
        <div>
          <p>Username: {tool.Owner}</p>
          <p>Email: {tool.email}</p>
          <p>Plans:</p>
          <ul>
            {/* Parse the JSON string into an array of objects */}
            {tool.plans && JSON.parse(tool.plans).map((plan, index) => (
              <li key={index}>
                <p>Name: {plan.name}</p>
                <p>Price: {plan.price}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
