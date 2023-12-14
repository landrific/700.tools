import { cookies } from 'next/headers'
 
export default function Page() {
   
  cookies().set('name', 'lee', { secure: true })

  const cookieStore = cookies()
  const theme = cookieStore.get('name')
  return (
    <>
    {theme}
    </>
  )
}