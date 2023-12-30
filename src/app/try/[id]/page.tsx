
"use client";
import Chart from "./chart";
import { useGlobalState } from "@/src/app/create/context/globalProvider";


export default function PlaygroundPage({ params }: { params: { id: any } }) {
  
  const { analytics } = useGlobalState();
  const { getAnalytics} = useGlobalState();

  getAnalytics();

  return (
    <main className="w-full md:p-3">
            <Chart tool={analytics} />
    </main>
  );
}

