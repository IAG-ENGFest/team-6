#!/bin/bash
# Generate silent MP3 files using ffmpeg if available
if command -v ffmpeg &> /dev/null; then
    echo "Generating silent MP3 files..."
    ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 0.5 -q:a 9 -acodec libmp3lame correct.mp3 -y 2>/dev/null
    ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 0.5 -q:a 9 -acodec libmp3lame wrong.mp3 -y 2>/dev/null
    ffmpeg -f lavfi -i anullsrc=r=44100:cl=mono -t 1.0 -q:a 9 -acodec libmp3lame gameover.mp3 -y 2>/dev/null
    echo "Silent MP3 files created!"
else
    echo "ffmpeg not found. Please add MP3 sound files manually."
    echo "Creating empty placeholder files..."
    touch correct.mp3 wrong.mp3 gameover.mp3
fi
