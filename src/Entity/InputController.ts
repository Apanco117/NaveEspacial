export default class InputController{
    protected readonly keys : { [ key : string ] : boolean } = { }

    constructor(){
        this.listenEvents();
    }

    public isPressed ( keyCode : string  ) : boolean {
        return !!this.keys[keyCode]
    } 
    
    public onKeyDown ( event : KeyboardEvent ) : void {
        this.keys[event.code] = true;
        console.log(this.keys)
    }

    public onKeyUp ( event : KeyboardEvent ) : void {
        this.keys[event.code] = false;
        console.log(this.keys)
    }

    private listenEvents(){
        window.addEventListener("keydown", this.onKeyDown.bind(this) )
        window.addEventListener("keyup", this.onKeyUp.bind(this) )

        const buttonKeyMap : { [key: string]: string }  = {
            'pitch-up': 'KeyW',
            'pitch-down': 'KeyS',
            'yaw-left': 'KeyA',
            'yaw-right': 'KeyD',
            'roll-left': 'KeyQ',
            'roll-right': 'KeyE',
        };

        // 3. Itera sobre el mapa para agregar listeners a cada botón
        for (const buttonId in buttonKeyMap) {
            const keyCode = buttonKeyMap[buttonId];
            const button = document.getElementById(buttonId);

            if (button) {
                // Eventos para cuando se PRESIONA el botón
                button.addEventListener('mousedown', () => this.keys[keyCode] = true);
                button.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    this.keys[keyCode] = true;
                });

                // Eventos para cuando se SUELTA el botón
                button.addEventListener('mouseup', () => this.keys[keyCode] = false);
                button.addEventListener('mouseleave', () => this.keys[keyCode] = false);
                button.addEventListener('touchend', () => this.keys[keyCode] = false);
            }
        }
    }

}