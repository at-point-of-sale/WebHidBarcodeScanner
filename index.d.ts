export interface ScannerOptions {
    allowedSymbologies?: readonly string[];
}

export interface DeviceInfo {
    vendorId: number;
    productId: number;
    productName: string;
}

export interface Barcode {
    value: string;
    bytes: Uint8Array[];
    aim?: string;
    symbology?: string;
    data?: {
        gtin?: string;
        elements?: Array<{ ai: string; label: string; value: string }>;
    };
}

export default class WebHIDBarcodeScanner {
    constructor(options?: ScannerOptions);
    connect(): Promise<void>;
    reconnect(previousDevice: Pick<DeviceInfo, 'vendorId' | 'productId'>): Promise<void>;
    disconnect(): Promise<void>;

    addEventListener(event: 'connected', listener: (device: DeviceInfo & { type: 'hid' }) => void): void;
    addEventListener(event: 'disconnected', listener: () => void): void;
    addEventListener(event: 'unsupported', listener: (event: { devices: DeviceInfo[] }) => void): void;
    addEventListener(event: 'barcode', listener: (barcode: Barcode) => void): void;
}
