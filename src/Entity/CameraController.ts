import { PerspectiveCamera, Vector3 } from "three";
import type SpaceShip from "./SpaceShip";

export default class CameraController{
    private readonly offset : Vector3 = new Vector3(0, 40, -100);
    constructor( private readonly camera : PerspectiveCamera, private readonly spaceship : SpaceShip ){

    }

    public update() : void {
        if ( !this.spaceship.model ) return;

        const roateteOffset = this.offset.clone().applyQuaternion(this.spaceship.model.quaternion);
        const desiredPosition = this.spaceship.model.position.clone().add(roateteOffset);

        this.camera.position.lerp(desiredPosition, 0.06);

        this.camera.lookAt(this.spaceship.model.position);

    }
}