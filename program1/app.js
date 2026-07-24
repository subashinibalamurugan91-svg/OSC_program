let images =[
    "./assets/image1.avif",
    "./assets/image 2.avif",
    "./assets/image3.jpg",
    "./assets/image4.webp"
];
let index=0;
let slide = document.getElementById('slide_show');

let changeImage = () =>{
    index++;
    if(index >=images.length)
    {
        index=0;
 }
 slide.src=images[index];
}
setInterval(changeImage,2000);