import React from 'react';

import './App.css';
import UserCard from './components/UserCard';
import TodoList from './components/ToDoList';

function App() {
    return (
        <div className="App">
            <UserCard />
            <TodoList />
        </div>
    );

}

export default App;