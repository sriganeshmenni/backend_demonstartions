// 04_mongo_connection.js
// Comprehensive MongoDB connection demonstration
// This file covers connection, CRUD operations, error handling, and practical usage.

const { MongoClient } = require('mongodb');
const uri = 'mongodb://localhost:27017';
const dbName = 'demoDB';
const client = new MongoClient(uri, { useUnifiedTopology: true });

async function connectDB() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    return client.db(dbName);
  } catch (err) {
    console.error('Connection error:', err.message);
    throw err;
  }
}

async function addUser(db, user) {
  try {
    const result = await db.collection('users').insertOne(user);
    console.log('User added:', result.ops[0]);
    return result.ops[0];
  } catch (err) {
    console.error('Add user error:', err.message);
  }
}

async function getUsers(db) {
  try {
    const users = await db.collection('users').find().toArray();
    console.log('All users:', users);
    return users;
  } catch (err) {
    console.error('Get users error:', err.message);
  }
}

async function updateUser(db, id, update) {
  try {
    const result = await db.collection('users').updateOne({ _id: id }, { $set: update });
    console.log('Update result:', result.result);
    return result.result;
  } catch (err) {
    console.error('Update user error:', err.message);
  }
}

async function deleteUser(db, id) {
  try {
    const result = await db.collection('users').deleteOne({ _id: id });
    console.log('Delete result:', result.result);
    return result.result;
  } catch (err) {
    console.error('Delete user error:', err.message);
  }
}

async function main() {
  const db = await connectDB();
  // Add users
  await addUser(db, { name: 'Alice', age: 25 });
  await addUser(db, { name: 'Bob', age: 30 });
  await addUser(db, { name: 'Charlie', age: 22 });
  // Get all users
  await getUsers(db);
  // Update a user (example: update Bob's age)
  const users = await getUsers(db);
  const bob = users.find(u => u.name === 'Bob');
  if (bob) {
    await updateUser(db, bob._id, { age: 31 });
  }
  // Delete a user (example: delete Charlie)
  const charlie = users.find(u => u.name === 'Charlie');
  if (charlie) {
    await deleteUser(db, charlie._id);
  }
  // Final users list
  await getUsers(db);
  await client.close();
  console.log('MongoDB connection closed');
}

main().catch(console.error);