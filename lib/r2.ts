import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { RequestPresigner } from "@aws-sdk/s3-request-presigner";

const client = new S3Client({
  endpoint: "https://r2.cloudflare.com",
  region: "us-east-1",
  credentials: {
    accessKeyId: process.env.ACCESS_KEY_ID,
    secretAccessKey: process.env.SECRET_ACCESS_KEY,
  },
});

const presigner = new RequestPresigner({
  client,
});

export async function upload(file: File): Promise<string> {
  const key = Date.now().toString() + file.name;

  const putObjectCommand = new PutObjectCommand({
    Bucket: process.env.YOUR_BUCKET_NAME,
    Key: key,
    Body: file,
  });

  const signedRequest = await presigner.presign(putObjectCommand);

  const response = await fetch(signedRequest.url, {
    method: "PUT",
    body: file,
  });

  if (!response.ok) {
    throw new Error("Failed to upload image");
  }

  return key;
}