import type { Metadata, ResolvingMetadata } from 'next'

import prisma from '@/lib/prisma'


type Props = {
  params: { id: string }
  
}
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const id = params.id
 
  // fetch data
  const product = await prisma.tools.findUnique({
    where: {
        toolUrl: params.id,
    }
  })


  return {
    title: product?.toolName,
    description: product?.slogan || product?.description,

    metadataBase: new URL('https://700.tools/'),
    alternates: {
      canonical: '/'+product?.toolUrl ,
      
    },

    openGraph: {
      images: product?.imageURL,
    },
  }
}

export default async function Page({ params }: Props) {

  const product = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
    }
  })

    return (
        <>
        <div>
            product test {product?.toolName}
        </div>
        </>
    )
}