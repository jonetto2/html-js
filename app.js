document.querySelectorAll(".inventory").forEach(btn => {
    btn.addEventListener("click", () => {
        const img = document.createElement("img");
        img.src = "./inventory.png.png"; 
        img.style.width = "200px";
        img.style.height = '200px'
        document.body.appendChild(img);
        

});
});


 document.querySelectorAll(".inventory2").forEach(btn => {
    btn.addEventListener("click", () => {
         const img = document.createElement("img");
         img.src = "./inventory2.png.png"; 
         img.style.width = "200px";
         img.style.height = '200px'
         document.body.appendChild(img);
     });
 });

 document.querySelectorAll(".rust").forEach(btn => {
     btn.addEventListener("click", () => {
         const img = document.createElement("img");
         img.src = "./rust.png.png"; 
         img.style.width = "200px";
         img.style.height = '200px'
         document.body.appendChild(img);
     });
 });

 document.querySelectorAll(".map").forEach(btn => {
     btn.addEventListener("click", () => {
         const img = document.createElement("img");
        img.src = "./map.png.png"; 
         img.style.width = "200px";
       img.style.height = '200px'
       document.body.appendChild(img);
     });
 });


 document.querySelectorAll(".стих").forEach(btn => {
     btn.addEventListener("click", () => {
         const img = document.createElement("img");
         img.src = "./song.png.png"; 
         img.style.width = "200px";
         img.style.height = '200px'
         document.body.appendChild(img);
     });
 });