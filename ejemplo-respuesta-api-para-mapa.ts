import type { DataDashboardResponse } from "../types/mapvigia-types";
const fotobase64 = ""
 
export const APIDataResponseSimulation: DataDashboardResponse = {
  community_node: {
    name: "lincon-monterrey",
    node_id: "ABCD123"
  },
  escenarioMaps: {
    defaultCenter: {
      lat: 25.711153,
      lng: -100.355208
    }
  },
  users: [
    {
      user: {
        user_id: "1000",
        nombre: "USER1000",
        telefono: "18123456789",
        comentarios: "comentarios 1000",
        coord: {
          lat: 25.711153,
          lng: -100.355208 
        },
        direccion: "Ixtapa 3824-3802, Industrial Hab Abraham Lincoln, Monterrey, N.L., México",
        foto: fotobase64,
        enabled: true
      },
      devices_in: [
        {
          device_type: "botón pánico",
          device_id: "DEVICE1001",
          enabled: true,
          reachable: true,
          last_pressed: "2025-08-19T20:20:23.144Z",
          alerta_detalle: null
        }
      ]
    },
    {
      user: {
        user_id: "2000",
        nombre: "USER2000",
        telefono: "18100456789",
        comentarios: "comentarios 2000",
        coord: {
          lat: 25.711005440157866, 
          lng: -100.35211129234172 
        },
        direccion: "Cd. del Maíz 429, Mitras Nte., 64320 Monterrey, N.L., México",
        foto: fotobase64,
        enabled: true
      },
      devices_in: [
        {
          device_type: "botón pánico",
          device_id: "DEVICE2001",
          enabled: true,
          reachable: true,
          last_pressed: "2025-08-19T05:20:23.144Z",
          alerta_detalle: "botón de pánico activo | posible robo en proceso",
        },
        {
          device_type: "whatsapp",
          device_id: "DEVICE2002",
          enabled: true,
          reachable: true,
          last_pressed: "2025-01-05T05:20:23.144Z",
          alerta_detalle: null
        },


      ]
    },
    {
      user: {
        user_id: "4100",
        nombre: "USER4100",
        telefono: "18100450089",
        comentarios: "comentarios 4100",
        coord: {
          lat: 25.71284417659986,  
          lng: -100.35848433855087 
        },
        direccion: "Tuxtla 4015, Lincoln Unidad Residencial, 64310 Monterrey, N.L., México",
        foto: fotobase64,
        enabled: true
      },
      devices_in: [
        {
          device_type: "botón pánico",
          device_id: "DEVICE4101",
          enabled: true,
          reachable: true,
          last_pressed: "2025-07-28T17:40:23.144Z",
          alerta_detalle: null,
        },


      ]
    },
    {
      user: {
        user_id: "8100",
        nombre: "USER8100",
        telefono: "18100450089",
        comentarios: "comentarios 8100",
        coord: {
          lat: 25.7100640088934,  
          lng: -100.34841329665117 
        },
        direccion: "S. Felipe 400, Mitras Nte., 64320 Monterrey, N.L., México",
        foto: fotobase64,
        enabled: true
      },
      devices_in: [
        {
          device_type: "botón pánico",
          device_id: "DEVICE8101",
          enabled: true,
          reachable: true,
          last_pressed: "2025-07-28T17:40:23.144Z",
          alerta_detalle: null,
        },
      ]
    },
    {
      user: {
        user_id: "9200",
        nombre: "USER9200",
        telefono: "19200451089",
        comentarios: "comentarios 9200",
        coord: {
          lat: 25.711731574775158,  
          lng: -100.34901178654555
        },
        direccion: "Comitán 417, Mitras Nte., 64320 Monterrey, N.L., México",
        foto: fotobase64,
        enabled: true
      },
      devices_in: [
        {
          device_type: "botón pánico",
          device_id: "DEVICE9201",
          enabled: true,
          reachable: true,
          last_pressed: "2025-07-28T17:40:23.144Z",
          alerta_detalle: null,
        },
        {
          device_type: "teléfono",
          device_id: "DEVICE7202",
          enabled: true,
          reachable: true,
          last_pressed: "2025-07-28T17:40:23.144Z",
          alerta_detalle: null,
        },
      ]
    },
    {
      user: {
        user_id: "9100",
        nombre: "USER9100",
        telefono: "19100451089",
        comentarios: "comentarios 9100",
        coord: {
          lat: 25.711714275401743,  
          lng: -100.3494102297044 
        },
        direccion: "Comitán 427, Mitras Nte., 64320 Monterrey, N.L., México",
        foto: fotobase64,
        enabled: true
      },
      devices_in: [
        {
          device_type: "botón pánico",
          device_id: "DEVICE9101",
          enabled: true,
          reachable: true,
          last_pressed: "2025-08-04T17:40:23.144Z",
          alerta_detalle: null,
        },
      ]
    },
    {
      user: {
        user_id: "7200",
        nombre: "USER7200",
        telefono: "18100450099",
        comentarios: "comentarios 7200",
        coord: {
          lat: 25.712128199296178,  
          lng: -100.36262279105925 
        },
        direccion: "Av. Revolución, Burócratas del Estado, 64380 Monterrey, N.L., México",
        foto: fotobase64,
        enabled: true
      },
      devices_in: [
        {
          device_type: "botón pánico",
          device_id: "DEVICE7201",
          enabled: true,
          reachable: true,
          last_pressed: "2025-08-05T17:40:23.144Z",
          alerta_detalle: null,
        },
        {
          device_type: "teléfono",
          device_id: "DEVICE7202",
          enabled: true,
          reachable: true,
          last_pressed: "2025-08-20T17:40:23.144Z",
          alerta_detalle: null,
        },
        {
          device_type: "whatsapp",
          device_id: "DEVICE7203",
          enabled: true,
          reachable: true,
          last_pressed: "2025-07-28T17:40:23.144Z",
          alerta_detalle: null,
        },
      ]
    },
  ],
  devices_out: [
    {
      device_type: "bocina legacy",
      device_id: "DEVICE1000OUT",
      enabled: true,
      reachable: false,
      lat: 25.709974915157492,  
      lng: -100.36224665379046,
    },
    {
      device_type: "bocina zigbee",
      device_id: "DEVICE2000OUT",
      enabled: true,
      reachable: true,
      lat: 25.70979916320916, 
      lng: -100.35533924918762,
    },
    {
      device_type: "bocina zigbee",
      device_id: "DEVICE2100OUT",
      enabled: true,
      reachable: true,
      lat: 25.712656403028685, 
      lng: -100.35326978066723,
    },
    {
      device_type: "cámara",
      device_id: "DEVICE3000OUT",
      enabled: true,
      reachable: true,
      lat: 25.711450537239884,  
      lng: -100.36000954795429,
    },
    {
      device_type: "cámara",
      device_id: "DEVICE4000OUT",
      enabled: true,
      reachable: true,
      lat: 25.71282483447194,  
      lng: -100.3576536900508,
    },
    {
      device_type: "cámara",
      device_id: "DEVICE5000OUT",
      enabled: true,
      reachable: true,
      lat: 25.709753830970534,   
      lng: -100.35224741097737,
    },
    {
      device_type: "bocina legacy",
      device_id: "DEVICE6000OUT",
      enabled: true,
      reachable: true,
      lat: 25.711166722144696,  
      lng: -100.35101574953481,
    },
    
  ]
}