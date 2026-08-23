import mongoose from "mongoose";

const connection = global.issueFlowMongoose || {
  promise: null,
  connection: null,
};

global.issueFlowMongoose = connection;

export async function connectDB() {
  if (connection.connection) return connection.connection;

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (!connection.promise) {
    connection.promise = mongoose.connect(process.env.MONGODB_URI, {
      dbName: "issueflow",
    });
  }

  try {
    connection.connection = await connection.promise;
  } catch (error) {
    connection.promise = null;
    throw error;
  }

  return connection.connection;
}
