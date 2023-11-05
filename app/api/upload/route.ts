import { NextApiRequest, NextApiResponse } from "next";
import { upload } from "@/lib/r2";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const file = req.files?.file;

  if (!file) {
    return res.status(400).json({ message: "Missing file" });
  }

  const key = await upload(file);

  return res.status(200).json({ key });
}