import React, { useState } from 'react';
import { View, TextInput, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const ChatbotScreen = ({ route }) => {
  const { userName } = route.params;
  const [messages, setMessages] = useState([
    { id: '1', text: `Hello! This is ${userName}, how can I help?`, sender: 'client' }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input.trim() !== '') {
      setMessages([...messages, { id: Date.now().toString(), text: input, sender: 'technician' }]);
      setInput('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Chat with {userName}</Text>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.messageBubble, item.sender === 'technician' ? styles.techMessage : styles.clientMessage]}>
            <Text style={styles.messageText}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputContainer}>
        <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Type a message..." />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f0f0f0' },
  header: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  messageBubble: { padding: 10, borderRadius: 10, marginVertical: 5, maxWidth: '80%' },
  techMessage: { alignSelf: 'flex-end', backgroundColor: '#007bff', color: 'white' },
  clientMessage: { alignSelf: 'flex-start', backgroundColor: '#ddd' },
  messageText: { color: '#000' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', padding: 10 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10 },
  sendButton: { backgroundColor: '#007bff', padding: 10, borderRadius: 5, marginLeft: 10 },
  sendText: { color: 'white', fontWeight: 'bold' },
});

export default ChatbotScreen;
