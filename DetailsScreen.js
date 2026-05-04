import react from "react";
import { View, Text, Button} from "react-native";
import {useState} from 'react';

export default function DetailsScreen(route){
    const { aluno } = route.route.params;
    const { nome, idade, curso } = aluno;
    const [dados, steDados] = useState({nome, idade, curso});
    
    return(
    <View>
            < Text> Nome : {dados.nome} </Text> 
            < Text> Idade  : {dados.idade}</Text>
            < Text> Curso : {dados.curso}</Text>

    </View>
    );
}