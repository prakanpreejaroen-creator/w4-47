import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image  } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from "react";

export default function Home(){
    const [text, setText] = useState("")
    const [fruit, setFruit] = useState("")

    useEffect(() => {
        loadFruit()
    }, [])
    async function saveFruit(){
        await AsyncStorage.setItem("fruit", text)
        setFruit(text)
        setText("")
    }

    async function loadFruit(){
        const data = await AsyncStorage.getItem("fruit")
        if(data != null){
            setFruit(data!.toString())
        }
    }

    async function removeFruit() {
        await AsyncStorage.removeItem("fruit")
        setFruit("")
    }

    return(
        <View style={myStyles.container}>
            <View style={myStyles.outer}>
                <Text style={{textAlign:"left", width:20, fontSize:18}}>🍌 🍍 🥭 🍎 🍏 🍐 🍑 🍒 🍓 🫐 🥝 🍅 🫒 🥥 🥑 🍇 🍈 🍉 🍊 🍇  🍈  🍉 🍊 🍋 🍋‍🟩 </Text>
            </View>
            <View style={myStyles.outerR}>
                <Text style={{textAlign:"left", width:20, fontSize:18}}>🍇  🍈  🍉 🍊 🍋 🍋‍🟩 🍌 🍍 🥭 🍎 🍏 🍐 🍑 🍒 🍓 🫐 🥝 🍅 🫒 🥥 🥑 🍇 🍈 🍉 🍊 </Text>
            </View>
            <View style={myStyles.inner}>
                <Text style={{fontSize:16, fontWeight:"600"}}>Fruit : {fruit}</Text>

                <Text style={{fontSize:13}}>Insert Fruit</Text>

                <TextInput style={myStyles.input} value={text} onChangeText={setText} placeholder="Insert your fruit here!"/>

                <TouchableOpacity onPress={saveFruit} style={myStyles.save}>
                    <Text style={{fontSize:16, fontWeight:"600", color:"black"}}>Save</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={removeFruit} style={myStyles.remove}>
                    <Text style={{fontSize:16, fontWeight:"600", color:"black"}}>Remove</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const myStyles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"violet"
    },
    inner:{
        backgroundColor:"white",
        borderRadius:10,
        padding:30,
        justifyContent:"center",
        alignItems:"center",
        gap:20,
        borderWidth:2,
        borderColor:"lightgray"
    },
    input:{
        borderWidth:1,
        width:250
    },
    save:{
        borderWidth:2,
        backgroundColor:"lime",
        borderRadius:5,
        padding:10,
        paddingLeft:50,
        paddingRight:50
    },
    remove:{
        borderWidth:2,
        backgroundColor:"red",
        borderRadius:5,
        padding:10,
        paddingLeft:39,
        paddingRight:39
    },
    outer:{
        width:"100%",
        justifyContent:"flex-start",
        flexDirection:"row",
        position:"absolute"
    },
    outerR:{
        width:"100%",
        justifyContent:"flex-end",
        flexDirection:"row",
        position:"absolute"
    }
})