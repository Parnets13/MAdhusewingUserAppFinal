import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';

const WorkPage = () => {
    const [products, setProducts] = useState([]);
    const [totalAmount, setTotalAmount] = useState(1344);

    useEffect(() => {
        // Alert when page loads
        Alert.alert(
            "Important Notice",
            "Please make sure to review all the details carefully. If you need to provide any additional information or items, kindly let us know by noticing the requirements mentioned on the page.",
            [
                { text: "Cancel", style: "cancel" },
                { text: "OK", onPress: () => console.log("OK Pressed") },
            ]
        );
    }, []);

    const addProduct = () => {
        const newProduct = { name: `Product ${products.length + 1}`, price: 100 };
        setProducts([...products, newProduct]);
        setTotalAmount(totalAmount + newProduct.price);
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Details</Text>
            <View style={styles.statusContainer}>
                <Text style={styles.statusText}>Under Process</Text>
            </View>

            <View style={styles.detailsContainer}>
                <Text style={styles.detailsText}>User Name: John Doe</Text>
                <Text style={styles.detailsText}>Service Type: Repair</Text>
                <Text style={styles.detailsText}>Location: New Delhi</Text>
            </View>

            <Text style={styles.sectionHeader}>Working Progress</Text>
            
            <View style={styles.taskContainer}>
                <Text style={styles.taskText}>1. Create & share quote</Text>
                <TouchableOpacity>
                    <Text style={styles.linkText}>View & update</Text>
                </TouchableOpacity>
            </View>
            
            <View style={styles.taskContainer}>
                <Text style={styles.taskText}>1. Click after job photos</Text>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Click</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.taskContainer}>
                <Text style={styles.taskText}>2. Invoice Details</Text>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Click</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.summaryContainer}>
                <Text style={styles.summaryText}>Quotation Status: Requested</Text>
                <Text style={styles.summaryText}>Amount: ₹ 0</Text>
                <Text style={styles.summaryText}>Pay Amount: ₹{totalAmount}</Text>
                <Text style={styles.summaryText}>Payment Status: Pending</Text>
            </View>
            
            <View style={styles.footerButtons}>
                <TouchableOpacity onPress={addProduct}>
                    <Text style={styles.addProduct}>+ Add product</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={styles.pause}>Pause</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={styles.noWork}>No Work</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={styles.help}>Help</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.productList}>
                {products.map((product, index) => (
                    <Text key={index} style={styles.productItem}>{product.name} - ₹{product.price}</Text>
                ))}
            </View>

            <Text style={styles.footerText}>Complete all tasks to end job</Text>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: '#fff' },
    header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
    statusContainer: { backgroundColor: '#5A4FCF', padding: 10, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
    statusText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    detailsContainer: { marginBottom: 15 },
    detailsText: { fontSize: 16, color: '#000', marginBottom: 5 },
    itemContainer: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#ddd' },
    itemText: { fontSize: 16, color: '#000' },
    sectionHeader: { fontSize: 18, fontWeight: 'bold', marginVertical: 15 },
    taskContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    taskText: { fontSize: 16 },
    linkText: { color: 'blue', textDecorationLine: 'underline' },
    button: { backgroundColor: '#334B99', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 5 },
    buttonText: { color: 'white', fontWeight: 'bold' },
    summaryContainer: { marginVertical: 15 },
    summaryText: { fontSize: 16, marginVertical: 2 },
    footerButtons: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20 },
    addProduct: { color: 'blue' },
    pause: { color: 'red' },
    noWork: { color: 'green' },
    help: { color: 'gray' },
    productList: { marginVertical: 10 },
    productItem: { fontSize: 16, color: '#333', marginVertical: 5 },
    footerText: { textAlign: 'center', fontWeight: 'bold', marginTop: 10, color: '#666' }
});

export default WorkPage;
  