import { View, Text, Button, ScrollView } from "react-native";


export default function HomeScreen({ navigation }) {
    const aluno = [
        { id: 1, nome: "Pedro", idade: 17, curso: "Construtor de Minecraft " },
        { id: 2, nome: "Guilherme", idade: 67, curso: "Mineirador de Recursos Minecraft " },
        { id: 3, nome: "Nicolas", idade: 11, curso: "Explorar de Cavernas Minecraft " },
        { id: 4, nome: "Vinicius", idade: 202, curso: "engenheiria de redstone Minecraft " },
        
    ];
    return (
        <>
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text style={{ fontSize: 20, marginBottom: 10 }}>Lista de Alunos:</Text>
                {aluno.map((aluno) => (
                    <View key = {aluno.id} style={{ marginBottom: 10 }}>
                        <Button
                        title={aluno.nome}
                        onPress={()=> navigation.navigate("Details", { aluno })}
                        />
                    </View>
                ))}
            </ScrollView>
        </>
    );
}




