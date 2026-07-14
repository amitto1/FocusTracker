'use client'
import { useState, useEffect } from 'react';

function App() {
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [error, setError] = useState(null);
  // TODO 1: Create a new state variable called 'error' and a setter called 'setError'. 
  // Set its initial value to 'null'.


  const fetchGitHubUser = async (username) => {
    setIsLoading(true);
    // TODO 2: Whenever we start a new search, we need to clear out any old errors.
    // Set your error state back to 'null' right here before the try block starts.
    setError(null);


    try {
      const response = await fetch(`https://api.github.com/users/${username}`);

      // The fetch worked, but GitHub might be saying "User not found" (404)
      if (!response.ok) {
        throw new Error("User not found!");
      }

      const data = await response.json();
      setProfile(data);
    } catch (err) {
      // TODO 3: The API failed or the user wasn't found. 
      // Update your error state with the message from the 'err' object (err.message).
      setError(err.message);

    } finally {
      setIsLoading(false);
    }
  };

  // useEffect(() => {
  //   fetchGitHubUser('');
  // }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim() !== '') {
      fetchGitHubUser(searchInput);
    }
  };

  

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{textAlign: 'center'}}>GitHub Dev Card</h1>

      {/* 1. THE MAIN FLOOR: The Search Bar is ALWAYS drawn first */}
      <form onSubmit={handleSearch} style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Enter GitHub username"
          style={{ padding: '8px', marginRight: '10px', width: '200px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Search
        </button>
      </form>


      {/* 2. THE VIP SECTIONS (Conditional Rendering) */}

      {/* If isLoading is true AND ONLY IF it is true, draw the loading text */}
      {isLoading && <h2>Loading profile... ⏳</h2>}

      {/* If error has text in it, draw the red error message */}
      {error && <h2 style={{ color: 'red' }}>Error: {error}</h2>}

      {/* If there is NO profile, NO error, and it is NOT loading, draw the Welcome message */}
      {!profile && !error && !isLoading && (
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <h2>Welcome to the Dev Finder 🚀</h2>
          <p>Type a GitHub username above to pull their stats.</p>
        </div>
      )}

      {/* If we HAVE a profile, NO error, and NOT loading, draw the actual Card */}
      {profile && !isLoading && !error && (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', maxWidth: '300px', margin: '0 auto' }}>
          <img src={profile.avatar_url} alt="Avatar" style={{ width: '100px', borderRadius: '50%' }} />
          <h2>{profile.name}</h2>
          <p><strong>Bio:</strong> {profile.bio || 'No bio available'}</p>
          <p><strong>Public Repos:</strong> {profile.public_repos}</p>
        </div>
      )}

    </div>
  );
}

export default App;