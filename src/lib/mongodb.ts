import { MongoClient } from "mongodb";

// 개발 중 코드가 다시 로드되거나 함수가 재사용될 때 연결을 새로 만들지 않도록 보관합니다
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: Promise<MongoClient>;
};

function getClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("환경 변수 MONGODB_URI가 설정되지 않았습니다.");

  if (!globalForMongo.mongoClient) {
    globalForMongo.mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    })
      .connect()
      .catch((error) => {
        // 실패한 연결은 버려서 다음 요청에서 다시 시도합니다
        globalForMongo.mongoClient = undefined;
        throw error;
      });
  }
  return globalForMongo.mongoClient;
}

export async function getClicksCollection() {
  const client = await getClient();
  return client
    .db("linknamu")
    .collection<{ _id: string; count: number }>("clicks");
}
