const likeBtn = document.createElement('button');


likeBtn.innerHTML = 'Like';
likeBtn.style.padding = '12px 24px';
likeBtn.style.fontSize = '18px';
likeBtn.style.cursor = 'pointer';
likeBtn.style.border = '2px solid #ff4b2b';
likeBtn.style.borderRadius = '30px';
likeBtn.style.backgroundColor = 'white';
likeBtn.style.color = '#ff4b2b';
likeBtn.style.fontWeight = 'bold';
likeBtn.style.transition = '0.3s';


document.body.appendChild(likeBtn);


likeBtn.addEventListener('click', function() {
    const message = "Post liked! ";

    alert(message);

    
    console.log("Status: " + message);

    
});