// 02_async_await.js
// Comprehensive async/await demonstration in Node.js
// This file covers multiple scenarios, error handling, chaining, and practical usage.

// Simulate a database
const database = {
  users: [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 22 },
  ],
};

// Utility: Simulate async DB fetch with Promise
function fetchUserById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = database.users.find(u => u.id === id);
      if (user) {
        resolve(user);
      } else {
        reject(new Error('User not found'));
      }
    }, 300);
  });
}

// Utility: Simulate async DB update with Promise
function updateUserAge(id, newAge) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = database.users.find(u => u.id === id);
      if (user) {
        user.age = newAge;
        resolve(user);
      } else {
        reject(new Error('User not found for update'));
      }
    }, 300);
  });
}

// Utility: Simulate async DB delete with Promise
function deleteUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = database.users.findIndex(u => u.id === id);
      if (index !== -1) {
        const deleted = database.users.splice(index, 1);
        resolve(deleted[0]);
      } else {
        reject(new Error('User not found for deletion'));
      }
    }, 300);
  });
}

// Utility: Simulate async DB add with Promise
function addUser(user) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!user.id || !user.name || !user.age) {
        reject(new Error('Invalid user data'));
      } else {
        database.users.push(user);
        resolve(user);
      }
    }, 300);
  });
}

// Example: Chaining async/await
async function demoAsyncAwaitChain() {
  console.log('--- Async/Await Chain Demo ---');
  try {
    const user = await fetchUserById(1);
    console.log('Fetched user:', user);
    const updatedUser = await updateUserAge(user.id, user.age + 1);
    console.log('Updated user age:', updatedUser);
    const deletedUser = await deleteUser(updatedUser.id);
    console.log('Deleted user:', deletedUser);
    const newUser = await addUser({ id: 4, name: 'Diana', age: 28 });
    console.log('Added new user:', newUser);
    console.log('Current DB:', database.users);
  } catch (err) {
    console.error('Error in chain:', err.message);
  }
}

demoAsyncAwaitChain();

// Example: Multiple parallel async/await
async function demoAsyncAwaitAll() {
  console.log('\n--- Async/Await Promise.all Demo ---');
  try {
    const results = await Promise.all([
      fetchUserById(2),
      fetchUserById(3),
      addUser({ id: 5, name: 'Eve', age: 35 })
    ]);
    console.log('Promise.all results:', results);
  } catch (err) {
    console.error('Promise.all error:', err.message);
  }
}

demoAsyncAwaitAll();

// Example: Error handling with try/catch
async function demoAsyncAwaitError() {
  console.log('\n--- Async/Await Error Handling Demo ---');
  try {
    const user = await fetchUserById(99);
    console.log('Fetched user:', user);
  } catch (err) {
    console.error('Error fetching user:', err.message);
  }
}

demoAsyncAwaitError();

// Example: Custom async/await usage
async function customAsyncAwaitDemo() {
  console.log('\n--- Custom Async/Await Demo ---');
  try {
    const msg = await new Promise((resolve, reject) => {
      setTimeout(() => {
        const success = Math.random() > 0.5;
        if (success) {
          resolve('Operation succeeded!');
        } else {
          reject(new Error('Operation failed!'));
        }
      }, 500);
    });
    console.log(msg);
  } catch (err) {
    console.error(err.message);
  }
}

customAsyncAwaitDemo();

// Example: finally with async/await
async function demoAsyncAwaitFinally() {
  console.log('\n--- Async/Await finally Demo ---');
  try {
    const user = await fetchUserById(2);
    console.log('Fetched user:', user);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    console.log('Async/Await operation finished.');
  }
}

demoAsyncAwaitFinally();

// Utility: Print all users
function printAllUsers() {
  console.log('\n--- All Users in DB ---');
  database.users.forEach(u => console.log(u));
}

setTimeout(printAllUsers, 2500);