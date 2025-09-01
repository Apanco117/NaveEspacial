import type { Object3D, Scene } from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js"
import { type GLTF } from "three/examples/jsm/Addons.js"
import type InputController from "./InputController";


export default class SpaceShip{

    public readonly gltfLoader = new GLTFLoader();
    public declare model : Object3D;
    protected readonly speed = 1;
    protected readonly rotationSpeed = 0.03;

    constructor( private scene : Scene, private readonly inputController : InputController, private readonly scale : number ){

    }

    public loadModel() : void {
         //. Cargar modelo
        this.gltfLoader.load("/nave.glb", ( gltf : GLTF ) => {
            this.model = gltf.scene;
            this.model.scale.set(0.2, 0.2, 0.2);
            this.scene.add(this.model)
            console.log("Se cargo en escena");
        } );
    }

    public update() : void {
        if ( !this.model ) return;
        this.model.translateZ( this.speed );

        if ( this.inputController.isPressed("KeyQ") ){
            this.model.rotateZ( -this.rotationSpeed );
        }

        if ( this.inputController.isPressed("KeyE") ){
            this.model.rotateZ( this.rotationSpeed );
        }

        if ( this.inputController.isPressed("KeyW") || this.inputController.isPressed("ArrowUp") ){
            this.model.rotateX( -this.rotationSpeed );
        }

        
        if ( this.inputController.isPressed("KeyS") || this.inputController.isPressed("ArrowDown") ){
            this.model.rotateX( this.rotationSpeed );
        }

        if ( this.inputController.isPressed("KeyA") || this.inputController.isPressed("ArrowLeft") ){
            this.model.rotateY( this.rotationSpeed );
        }

        if ( this.inputController.isPressed("KeyD") || this.inputController.isPressed("ArrowRight") ){
            this.model.rotateY( -this.rotationSpeed );
        }

    }

}