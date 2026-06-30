import fs from "fs";
import path from "path";
import Papa from "papaparse";

export async function GET() {
  const filePath = path.join(
    process.cwd(),
    "public",
    "data",
    "FASHION_CATEGORY - Copy of Sheet1.csv"
  );

  const csv = fs.readFileSync(filePath, "utf-8");

  const parsed = Papa.parse(csv, {
    header: true,
    dynamicTyping: true,
  });

  return Response.json(parsed.data);
}