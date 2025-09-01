import { Scene, PerspectiveCamera, WebGLRenderer, AmbientLight, DirectionalLight } from "three";
import SpaceShip from "./SpaceShip";
import InputController from "./InputController";
import StarField from "./StarField";
import CameraController from "./CameraController";

export default class App{

    private readonly canvas = document.getElementById("canvas") as HTMLCanvasElement;
    private readonly scene = new Scene();
    private readonly render = new WebGLRenderer({ canvas: this.canvas, antialias: true});
    private readonly camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    private readonly inputController = new InputController();
    private readonly spaceShip = new SpaceShip(this.scene, this.inputController, 0.2);
    private readonly cameraController = new CameraController( this.camera, this.spaceShip );

    constructor(){
        this.config();
        this.createLights();   
        this.createInstances();

        this.animate();
    }

    protected config() : void{
        this.render.setSize(window.innerWidth, window.innerHeight);
        //. Mover camara
        this.camera.position.set(0, 40, -100);
        //. Apuntar camara
        this.camera.lookAt(0, 0, 0);
        this.scene.add(this.camera);
    }

    protected createInstances() : void {
        this.spaceShip.loadModel();
        new StarField(this.scene);
    }
    
    protected createLights() : void {
         //. Iluminacion ambiente
        const ambientLight = new AmbientLight(0xffffff, 0.5)
        this.scene.add(ambientLight);
        //. Apuntar iluminacion
        const directionalLith = new DirectionalLight(0xffffff, 1);
        this.scene.add(directionalLith);
    }

    protected animate() : void {
        this.render.render(this.scene,this.camera)
        this.spaceShip.update();
        this.cameraController.update();
        requestAnimationFrame(this.animate.bind(this))

    }
};