import React from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {TaskDetailScreen} from '../screens/TaskDetailScreen';
import {TaskListScreen} from '../screens/TaskListScreen';
import {colors} from '../theme';
import {RootStackParamList} from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.card,
    primary: colors.primary,
    text: colors.text,
    border: colors.border,
  },
};

export function AppNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTitleStyle: {
            color: colors.text,
            fontWeight: '700',
          },
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}>
        <Stack.Screen
          component={TaskListScreen}
          name="TaskList"
          options={{title: 'Tasks'}}
        />
        <Stack.Screen
          component={TaskDetailScreen}
          name="TaskDetail"
          options={{title: 'Task Detail'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
