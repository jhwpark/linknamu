import { NextResponse } from "next/server";
import { links, type ClickCounts } from "@/lib/links";
import { getClicksCollection } from "@/lib/mongodb";

// 항상 최신 클릭 수를 반환해야 하므로 캐시하지 않습니다
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const collection = await getClicksCollection();
    const docs = await collection.find().toArray();
    const counts: ClickCounts = Object.fromEntries(
      docs.map((doc) => [doc._id, doc.count]),
    );
    return NextResponse.json(counts);
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "조회 실패" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const id: unknown = body?.id;

  // 등록된 링크만 집계해 임의의 문서가 쌓이지 않게 합니다
  if (typeof id !== "string" || !links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  try {
    const collection = await getClicksCollection();
    await collection.updateOne(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true },
    );
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "저장 실패" }, { status: 500 });
  }
}
