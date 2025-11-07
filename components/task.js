import React from "react";
import { View,Text,StyleSheet } from "react-native";

const Task = (props) =>{
    return(
        <View style={styles.item}>
            <Text style={styles.itemText}>{props.text}</Text>
        </View>
    )
}

export default Task;

const styles = StyleSheet.create({
item: {
    padding:10,
},
itemText:{
    fontSize:18, color: '#545454'
}
})