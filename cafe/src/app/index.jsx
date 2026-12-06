import { View, Text, FlatList, StyleSheet } from "react-native";
import MenuCard from "../components/MenuCard";
const MENU = [
  { id: "1", name: "Chicken Sandwich", price: 250 },
  { id: "2", name: "Zinger Burger", price: 350 },
  { id: "3", name: "French Fries", price: 120 },
  { id: "4", name: "Chai", price: 60 },
  { id: "5", name: "Cold Drink", price: 80 },
];

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Arham's Cafe</Text>
      <Text style={styles.count}>{MENU.length} items on the menu</Text>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard name={item.name} price={item.price} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: "bold" },
  count: { fontSize: 16, marginVertical: 10 },
  empty: { fontSize: 18, color: "gray", marginTop: 20 },
  button: { padding: 10, borderWidth: 1, marginTop: 8, alignItems: "center" },
});