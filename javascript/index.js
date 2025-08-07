// Replace with your YouTube Data API key and the channel ID
const API_KEY = 'AIzaSyDWbXGZ9E8f__7PRo0LcuoyTabux88vQdc';
const CHANNEL_ID = 'UCbxb2fqe9oNgglAoYqsYOtQ';

// Function to fetch videos from the channel
async function fetchVideos() {
    const response = await fetch(`https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=50`);
    const data = await response.json();
    return data.items;
}

// Function to open a random video
async function openRandomVideo() {
    const videos = await fetchVideos();
    if (videos.length > 0) {
        const randomIndex = Math.floor(Math.random() * videos.length);
        const videoId = videos[randomIndex].id.videoId;
        window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
    } else {
        console.log('No videos found for this channel.');
    }
}

// Call the function to open a random video
openRandomVideo();
