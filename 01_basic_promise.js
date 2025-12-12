// 01_basic_promise.js
// Comprehensive Promise demonstration in Node.js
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

// Example: Chaining Promises
function demoPromiseChain() {
  console.log('--- Promise Chain Demo ---');
  fetchUserById(1)
    .then(user => {
      console.log('Fetched user:', user);
      return updateUserAge(user.id, user.age + 1);
    })
    .then(updatedUser => {
      console.log('Updated user age:', updatedUser);
      return deleteUser(updatedUser.id);
    })
    .then(deletedUser => {
      console.log('Deleted user:', deletedUser);
      return addUser({ id: 4, name: 'Diana', age: 28 });
    })
    .then(newUser => {
      console.log('Added new user:', newUser);
      console.log('Current DB:', database.users);
    })
    .catch(err => {
      console.error('Error in chain:', err.message);
    });
}

demoPromiseChain();

// Example: Multiple parallel Promises
function demoPromiseAll() {
  console.log('\n--- Promise.all Demo ---');
  Promise.all([
    fetchUserById(2),
    fetchUserById(3),
    addUser({ id: 5, name: 'Eve', age: 35 })
  ])
    .then(results => {
      console.log('Promise.all results:', results);
    })
    .catch(err => {
      console.error('Promise.all error:', err.message);
    });
}

demoPromiseAll();

// Example: Error handling with .catch
function demoPromiseError() {
  console.log('\n--- Promise Error Handling Demo ---');
  fetchUserById(99)
    .then(user => {
      console.log('Fetched user:', user);
    })
    .catch(err => {
      console.error('Error fetching user:', err.message);
    });
}

demoPromiseError();

// Example: Custom Promise usage
function customPromiseDemo() {
  console.log('\n--- Custom Promise Demo ---');
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.5;
      if (success) {
        resolve('Operation succeeded!');
      } else {
        reject(new Error('Operation failed!'));
      }
    }, 500);
  })
    .then(msg => console.log(msg))
    .catch(err => console.error(err.message));
}

customPromiseDemo();

// Example: Promise.finally
function demoPromiseFinally() {
  console.log('\n--- Promise.finally Demo ---');
  fetchUserById(2)
    .then(user => {
      console.log('Fetched user:', user);
    })
    .catch(err => {
      console.error('Error:', err.message);
    })
    .finally(() => {
      console.log('Promise operation finished.');
    });
}

demoPromiseFinally();

// Utility: Print all users
function printAllUsers() {
  console.log('\n--- All Users in DB ---');
  database.users.forEach(u => console.log(u));
}

setTimeout(printAllUsers, 2500);