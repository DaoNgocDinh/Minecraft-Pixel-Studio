export class Color {
    constructor(
        public readonly r: number,
        public readonly g: number,
        public readonly b: number,
        public readonly a: number = 255
    ) {}

    public toHex(): string {
        const toHex = (value: number) =>
            value.toString(16).padStart(2, "0");

        return `#${toHex(this.r)}${toHex(this.g)}${toHex(this.b)}`.toUpperCase();
    }

    public equals(other: Color): boolean {
        return (
            this.r === other.r &&
            this.g === other.g &&
            this.b === other.b &&
            this.a === other.a
        );
    }
}