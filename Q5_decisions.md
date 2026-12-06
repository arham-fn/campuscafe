# Q5: Decide for the Cafe

| Data | Database | Reason (table row) |
|---|---|---|
| a) Menu and prices (owner changes daily) | Supabase | Ideal use case: multi-user apps. One update by the owner reaches every student's phone. |
| b) Favourite items (stay on phone) | AsyncStorage | Best data type: small, flexible values. Fully offline on the device. |
| c) Cart (before order) | AsyncStorage | Offline support: it is temporary, so it needs no server. |
| d) Confirmed orders (staff must see) | Supabase | Storage structure: tabular SQL. Orders are structured rows, and the staff app reads the same table. |
| e) Login session | AsyncStorage | Ideal use case: small tokens. The session survives app restarts. |

## Internet down for one hour
- Still work: b, c, e. All three live on the phone.
- Stop: a and d. Supabase has no built-in offline support, so the menu cannot load or refresh and orders cannot reach the staff.

## Change to my design
I move the menu (a) from Supabase to Firestore. Firestore has a built-in offline cache, so after one online session the menu stays on the phone and students can still browse and fill the cart. Now only d stops. Orders must stop because they are useless unless the staff receive them, so the app should show "No internet, order not sent". Trade-off: the cached menu may show old prices during the outage, and using two cloud databases means more setup.
