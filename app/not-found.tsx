import Link from "next/link"
import "./ProductCard.css"
import {Button} from "@nextui-org/react";

export default function NotFound() {
  return (
    <div className="prose no-items-found dark:prose-invert text-center ">
      <h2 className="mb-2" style={{paddingTop: '20px'}}>Not Found</h2>
      <p>Could not find requested resource.</p>
      <p>
        <Link href="/" className="no-underline">
        <Button color="danger" variant="bordered">
        Back Home
      </Button>
        </Link>
      </p>
    </div>
  )
}
