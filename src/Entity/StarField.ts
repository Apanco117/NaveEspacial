import { BufferGeometry, Float32BufferAttribute, Points, PointsMaterial, type Scene } from "three";

export default class StarField{
    private declare starfield : Points;
    private readonly scene : Scene;
    private readonly starQty : number;
    private readonly range : number;

    constructor( scene : Scene, statQt : number = 40000, range : number = 3000 ){
        this.scene = scene;
        this.starQty = statQt; 
        this.range = range;
        this.createStarField();
    }

    protected createStarField () : void {
        const positions = new Float32Array(this.starQty * 3);
        for ( let i = 0; i < this.starQty; i++ ){
            positions[ i * 3 ] = Math.random() * this.range - this.range / 2;
            positions[ i * 3 + 1 ] = Math.random() * this.range - this.range / 2;
            positions[ i * 3 + 2 ] = Math.random() * this.range - this.range / 2;
        }
        
        const geometry = new BufferGeometry();
        geometry.setAttribute("position", new Float32BufferAttribute(positions, 3))
        const material = new PointsMaterial({
            color: 0xcccccc,
            size: 1,
            transparent: true,
            opacity: 0.7,
            depthTest: true
        })

        this.starfield = new Points(geometry, material)
        this.scene.add ( this.starfield );

    } 
}