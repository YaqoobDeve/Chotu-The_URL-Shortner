import clientPromise from "@/lib/mongodb"

export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db("Chotu")
    const collection = db.collection("url")

    const urls = await collection.find({}).toArray()

    return Response.json({ success: true, urls })
  } catch (err) {
    console.error(err)
    return Response.json(
      { success: false, message: "Error fetching URLs" },
      { status: 500 }
    )
  }
}
