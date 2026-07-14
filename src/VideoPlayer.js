import React, { useState, useRef, useEffect } from 'react';

const VideoPlayer = () => {
  const videoRef = useRef(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [bookmarkName, setBookmarkName] = useState('');
  const [isFocused, setIsFocused] = useState(true); // New state to check if window is active

  // Load bookmarks from Local Storage
  useEffect(() => {
    const savedBookmarks = JSON.parse(localStorage.getItem('videoBookmarks'));
    if (savedBookmarks) {
      setBookmarks(savedBookmarks);
    }
  }, []);

  // Save bookmarks to Local Storage
  useEffect(() => {
    localStorage.setItem('videoBookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // SCREENSHOT & RECORDING PROTECTION LOGIC
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Prevent PrintScreen key
      if (e.key === 'PrintScreen') {
        alert("Screenshots are strictly prohibited!");
        navigator.clipboard.writeText(''); // Clears clipboard
      }
      // Prevent Ctrl+S (Save) or Ctrl+P (Print)
      if (e.ctrlKey && (e.key === 's' || e.key === 'p' || e.key === 'c')) {
        e.preventDefault();
        alert("This action is disabled for security reasons.");
      }
    };

    // When user clicks out of the window (e.g., opens snipping tool)
    const handleBlur = () => setIsFocused(false);
    
    // When user comes back to the window
    const handleFocus = () => setIsFocused(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  const handleAddBookmark = () => {
    if (videoRef.current) {
      const currentTime = videoRef.current.currentTime;
      const newBookmark = {
        id: Date.now(),
        time: currentTime,
        name: bookmarkName || `Bookmark at ${Math.floor(currentTime)} sec`
      };
      setBookmarks([...bookmarks, newBookmark]);
      setBookmarkName('');
    }
  };

  const playFromBookmark = (time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      videoRef.current.play();
    }
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    alert("Right-click is disabled to prevent downloads.");
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial' }}>
      <h2>GVCC Learning Portal</h2>
      
      {/* Video Section with Blur Protection */}
      <div style={{ position: 'relative', backgroundColor: 'black', borderRadius: '8px', overflow: 'hidden' }}>
        
        {/* Overlay that shows up when window loses focus */}
        {!isFocused && (
          <div style={{
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'black',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            fontSize: '20px',
            textAlign: 'center'
          }}>
            Content hidden to prevent screen recording/screenshots.<br/>
            Please click here to resume.
          </div>
        )}

        {/* Video Player */}
        <video 
          ref={videoRef}
          src="https://www.w3schools.com/html/mov_bbb.mp4" 
          width="100%" 
          controls 
          controlsList="nodownload nofullscreen" 
          disablePictureInPicture
          onContextMenu={handleContextMenu}
          style={{ display: isFocused ? 'block' : 'none' }}
        />
      </div>

      {/* Add Bookmark Section */}
      <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Enter bookmark name (optional)" 
          value={bookmarkName}
          onChange={(e) => setBookmarkName(e.target.value)}
          style={{ flex: 1, padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button 
          onClick={handleAddBookmark}
          style={{ padding: '10px 20px', fontSize: '16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Add Bookmark
        </button>
      </div>

      {/* Bookmarks List Section */}
      <div style={{ marginTop: '30px' }}>
        <h3>Your Bookmarks</h3>
        {bookmarks.length === 0 ? (
          <p>No bookmarks yet. Play the video and add some!</p>
        ) : (
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {bookmarks.map((bookmark) => (
              <li key={bookmark.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee', alignItems: 'center' }}>
                <span>
                  <strong>{bookmark.name}</strong> 
                  <span style={{ color: 'gray', marginLeft: '10px' }}>({Math.floor(bookmark.time)}s)</span>
                </span>
                <button 
                  onClick={() => playFromBookmark(bookmark.time)}
                  style={{ padding: '5px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Play from here
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;