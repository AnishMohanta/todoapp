// import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Keyboard, ScrollView, SafeAreaView, FlatList, StatusBar, Platform } from 'react-native';
import Task from './components/task';
import Toast from 'react-native-toast-message';
import ImmersiveMode from 'react-native-immersive-mode';



export default function App() {
  const [task, setTask] = useState();
  const [taskItems, setTaskItems] = useState([]);

  useEffect(() => {
    // Hide system bars when the app loads
    ImmersiveMode.setBarColor('#fff');

  }, []);




  const handleAddTask = () => {
    Keyboard.dismiss();
    if (task) {
      setTaskItems([...taskItems, task]);
      setTask(null);
      Toast.show({
        type: 'success',
        text1: '1 Task Added',
      });
    }
  };

  const deleteall = () => {
    let itemsCopy = [];
    setTaskItems(itemsCopy);
    Toast.show({
      type: 'success',
      text1: 'All Tasks Completed',
    });

  };


  const completeTask = (index) => {
    let itemsCopy = [...taskItems];
    itemsCopy.splice(index, 1);
    setTaskItems(itemsCopy);
    Toast.show({
      type: 'success',
      text1: '1 Task Completed',
    });

  };

  return (

    <SafeAreaView style={styles.safeContainer}>
      <StatusBar barStyle={"dark-content"} />
      <KeyboardAvoidingView style={{ flex: 1 }}
        // behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 :0}>
        <View style={styles.container}>

          <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <Text style={{
              backgroundColor: 'rgb(220, 163, 163)',

              color: "black",
              textAlign: "center",
              fontSize: 20,
              padding: 10,
              fontWeight: "700",
            }}>
              ToDo App
            </Text>
            {taskItems?.length > 0 && <TouchableOpacity style={styles.removeall} onPress={() => deleteall()}>
              <Text style={styles.removealltext}>Remove all</Text>
            </TouchableOpacity>
            }
            <View>
              <View style={styles.items}>
                {taskItems.map((item, index) => {
                  return (

                    <TouchableOpacity key={index} style={styles.todocard}>
                      <TouchableOpacity key={index} onPress={() => completeTask(index)}>
                        <Image source={require("./images/deleteicon.png")} style={{ width: 25, height: 25 }} />

                      </TouchableOpacity>
                      <Task text={item} style={{ flexDirection: 'row' }} />
                    </TouchableOpacity>

                  )
                })}

              </View>
            </View>

          </ScrollView>


          <View style={{ margin: "2.5%" }}>
            <View style={styles.writeTaskWrapper}>
              <View style={styles.inputContainer}>
                <TextInput placeholder='Enter your Task' style={styles.inputbox} value={task} onChangeText={(text) => { setTask(text) }} />
                <TouchableOpacity onPress={() => handleAddTask()}>

                  <Image source={require("./images/addicon.png")} style={{ width: 30, height: 30 }} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

        </View>
      </KeyboardAvoidingView>

      <Toast />
    </SafeAreaView>



  );
}


const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    // paddingTop: 10,
    backgroundColor: "#fff",



  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // alignItems: 'center',
    justifyContent: 'center',



  },
  removeall: {
    flex: 0,
    justifyContent: 'flex-end',
    width: '100%',
    flexDirection: 'row',
    margin: 10
  },
  removealltext: {
    fontSize: 17,
    fontWeight: '700',
    backgroundColor: 'rgb(228, 76, 76)',
    color: 'white',
    width: 110,
    textAlign: "center",
    padding: 4,
    borderRadius: 10,
    marginRight: 12,
  },

  writeTaskWrapper: {
    // margin: "5%",


    height: 60,
    width: "100%",

    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#7FA88733',
    backgroundColor: '#7FA8871A',
    justifyContent: "center",


  },
  inputbox: {
    flex: 3,

  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    // margin: 10,

  },
  todocard: {
    backgroundColor: '#7FA8871A',
    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 10,
    margin: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#7FA88733'
  },

});
