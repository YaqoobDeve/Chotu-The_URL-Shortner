import clientPromise from "@/lib/mongodb"
export async function POST(request) {
  
  try {
    const body = await request.json()
    const { url, shorturl } = body

    if (!url || !shorturl) {
      return Response.json(
        { success: false, error: true, message: "Missing url or shorturl" },
        { status: 400 }
      )
    }

    const client = await clientPromise
    const db = client.db("Chotu")
    const collection = db.collection("url")

    const existing = await collection.findOne({ shorturl })
    if (existing) {
      return Response.json(
        { success: false, error: true, message: "Short URL already exists" },
        { status: 409 }
      )
    }

    await collection.insertOne({ url, shorturl })

    return Response.json(
      { success: true, error: false, message: "URL successfully created" },
      { status: 201 }
    )
  } catch (err) {
    console.error("Error in /api/generate:", err)
    return Response.json(
      { success: false, error: true, message: "Internal Server Error" },
      { status: 500 }
    )
  }
}
