import prisma from "@/src/lib/prisma";

export default async function Data() {

    const images = await prisma.tools.findMany();

    return (
        <>

        {images.map((item) => (
            <p key={item.id}> {item.imageURL} </p>
        ))}
        
        </>
    );

}