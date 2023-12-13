import prisma from "@/src/lib/prisma";

export async function GET(request: Request) {
  try {
    const res = await prisma.tools.findMany();

    return new Response(JSON.stringify({ tools: res }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
