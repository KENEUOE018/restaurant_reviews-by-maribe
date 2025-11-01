// Simple mock database for development
console.log('✅ Using mock database for development');

const mockDb = {
  collection: (name) => ({
    doc: (id) => ({
      get: () => Promise.resolve({ 
        exists: false, 
        data: () => null 
      }),
      set: (data) => {
        console.log(`📝 Mock: Setting document in ${name} collection`);
        return Promise.resolve(data);
      },
      update: (data) => {
        console.log(`✏️ Mock: Updating document in ${name} collection`);
        return Promise.resolve(data);
      },
      delete: () => {
        console.log(`🗑️ Mock: Deleting document from ${name} collection`);
        return Promise.resolve();
      }
    }),
    add: (data) => {
      console.log(`➕ Mock: Adding document to ${name} collection`);
      const newDoc = { id: Date.now().toString(), ...data };
      return Promise.resolve(newDoc);
    },
    get: () => {
      console.log(`📋 Mock: Getting all documents from ${name} collection`);
      return Promise.resolve({ 
        docs: [],
        forEach: (callback) => callback() 
      });
    },
    where: (field, operator, value) => ({
      get: () => {
        console.log(`🔍 Mock: Querying ${name} where ${field} ${operator} ${value}`);
        return Promise.resolve({ 
          docs: [],
          forEach: (callback) => callback()
        });
      },
      orderBy: (field, direction) => ({
        get: () => {
          console.log(`📊 Mock: Querying ${name} ordered by ${field} ${direction}`);
          return Promise.resolve({ 
            docs: [],
            forEach: (callback) => callback()
          });
        }
      })
    })
  })
};

module.exports = mockDb;