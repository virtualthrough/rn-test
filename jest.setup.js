/* eslint-env jest */

jest.mock('react-native-gesture-handler', () => {
  const React = require('react');
  const {View} = require('react-native');

  return {
    GestureHandlerRootView: ({children}) => React.createElement(View, null, children),
  };
});

jest.mock('react-native/src/private/animated/NativeAnimatedHelper');

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const {View} = require('react-native');
  const mock = require('react-native-safe-area-context/jest/mock');

  return {
    ...mock,
    SafeAreaView: ({children}) => React.createElement(View, null, children),
  };
});
