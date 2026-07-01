import { loadImage } from "../features/image/loadImage";

export class Application {

    public async start(): Promise<void> {

        const image = await loadImage("input/test.png");

        console.log("Width :", image.width);
        console.log("Height:", image.height);

        console.log(
            image.getPixel(0, 0).toHex()
        );

    }

}