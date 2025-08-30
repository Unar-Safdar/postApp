function submitPost(){
    const input = document.getElementById("postInput");
    const text = input.value.trim();
    if( text ===""){
        alert("Post cannot be empty");
        return;
    }
    const postDiv = document.createElement("div");
    postDiv.className = "post";

    const postText = document.createElement("p");
    postText.innerText = text;
    postText.className = "post-text";

    const actionDiv = document.createElement("div");
    actionDiv.className = "actions";
     
    const editBtn = document.createElement("button");
    editBtn.innerHTML = "Edit";
    editBtn.onclick = ()=>{
        editPost(postDiv, postText);

    }

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.onclick = ()=>{
        deletePost(postDiv);
    }

    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(deleteBtn);

    postDiv.appendChild(postText);
    postDiv.appendChild(actionDiv);

    const postsContainer = document.getElementById("postsContainer");
    postsContainer.prepend(postDiv);
    input.value = "";


    function editPost(postDiv, postText){
        const newText = prompt("Edit your post:", postText.innerText);
        if(newText !== null && newText.trim() !== ""){
            postText.innerText = newText.trim();
        }
    }

    function deletePost(postDiv){
        if(confirm("Are you sure you want to delete this post?")){
            postDiv.remove();
        }
    }



}