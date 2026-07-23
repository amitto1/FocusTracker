'use client'

import { useState, useEffect } from "react";

export default function App() {
  const [input, setInput] = useState('');
  // 1. State to hold our API data and loading status
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(true);

  const [task, setTask] = useState([]);

  // Load saved tasks from localStorage on client mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('focus_tasks');
    if (savedTasks) {
      setTask(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('focus_tasks', JSON.stringify(task));
  }, [task]);

  // 2. NEW: useEffect to fetch data from an external API!
  async function fetchAdvice() {
    try {
      const response = await fetch('https://api.adviceslip.com/advice', {
        cache: 'no-cache'
      });
      const data = await response.json();
      setAdvice(data.slip.advice); // Extract the advice string from JSON
    } catch (error) {
      setAdvice("Focus on one thing at a time."); // Fallback if API fails
    } finally {
      setLoading(false); // Stop loading spinner/text
    }
  }
  useEffect(() => {
    fetchAdvice();
  }, []); // Empty [] means: "Run this code ONCE when the app loads"


  function handleClick(e) {
    e.preventDefault();
    if (!input.trim()) return;

    const newTask = {
      id: Date.now(),
      text: input,
      isCompleted: false
    }

    setTask([...task, newTask]);
    setInput('');
  }

  function deleteTask(idx) {
    setTask(task.filter((_, index) => index !== idx));
  }

  function toggleTask(id) {
    setTask(task.map((item) => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted };
      }
      return item;
    }));
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Focus Tracker</h2>

      {/* Display API Advice */}
      <blockquote style={{ fontStyle: 'italic', background: '#f4f4f4', padding: '10px', borderRadius: '5px' }}>
        💡 {loading ? "Fetching daily motivation..." : `"${advice}"`}
      </blockquote>

      <button onClick={fetchAdvice}>Refresh</button>

      <h3>Tasks Left: {task.filter(t => !t.isCompleted).length}</h3>

      <form onSubmit={handleClick}>
        <input
          type="text"
          placeholder="Task 1.."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {task.map((item, index) => (
          <li
            key={item.id}
            onClick={() => toggleTask(item.id)}
            style={{
              textDecoration: item.isCompleted ? 'line-through' : 'none',
              cursor: 'pointer',
              marginBottom: '8px'
            }}
          >
            {item.text}
            <button
              style={{ marginLeft: '10px' }}
              onClick={(e) => {
                e.stopPropagation();
                deleteTask(index);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}