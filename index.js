
let heading=document.createElement("h1");
heading.textContent="JENNIE";
heading.classList="head";
heading.style.color="red";
heading.style.fontSize="50px";
heading.style.textAlign="left";
heading.style.fontFamily="Georgia,serif";
heading.style.textShadow="5px 5px 5px black";
document.body.appendChild(heading);



/* Body Setting of this page */ 
document.documentElement.style.margin="0";
document.documentElement.style.padding="0";
document.body.style.margin="0";
document.body.style.padding="0";
document.body.style.height="100vh";
document.body.style.backgroundImage="url('kl.jpg')";
document.body.style.backgroundPosition="center";
document.body.style.backgroundSize="cover";
document.body.style.backgroundRepeat="no-repeat";

/*div about Jennie*/ 
const box=document.createElement("div");
box.style.height="300px";
box.style.width="50%";
box.style.position="absolute";
box.style.top="30px";
box.style.right="70px";
/*pera in div for Jennie*/ 
let pera=document.createElement("p");
pera.textContent="Jennie Kim, professionally known as Jennie, is a South Korean singer, rapper, songwriter, and actress.Born January 16, 1996, in Seongnam, Gyeonggi, South Korea.";
pera.style.position="absolute";
pera.style.top="10px";
pera.style.right="10px";
pera.style.textAlign="right";
pera.style.fontFamily="Georgia,serif";
pera.style.color="red";
pera.style.textShadow="2px 2px 2px black";
pera.style.width="400px";
pera.style.fontSize="30px";
pera.style.fontFamily="Arial,Verdana,Georgia,Times New Roman,Trebuchet MS,Courier New,Lucida Console"
 box.appendChild(pera);
 document.body.appendChild(box);

const im= document.createElement("img");
im.src="like.jpg";
im.style,height="auto";
im.style.width="340px";
im.style.position="absolute";
im.style.bottom="20px";
im.style.right="70px";
im.alt="Like Jennei";
im.style.border="2px solid black";
im.style.borderRadius="20px";
document.body.appendChild(im);
 let position = 0;

 let topPos = 0;

    const intervalId = setInterval(() => {
      topPos += 5;
      im.style.top = topPos + "px";

      // Stop at bottom of screen
      const imageHeight = im.offsetHeight;
      const screenHeight = window.innerHeight;

      if (topPos + imageHeight >= screenHeight) {
        clearInterval(intervalId); // Stop the movement
        console.log("Image reached the bottom!");
      }
    }, 30);

