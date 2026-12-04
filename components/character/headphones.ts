import * as THREE from "three";

/** Over-ear headphones fitted around the procedural head, without hiding the hair. */
export function createHeadphones() {
  const group = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: "#353b36", roughness: .38, metalness: .25 });
  const cushion = new THREE.MeshStandardMaterial({ color: "#141815", roughness: .95 });
  const metal = new THREE.MeshStandardMaterial({ color: "#b9c3ad", roughness: .3, metalness: .65 });
  const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.57, -.12, -.12), new THREE.Vector3(-1.61, .85, -.14),
    new THREE.Vector3(-1.02, 1.58, -.2), new THREE.Vector3(0, 1.82, -.22),
    new THREE.Vector3(1.02, 1.58, -.2), new THREE.Vector3(1.61, .85, -.14),
    new THREE.Vector3(1.57, -.12, -.12),
  ]);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(path, 64, .105, 10, false), shell));
  for (const side of [-1, 1]) {
    const cup = new THREE.Group(); cup.position.set(side * 1.53, -.13, -.08); cup.rotation.z = side * -.08;
    const pad = new THREE.Mesh(new THREE.CapsuleGeometry(.28, .35, 6, 20), cushion); pad.scale.set(.6, 1, 1.12);
    const housing = new THREE.Mesh(new THREE.CapsuleGeometry(.28, .35, 6, 20), shell); housing.scale.set(.6, 1, 1.12); housing.position.x = side * .17;
    const plate = new THREE.Mesh(new THREE.CapsuleGeometry(.23, .28, 6, 20), metal); plate.scale.set(.25, 1, 1.1); plate.position.x = side * .34;
    const hinge = new THREE.Mesh(new THREE.BoxGeometry(.13, .34, .12), metal); hinge.position.set(side * .18, .45, -.09);
    cup.add(pad, housing, plate, hinge); group.add(cup);
  }
  return group;
}
