# Q4: Know Your Databases

| | **AsyncStorage** (local)<br>react-native-async-storage.github.io/async-storage | **SQLite** (local)<br>docs.expo.dev/versions/latest/sdk/sqlite | **Supabase** (cloud)<br>supabase.com/docs | **Firestore** (cloud)<br>firebase.google.com/docs/firestore |
|---|---|---|---|---|
| **Storage structure** | NoSQL key-value pairs | Tabular SQL | Tabular SQL (Postgres) | Object-based NoSQL documents |
| **Best data type** | Small, flexible strings | Structured relational data | Structured relational data | Flexible nested documents |
| **Offline support** | Fully offline, on device | Fully offline, on device | No built-in offline | Built-in offline cache |
| **Ideal use case** | Settings, tokens, small cache | Large local structured data | Multi-user apps with auth | Realtime synced app data |
| **Scalability** | Poor, small data only | Limited to one device | Scales with Postgres | Auto-scales, Google managed |
