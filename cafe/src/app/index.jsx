import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
} from "react-native";
import MenuCard from "../components/MenuCard";

const MENU = [
  { id: "1", name: "Chicken Sandwich", price: 250, details: "Grilled chicken, mayo, lettuce" },
  { id: "2", name: "Zinger Burger", price: 350, details: "Crispy fillet with spicy sauce" },
  { id: "3", name: "French Fries", price: 120 },
  { id: "4", name: "Chai", price: 60, details: "Fresh doodh patti" },
  { id: "5", name: "Cold Drink", price: 80 },
];

export default function Index() {
  const items = MENU;
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAdd = (price) => {
    setCount((currentCount) => currentCount + 1);
    setTotal((currentTotal) => currentTotal + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Arham's Cafe</Text>
      <Text style={styles.count}>{items.length} items on the menu</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAdd(item.price)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
      />

      <View style={styles.summary}>
        <Text style={styles.summaryText}>Items: {count}</Text>
        <Text style={styles.summaryText}>Total: Rs. {total}</Text>
        <Button title="Clear Order" onPress={handleClear} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: "bold" },
  count: { fontSize: 16, marginVertical: 10 },
  empty: { fontSize: 18, color: "gray", marginTop: 20 },
  summary: { borderTopWidth: 1, borderColor: "#999", paddingTop: 10 },
  summaryText: { fontSize: 18, marginBottom: 6 },
});