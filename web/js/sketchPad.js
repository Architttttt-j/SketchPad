// creating a canvas 
class SketchPad {
    constructor(container , size = 400){
        this.canvas = document.createElement("canvas");
        this.canvas.widht = size ;
        this.canvas.height = size ;
        this.canvas.style = `
                background-color : white ;
                box-shadow : 0px 0px 10px 2px black ;
        `;
        container.appendChild(this.canvas);
        const lineBreak = document.createElement("br")
        container.appendChild(lineBreak)

        this.undoBtn = document.createElement("button")
        this.undoBtn.innerHTML = "UNDO"
        container.appendChild(this.undoBtn)

        this.ctx = this.canvas.getContext("2d")
        this.reset()
        this.#addEventListeners();

    }

    reset(){
        this.paths = []
        this.isDrawing = false
        this.#redraw()
    }

    // method to get mouse 
    #getMouse = (evt) => {
            const rect = this.canvas.getBoundingClientRect()
            return [
                Math.round(evt.clientX-rect.left) ,
                Math.round(evt.clientY-rect.top)
            ];
        }

    // drawing 
    #redraw(){
        this.ctx.clearRect(0,0,
            this.canvas.width, this.canvas.height
        );
        draw.paths(this.ctx , this.paths);
        if(this.paths.length > 0 ){
            this.undoBtn.disabled = false 
        } else {
            this.undoBtn.disabled = true
        }
    }

    // adding mouse click event listener
    #addEventListeners(){
        this.canvas.onmousedown = (evt)=> {
            const rect = this.canvas.getBoundingClientRect()
            const mouse = [
                Math.round(evt.clientX-rect.left) ,
                Math.round(evt.clientY-rect.top)
            ];

            this.paths.push([mouse]);
            this.isDrawing = true ;
        }

        this.canvas.onmousemove = (evt)=> {
            if(this.isDrawing){
            const mouse = this.#getMouse(evt)
            const lastPath = this.paths[this.paths.length - 1]
            lastPath.push(mouse);
            this.#redraw(); 
            }
        }

        this.canvas.onmouseup = () => {
            this.isDrawing = false 
        }

        this.undoBtn.onclick = ()=>{
            this.paths.pop();
            this.#redraw();
        }

        
    }

}