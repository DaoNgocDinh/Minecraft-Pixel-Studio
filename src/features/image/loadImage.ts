import sharp from "sharp";

import { Color } from "../../core/color/Color";
import { PixelImage } from "../../core/image/PixelImage";

export async function loadImage(path: string): Promise<PixelImage> {

    const { data, info } = await sharp(path)
        .raw()
        .toBuffer({ resolveWithObject: true });

    const pixels: Color[][] = [];

    for (let y = 0; y < info.height; y++) {

        const row: Color[] = [];

        for (let x = 0; x < info.width; x++) {

            const index = (y * info.width + x) * info.channels;

            row.push(
                new Color(
                    data[index],
                    data[index + 1],
                    data[index + 2],
                    info.channels === 4 ? data[index + 3] : 255
                )
            );

        }

        pixels.push(row);

    }

    return new PixelImage(
        info.width,
        info.height,
        pixels
    );

}