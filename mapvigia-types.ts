// reference vector to create types and filters
// ***  they are constant fixed, the plan is they are being the excact same string as in the DB ***
export const DEVICE_IN_TYPES = [
  "botón pánico",
  "teléfono",
  "whatsapp",
] as const;

// reference vector to create types and filters
// ***  they are constant fixed, the plan is they are being the excact same string as in the DB ***
export const DEVICE_OUTPUT_TYPES = [
  "bocina legacy",
  "bocina zigbee",
  "cámara"
] as const;

export const DEVICE_ALERT = [
  "alerta"
] as const;

export const ALL_DEVICES_TYPES = [
  ...DEVICE_ALERT,
  ...DEVICE_IN_TYPES,
  ...DEVICE_OUTPUT_TYPES,
] as const;

// derivative types from const
export type DeviceInType = typeof DEVICE_IN_TYPES[number];
export type DeviceOuputType = typeof DEVICE_OUTPUT_TYPES[number];
export type AlertIndicatorType = typeof DEVICE_ALERT[number];

// Union both devices types
export type AllDevicesTypes = DeviceInType | DeviceOuputType | AlertIndicatorType; 

export type DataUser = {
  user_id: string
  nombre: string
  telefono: string
  comentarios: string
  coord: {
    lat: number
    lng: number
  }
  direccion: string
  foto: string // "TODO: base_64" <-
  enabled: boolean
}

export type Alarm = {
  alarm_id: string
  alarm_name: string
  comentarios: string
}

export type DeviceInputScheme = {
  device_type: DeviceInType
  device_id: string
  
  enabled: boolean
  reachable: boolean

  // TODO: AÑADIR 👇 en el SQL SQUEMA
  //  formato de tiempo ISO 8601:    2025-07-28T02:20:23.144Z
  last_pressed: string
  
  // PROPUESTO: type mostrar mensaje de Alerta 👇 tanto clickando icono como en notificaciones
  alerta_detalle: Alarm["comentarios"] | null
}

export type DeviceOuputScheme = {
  device_type: DeviceOuputType
  device_id: string

  // user_id: string // 👈 AÑADIR dada reuion del 20 de Ago 2025

  // TODO: AÑADIR 👇 lat y lng en el SQL SQUEMA en los outputDevices
  lat: number
  lng: number

  enabled: boolean
  reachable: boolean
}

export interface DataDashboardResponse {
  community_node : {
    node_id: string
    name: string
  },
  escenarioMaps: {
    defaultCenter: { // EL CENTRO DEL NODO COMUNITARIO LO CALCULA EL BACKEND | EL ZOOM, LO CALCULA EL FRONT
      lat: number
      lng: number
    }
  },
  users: Array<{
      user: DataUser, // 👈 Usuario asociado al dispositivo, definido en linea 35
      devices_in : DeviceInputScheme[]
    }>,

  devices_out: DeviceOuputScheme[]
}