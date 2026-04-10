import { View, Text, TextInput, StyleSheet } from 'react-native';

function GerenciarDespesa() {
    
    const [data, setData] = useState('');
    const [valor, setValor] = useState('');
    const [descricao, setDescricao] = useState('');
    
    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Descrição</Text>
                <TextInput style={styles.input} maxLength={20}
                    value={descricao}></TextInput>
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Valor da Despesa</Text>
                <TextInput style={styles.input}
                    keyboardType={'decimal-pad'}
                    value={valor}></TextInput>
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Data da Despesa</Text>
                <TextInput style={styles.input}
                    value={data} ></TextInput>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 20,
    },
    inputContainer: {
        marginHorizontal: 4,
        marginVertical: 16,
    },
    label: {
        fontSize: 12,
        marginBottom: 4,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 8,
    },
});

export default GerenciarDespesa