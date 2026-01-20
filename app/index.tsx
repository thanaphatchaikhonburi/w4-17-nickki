import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Home() {
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] = useState("")
//เมื่อเปิดแอปให้ฟังชั่น loadAnimal ทำไง
    useEffect(()=>{
       loadAnimal()
    }, [])

    // สั่งให้บันทึก
    async function saveAnimal() {
        await AsyncStorage.setItem("animal", value)
        setAnimalName(value)
        setValue("")
    }

    //สั่งให้โหลด 11111
async function loadAnimal(){
  const a =   await AsyncStorage.getItem("animal")
  // setAnimalName(a!.toString())
  if(a=== ""){
    setAnimalName("ยังไม่ได้บันทึกค่า")
  }else{
    setAnimalName(a!)
  }
}

//สั่งให้ลบ 
async function removeAnimal() {
    await AsyncStorage.removeItem("animal")
    setAnimalName("")
}

    return (
        <View style={myStyles.container}>
            <Text style={myStyles.border} >
                Animal : {animalName}
            </Text>
 
            <TextInput style={myStyles.input} value={value} onChangeText={setValue} />

            <TouchableOpacity onPress={saveAnimal} >
                <Text style={myStyles.border} >บันทึก</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={removeAnimal} >
                <Text style={myStyles.border} >ลบ</Text>
            </TouchableOpacity>

        </View>
    )
}

const myStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FF7DB0"
    },
    input: {
        borderWidth: 1,
        width: "80%",
        borderColor:"#FF0087",
        backgroundColor:"white"
    } 
    ,
    border:{
    borderWidth: 1,
    width:60,
    justifyContent:"center",
    alignItems:"center",
   backgroundColor:"#FFD8DF",
   borderColor:"white"
    }
})