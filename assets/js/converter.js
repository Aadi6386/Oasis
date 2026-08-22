/**
 * Unit converter — plain data + pure functions, no DOM.
 * Every category besides temperature uses a linear "units per base" table.
 */

export const CATEGORIES = Object.freeze({
    length: {
        label: "Length",
        base: "meter",
        units: {
            millimeter: { label: "Millimeter (mm)", perBase: 1000 },
            centimeter: { label: "Centimeter (cm)", perBase: 100 },
            meter: { label: "Meter (m)", perBase: 1 },
            kilometer: { label: "Kilometer (km)", perBase: 0.001 },
            inch: { label: "Inch (in)", perBase: 39.3700787 },
            foot: { label: "Foot (ft)", perBase: 3.2808399 },
            yard: { label: "Yard (yd)", perBase: 1.0936133 },
            mile: { label: "Mile (mi)", perBase: 0.0006213712 },
        },
    },
    weight: {
        label: "Weight",
        base: "kilogram",
        units: {
            milligram: { label: "Milligram (mg)", perBase: 1000000 },
            gram: { label: "Gram (g)", perBase: 1000 },
            kilogram: { label: "Kilogram (kg)", perBase: 1 },
            tonne: { label: "Tonne (t)", perBase: 0.001 },
            ounce: { label: "Ounce (oz)", perBase: 35.2739619 },
            pound: { label: "Pound (lb)", perBase: 2.2046226 },
        },
    },
    temperature: {
        label: "Temperature",
        base: "celsius",
        units: {
            celsius: { label: "Celsius (°C)" },
            fahrenheit: { label: "Fahrenheit (°F)" },
            kelvin: { label: "Kelvin (K)" },
        },
    },
    data: {
        label: "Data Storage",
        base: "byte",
        units: {
            bit: { label: "Bit (b)", perBase: 8 },
            byte: { label: "Byte (B)", perBase: 1 },
            kilobyte: { label: "Kilobyte (KB)", perBase: 1 / 1024 },
            megabyte: { label: "Megabyte (MB)", perBase: 1 / 1024 ** 2 },
            gigabyte: { label: "Gigabyte (GB)", perBase: 1 / 1024 ** 3 },
        },
    },
    time: {
        label: "Time",
        base: "second",
        units: {
            second: { label: "Second (s)", perBase: 1 },
            minute: { label: "Minute (min)", perBase: 1 / 60 },
            hour: { label: "Hour (hr)", perBase: 1 / 3600 },
            day: { label: "Day", perBase: 1 / 86400 },
        },
    },
});

function toCelsius(value, unit) {
    if (unit === "celsius") return value;
    if (unit === "fahrenheit") return ((value - 32) * 5) / 9;
    if (unit === "kelvin") return value - 273.15;
    throw new Error(`Unknown temperature unit "${unit}"`);
}

function fromCelsius(value, unit) {
    if (unit === "celsius") return value;
    if (unit === "fahrenheit") return (value * 9) / 5 + 32;
    if (unit === "kelvin") return value + 273.15;
    throw new Error(`Unknown temperature unit "${unit}"`);
}

/** Convert `value` from `fromUnit` to `toUnit` within `categoryKey`. */
export function convert(categoryKey, fromUnit, toUnit, value) {
    const category = CATEGORIES[categoryKey];
    if (!category) throw new Error(`Unknown category "${categoryKey}"`);
    if (!Number.isFinite(value)) throw new Error("Invalid value");

    if (categoryKey === "temperature") {
        return fromCelsius(toCelsius(value, fromUnit), toUnit);
    }

    const from = category.units[fromUnit];
    const to = category.units[toUnit];
    if (!from || !to) throw new Error("Unknown unit");
    const baseValue = value / from.perBase;
    return baseValue * to.perBase;
}
