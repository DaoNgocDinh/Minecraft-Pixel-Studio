import { Color } from "../color/Color";

export class PixelImage {

    constructor(
        public readonly width: number,
        public readonly height: number,
        private readonly pixels: Color[][]
    ) {}

    public getPixel(x: number, y: number): Color {
        return this.pixels[y][x];
    }

    public setPixel(x: number, y: number, color: Color): void {
        this.pixels[y][x] = color;
    }

}