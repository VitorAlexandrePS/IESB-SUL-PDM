import { Text, FlatList, View } from 'react-native';

function renderDespesaItem(itemData) {
    return (
        <View>
            <Text>{itemData.item.descricao}</Text>
            <Text>R$ {itemData.item.valor}</Text>
        </View>
    )
}
function Despesalista({ despesas }) {
    return (
        <FlatList data={despesas} renderItem = {DespesaItem}
            keyExtractor={(item) => item.id} />
    )
}
export default Despesalista;