"use strict";
const button = document.getElementById('button');
const nickname = document.getElementById('nickname');
const artist = document.getElementById('artist');
const song = document.getElementById('song');
const album = document.getElementById('album');
const platform = document.getElementById('platform');
const genre = document.getElementById('genre');
const image = document.getElementById('image');
const nicknameInput = document.getElementById('nickname-input');
const artistInput = document.getElementById('artist-input');
const songInput = document.getElementById('song-input');
const albumInput = document.getElementById('album-input');
const platformInput = document.getElementById('platform-input');
const genreInput = document.getElementById('genre-input');
button?.addEventListener('click', function buttonClick(event) {
    event.preventDefault();
    song.textContent = document.getElementById('song-input').value;
    artist.textContent = document.getElementById('artist-input').value;
    nickname.textContent = document.getElementById('nickname-input').value;
    album.textContent = document.getElementById('album-input').value;
    platform.textContent = document.getElementById('platform-input').value;
    // ----------- img -------------
    const imageInput = document.getElementById('image-input');
    let currentObjectUrl = null;
    const file = imageInput?.files?.[0];
    if (file && image) {
        if (currentObjectUrl) {
            URL.revokeObjectURL(currentObjectUrl);
        }
        currentObjectUrl = URL.createObjectURL(file);
        image.src = currentObjectUrl;
    }
    // -------------input[checked]--------------
    const checkedGenreInput = document.querySelector('input[name="genre"]:checked');
    if (checkedGenreInput) {
        genre.textContent = checkedGenreInput.value;
    }
});
