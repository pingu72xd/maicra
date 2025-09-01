var canvas = new fabric.Canvas('myCanvas');

var block_image_width = 30;
var block_image_height = 30;

player_x = 10;
player_y = 10;

var player_objet =  '';

function player_update() {

    fabric.Image.firomURL("player.png", function(img){
        player_object = Img;
        player_object.scaleToWidth(150);
        player_object.scaleToHeight(140);

        player_object.set({
            top: player_y,
            left: player_x

        });

        canvas.add(player_objet)
    })

}
function new_image(get_image)
{
    fabric.Image.formURL(get_image, function(Img){
        block_image_objet = Img;

        block_image_objet.scaleToWidth(block_image_width);
        block_image_objet.scaleToHeight(block_image_heigth);

        block_image_object.set(
            {

                top: player-y,
                left: player-x
            });


    canvas.add(block_image_objet);
    });
}
window.addEventListener("keydown", my_keydown);

function my_keydown(e)
    {
        keyPressed = e.keyCode;
        console.log(keyPressed)

if(e.shiftKey == true && keyPressed == '80')
{
    
    console.log("Se presiono la p y shift al mismo tiempo")
    block_image_width = block_image_width + 10;
    block_image_height = block_image_height + 10;
    document.getElementById("current-width").innerHTML = block_image_width;
    document.getElementById("current-heigth").innerHTML = block_image_height;


}
if(e.shiftKey == true && keyPressed == '77')
    {
console.log("Se presiono la M y shift al mismo tiempo");
block_image_width = block_image_width + 10;
block_image_height = block_image_height + 10;
document.getElementById("current-width").innerHTML = block_image_width;
document.getElementById("current-heigth").innerHTML = block_image_height;
    }
    }