# TaskAppAssignment

A simple React Native task management app built for the coding assignment.

## Features

- View a task list with seeded demo tasks
- Add a new task with title and optional description
- Mark tasks as `Done` or `Not Done`
- Delete tasks from the list
- Tap a task to view its details on a second screen
- Go back from the detail screen to the task list

## Tech Stack

- React Native `0.83.1`
- TypeScript
- React Navigation Native Stack
- React Context + Reducer for in-memory task state
- Jest + React Native Testing Library

## Requirements

- Node `20.19.4` or later
- npm `10+`
- Xcode / CocoaPods for iOS
- Android Studio + Android SDK for Android

This repository includes an `.nvmrc` file with the Node version used for the project.

## How to Run

### 1. Install dependencies

```bash
nvm use
npm install
```

If you do not use `nvm`, switch to any Node `20.19.4+` version manually before installing.

### 2. Start Metro

```bash
npm start
```

### 3. Run on iOS

Install native pods first:

```bash
cd ios
pod install
cd ..
```

Then run:

```bash
npm run ios
```

### 4. Run on Android

```bash
npm run android
```

## Run Tests

```bash
npm test -- --watchman=false --runInBand
```

## Project Structure

```text
src/
  components/
    EmptyState.tsx
    TaskComposer.tsx
    TaskItem.tsx
  context/
    TasksContext.tsx
    tasksReducer.ts
    __tests__/
      tasksReducer.test.ts
  data/
    seedTasks.ts
  navigation/
    AppNavigator.tsx
  screens/
    TaskDetailScreen.tsx
    TaskListScreen.tsx
    __tests__/
      TaskListScreen.test.tsx
  theme/
    index.ts
  types/
    navigation.ts
    task.ts
```

## State Management

- The app keeps task data in memory only
- `TasksContext` provides shared task state to both screens
- `tasksReducer` handles add / toggle / remove actions
- `createTask` builds a new task object from user input

## UI Notes

- The list screen includes a summary header and inline task composer
- Two seeded tasks make the app easy to demo immediately
- The detail screen focuses on read-only task information and simple back navigation
- The styling is intentionally clean and lightweight for an interview assignment

## Verification

The following checks were used during development:

```bash
npm run lint
npm test -- --watchman=false --runInBand
```

## Troubleshooting

- If `pod install` fails, confirm you can access GitHub and CocoaPods sources from your network.
- If Android dependency resolution fails, confirm Gradle can access `dl.google.com` and `repo.maven.apache.org`.
- If Metro or Jest has file watching issues, keep using the provided Jest command with `--watchman=false`.
