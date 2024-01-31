import Packs from './packs'

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function Home() {
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

  return <Packs user={user} />;
}
