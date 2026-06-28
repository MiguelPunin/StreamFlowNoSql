// ============================================================
// PROYECTO INTEGRADOR - STREAMFLOW
// Fase 6: Implementación MongoDB / MongoDB Playground
// Base origen: StreamFlowDB MSSQL
// ============================================================

use('StreamFlowMongoDB');

// 1. Limpieza de la base NoSQL
db.usuarios.drop();
db.artistas.drop();
db.reproducciones.drop();
db.playlists.drop();
db.notificaciones.drop();

// 2. Creación de colecciones con validación básica
// Nota: MongoDB crea colecciones automáticamente, pero aquí se declaran para evidenciar el modelo.
db.createCollection('usuarios', {
  validator: { $jsonSchema: { bsonType: 'object', required: ['idUsuario','nombre','email','estado','tipoUsuario'], properties: {
    idUsuario: { bsonType: ['int','long','double'] }, nombre: { bsonType: 'string' }, email: { bsonType: 'string' },
    estado: { enum: ['Activo','Inactivo'] }, tipoUsuario: { enum: ['Free','Premium','Administrador','Artista','GestorContenido'] }
  }}}, validationLevel: 'moderate'
});
db.createCollection('artistas', {
  validator: { $jsonSchema: { bsonType: 'object', required: ['idArtista','nombreArtistico','pais','albumes'], properties: {
    idArtista: { bsonType: ['int','long','double'] }, nombreArtistico: { bsonType: 'string' }, pais: { bsonType: 'string' }, albumes: { bsonType: 'array' }
  }}}, validationLevel: 'moderate'
});
db.createCollection('reproducciones');
db.createCollection('playlists');
db.createCollection('notificaciones');

// 3. Inserción de datos iniciales desde JSON formateados
const usuarios = [
  {
    "nombre": "Bruno Moreno",
    "email": "bruno@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Premium",
    "idUsuario": 1,
    "suscripciones": [
      {
        "tipoPlan": "Premium Individual",
        "fechaInicio": "2026-04-01",
        "fechaVencimiento": "2026-05-01",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 1,
        "pagos": [
          {
            "monto": 5.99,
            "fechaPago": "2026-04-01",
            "metodoPago": "Tarjeta",
            "resultado": "Aprobado",
            "idPago": 1
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 1,
        "nombreArtistico": "Bad Bunny",
        "fechaSeguimiento": "GETDATE()"
      },
      {
        "idArtista": 4,
        "nombreArtistico": "Julio Jaramillo",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 1,
        "titulo": "Titi Me Pregunto",
        "fechaLike": "GETDATE()"
      },
      {
        "idCancion": 10,
        "titulo": "Nuestro Juramento",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Miguel Punin",
    "email": "miguel@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Free",
    "idUsuario": 2,
    "suscripciones": [
      {
        "tipoPlan": "Free",
        "fechaInicio": "2026-04-01",
        "fechaVencimiento": "2027-04-01",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 2,
        "pagos": [
          {
            "monto": 0.0,
            "fechaPago": "2026-04-01",
            "metodoPago": "Efectivo",
            "resultado": "Aprobado",
            "idPago": 2
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 1,
        "nombreArtistico": "Bad Bunny",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 1,
        "titulo": "Titi Me Pregunto",
        "fechaLike": "GETDATE()"
      },
      {
        "idCancion": 10,
        "titulo": "Nuestro Juramento",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Jose Freire",
    "email": "jose@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Free",
    "idUsuario": 3,
    "suscripciones": [
      {
        "tipoPlan": "Free",
        "fechaInicio": "2026-04-01",
        "fechaVencimiento": "2027-04-01",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 3,
        "pagos": [
          {
            "monto": 0.0,
            "fechaPago": "2026-04-01",
            "metodoPago": "Efectivo",
            "resultado": "Aprobado",
            "idPago": 3
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 2,
        "nombreArtistico": "Karol G",
        "fechaSeguimiento": "GETDATE()"
      },
      {
        "idArtista": 3,
        "nombreArtistico": "Mora",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 5,
        "titulo": "TQG",
        "fechaLike": "GETDATE()"
      },
      {
        "idCancion": 7,
        "titulo": 512,
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Administrador General",
    "email": "admin@streamflow.com",
    "contrasena": "admin123",
    "estado": "Activo",
    "tipoUsuario": "Administrador",
    "idUsuario": 4,
    "suscripciones": [],
    "artistasSeguidos": [],
    "cancionesLike": []
  },
  {
    "nombre": "Gestor Catalogo",
    "email": "gestor@streamflow.com",
    "contrasena": "gestor123",
    "estado": "Activo",
    "tipoUsuario": "GestorContenido",
    "idUsuario": 5,
    "suscripciones": [],
    "artistasSeguidos": [],
    "cancionesLike": []
  },
  {
    "nombre": "Ana Torres",
    "email": "ana.torres@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Premium",
    "idUsuario": 6,
    "suscripciones": [
      {
        "tipoPlan": "Premium Individual",
        "fechaInicio": "2026-04-03",
        "fechaVencimiento": "2026-05-03",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 4,
        "pagos": [
          {
            "monto": 5.99,
            "fechaPago": "2026-04-03",
            "metodoPago": "Tarjeta",
            "resultado": "Aprobado",
            "idPago": 4
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 5,
        "nombreArtistico": "Feid",
        "fechaSeguimiento": "GETDATE()"
      },
      {
        "idArtista": 1,
        "nombreArtistico": "Bad Bunny",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 13,
        "titulo": "Normal",
        "fechaLike": "GETDATE()"
      },
      {
        "idCancion": 14,
        "titulo": "Feliz Cumpleanos Ferxxo",
        "fechaLike": "GETDATE()"
      },
      {
        "idCancion": 1,
        "titulo": "Titi Me Pregunto",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Carlos Mejia",
    "email": "carlos.mejia@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Free",
    "idUsuario": 7,
    "suscripciones": [
      {
        "tipoPlan": "Free",
        "fechaInicio": "2026-04-03",
        "fechaVencimiento": "2027-04-03",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 5,
        "pagos": [
          {
            "monto": 0.0,
            "fechaPago": "2026-04-03",
            "metodoPago": "Efectivo",
            "resultado": "Aprobado",
            "idPago": 5
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 7,
        "nombreArtistico": "The Weeknd",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 18,
        "titulo": "Blinding Lights",
        "fechaLike": "GETDATE()"
      },
      {
        "idCancion": 2,
        "titulo": "Me Porto Bonito",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Valeria Castillo",
    "email": "valeria.castillo@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Premium",
    "idUsuario": 8,
    "suscripciones": [
      {
        "tipoPlan": "Premium Familiar",
        "fechaInicio": "2026-04-05",
        "fechaVencimiento": "2026-05-05",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 6,
        "pagos": [
          {
            "monto": 8.99,
            "fechaPago": "2026-04-05",
            "metodoPago": "Transferencia",
            "resultado": "Aprobado",
            "idPago": 6
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 8,
        "nombreArtistico": "Dua Lipa",
        "fechaSeguimiento": "GETDATE()"
      },
      {
        "idArtista": 6,
        "nombreArtistico": "Shakira",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 20,
        "titulo": "Levitating",
        "fechaLike": "GETDATE()"
      },
      {
        "idCancion": 21,
        "titulo": "Dont Start Now",
        "fechaLike": "GETDATE()"
      },
      {
        "idCancion": 4,
        "titulo": "Provenza",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Daniel Rivera",
    "email": "daniel.rivera@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Free",
    "idUsuario": 9,
    "suscripciones": [
      {
        "tipoPlan": "Free",
        "fechaInicio": "2026-04-05",
        "fechaVencimiento": "2027-04-05",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 7,
        "pagos": [
          {
            "monto": 0.0,
            "fechaPago": "2026-04-05",
            "metodoPago": "Efectivo",
            "resultado": "Aprobado",
            "idPago": 7
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 6,
        "nombreArtistico": "Shakira",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 16,
        "titulo": "Suerte",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Camila Ortiz",
    "email": "camila.ortiz@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Premium",
    "idUsuario": 10,
    "suscripciones": [
      {
        "tipoPlan": "Premium Individual",
        "fechaInicio": "2026-04-07",
        "fechaVencimiento": "2026-05-07",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 8,
        "pagos": [
          {
            "monto": 5.99,
            "fechaPago": "2026-04-07",
            "metodoPago": "Tarjeta",
            "resultado": "Aprobado",
            "idPago": 8
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 2,
        "nombreArtistico": "Karol G",
        "fechaSeguimiento": "GETDATE()"
      },
      {
        "idArtista": 5,
        "nombreArtistico": "Feid",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 5,
        "titulo": "TQG",
        "fechaLike": "GETDATE()"
      },
      {
        "idCancion": 6,
        "titulo": "Mientras Me Curo Del Cora",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Mateo Sanchez",
    "email": "mateo.sanchez@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Free",
    "idUsuario": 11,
    "suscripciones": [
      {
        "tipoPlan": "Free",
        "fechaInicio": "2026-04-07",
        "fechaVencimiento": "2027-04-07",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 9,
        "pagos": [
          {
            "monto": 0.0,
            "fechaPago": "2026-04-07",
            "metodoPago": "Efectivo",
            "resultado": "Aprobado",
            "idPago": 9
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 1,
        "nombreArtistico": "Bad Bunny",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 3,
        "titulo": "Ojitos Lindos",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Lucia Fernandez",
    "email": "lucia.fernandez@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Premium",
    "idUsuario": 12,
    "suscripciones": [
      {
        "tipoPlan": "Premium Estudiante",
        "fechaInicio": "2026-04-09",
        "fechaVencimiento": "2026-05-09",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 10,
        "pagos": [
          {
            "monto": 3.99,
            "fechaPago": "2026-04-09",
            "metodoPago": "Tarjeta",
            "resultado": "Aprobado",
            "idPago": 10
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 7,
        "nombreArtistico": "The Weeknd",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 19,
        "titulo": "Save Your Tears",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Andres Lopez",
    "email": "andres.lopez@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Free",
    "idUsuario": 13,
    "suscripciones": [
      {
        "tipoPlan": "Free",
        "fechaInicio": "2026-04-09",
        "fechaVencimiento": "2027-04-09",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 11,
        "pagos": [
          {
            "monto": 0.0,
            "fechaPago": "2026-04-09",
            "metodoPago": "Efectivo",
            "resultado": "Aprobado",
            "idPago": 11
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 3,
        "nombreArtistico": "Mora",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 8,
        "titulo": "La Inocente",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Sofia Herrera",
    "email": "sofia.herrera@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Premium",
    "idUsuario": 14,
    "suscripciones": [
      {
        "tipoPlan": "Premium Individual",
        "fechaInicio": "2026-04-11",
        "fechaVencimiento": "2026-05-11",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 12,
        "pagos": [
          {
            "monto": 5.99,
            "fechaPago": "2026-04-11",
            "metodoPago": "Transferencia",
            "resultado": "Aprobado",
            "idPago": 12
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 4,
        "nombreArtistico": "Julio Jaramillo",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 11,
        "titulo": "Fatalidad",
        "fechaLike": "GETDATE()"
      }
    ]
  },
  {
    "nombre": "Diego Ramirez",
    "email": "diego.ramirez@streamflow.com",
    "contrasena": 12345,
    "estado": "Activo",
    "tipoUsuario": "Free",
    "idUsuario": 15,
    "suscripciones": [
      {
        "tipoPlan": "Free",
        "fechaInicio": "2026-04-11",
        "fechaVencimiento": "2027-04-11",
        "estadoSuscripcion": "Activo",
        "idSuscripcion": 13,
        "pagos": [
          {
            "monto": 0.0,
            "fechaPago": "2026-04-11",
            "metodoPago": "Efectivo",
            "resultado": "Aprobado",
            "idPago": 13
          }
        ]
      }
    ],
    "artistasSeguidos": [
      {
        "idArtista": 4,
        "nombreArtistico": "Julio Jaramillo",
        "fechaSeguimiento": "GETDATE()"
      },
      {
        "idArtista": 6,
        "nombreArtistico": "Shakira",
        "fechaSeguimiento": "GETDATE()"
      }
    ],
    "cancionesLike": [
      {
        "idCancion": 12,
        "titulo": "Rondando Tu Esquina",
        "fechaLike": "GETDATE()"
      }
    ]
  }
];
const artistas = [
  {
    "nombreArtistico": "Bad Bunny",
    "biografia": "Artista urbano latino",
    "pais": "Puerto Rico",
    "idArtista": 1,
    "estadoArtista": "Activo",
    "discografica": {
      "nombreDisquera": "Universal Music",
      "paisDisquera": "Estados Unidos",
      "idDiscografica": 1
    },
    "albumes": [
      {
        "titulo": "Un Verano Sin Ti",
        "fechaLanzamiento": "2022-05-06",
        "tipo": "Album",
        "idAlbum": 1,
        "canciones": [
          {
            "titulo": "Titi Me Pregunto",
            "duracionSeg": 243,
            "estadoCancion": "Activo",
            "idCancion": 1,
            "generos": [
              "Reggaeton"
            ]
          },
          {
            "titulo": "Me Porto Bonito",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "idCancion": 2,
            "generos": [
              "Reggaeton"
            ]
          },
          {
            "titulo": "Ojitos Lindos",
            "duracionSeg": 258,
            "estadoCancion": "Activo",
            "idCancion": 3,
            "generos": [
              "Reggaeton"
            ]
          }
        ]
      },
      {
        "idAlbum": 10,
        "titulo": "Bad Bunny Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 28,
            "titulo": "Tití Me Preguntó",
            "duracionSeg": 244,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 29,
            "titulo": "Moscow Mule",
            "duracionSeg": 245,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 30,
            "titulo": "Dakiti",
            "duracionSeg": 205,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 31,
            "titulo": "Me Porto Bonito",
            "duracionSeg": 179,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 32,
            "titulo": "Yonaguni",
            "duracionSeg": 206,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "nombreArtistico": "Karol G",
    "biografia": "Cantante colombiana de musica urbana",
    "pais": "Colombia",
    "idArtista": 2,
    "estadoArtista": "Activo",
    "discografica": {
      "nombreDisquera": "Sony Music",
      "paisDisquera": "Estados Unidos",
      "idDiscografica": 2
    },
    "albumes": [
      {
        "titulo": "Manana Sera Bonito",
        "fechaLanzamiento": "2023-02-24",
        "tipo": "Album",
        "idAlbum": 2,
        "canciones": [
          {
            "titulo": "Provenza",
            "duracionSeg": 210,
            "estadoCancion": "Activo",
            "idCancion": 4,
            "generos": [
              "Pop Latino"
            ]
          },
          {
            "titulo": "TQG",
            "duracionSeg": 197,
            "estadoCancion": "Activo",
            "idCancion": 5,
            "generos": [
              "Reggaeton"
            ]
          },
          {
            "titulo": "Mientras Me Curo Del Cora",
            "duracionSeg": 164,
            "estadoCancion": "Activo",
            "idCancion": 6,
            "generos": [
              "Pop Latino"
            ]
          }
        ]
      },
      {
        "idAlbum": 36,
        "titulo": "Karol G Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 158,
            "titulo": "TQG",
            "duracionSeg": 199,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 159,
            "titulo": "Provenza",
            "duracionSeg": 210,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 160,
            "titulo": "Mañana Será Bonito",
            "duracionSeg": 193,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 161,
            "titulo": "Si Antes Te Hubiera Conocido",
            "duracionSeg": 195,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 162,
            "titulo": "Mi Ex Tenía Razón",
            "duracionSeg": 154,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "nombreArtistico": "Mora",
    "biografia": "Cantante y productor urbano",
    "pais": "Puerto Rico",
    "idArtista": 3,
    "estadoArtista": "Activo",
    "discografica": {
      "nombreDisquera": "Warner Music",
      "paisDisquera": "Estados Unidos",
      "idDiscografica": 3
    },
    "albumes": [
      {
        "titulo": "Microdosis",
        "fechaLanzamiento": "2022-04-01",
        "tipo": "Album",
        "idAlbum": 3,
        "canciones": [
          {
            "titulo": 512,
            "duracionSeg": 193,
            "estadoCancion": "Activo",
            "idCancion": 7,
            "generos": [
              "Trap Latino"
            ]
          },
          {
            "titulo": "La Inocente",
            "duracionSeg": 218,
            "estadoCancion": "Activo",
            "idCancion": 8,
            "generos": [
              "Trap Latino"
            ]
          },
          {
            "titulo": "Volando",
            "duracionSeg": 208,
            "estadoCancion": "Activo",
            "idCancion": 9,
            "generos": [
              "Trap Latino"
            ]
          }
        ]
      },
      {
        "idAlbum": 12,
        "titulo": "Mora Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 38,
            "titulo": "La Inocente",
            "duracionSeg": 203,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 39,
            "titulo": "Memoria",
            "duracionSeg": 186,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 40,
            "titulo": "Domingo de Bote",
            "duracionSeg": 192,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 41,
            "titulo": "Aurora",
            "duracionSeg": 201,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 42,
            "titulo": "Volando",
            "duracionSeg": 213,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "nombreArtistico": "Julio Jaramillo",
    "biografia": "Referente de musica ecuatoriana",
    "pais": "Ecuador",
    "idArtista": 4,
    "estadoArtista": "Activo",
    "discografica": {
      "nombreDisquera": "Independiente Ecuador",
      "paisDisquera": "Ecuador",
      "idDiscografica": 4
    },
    "albumes": [
      {
        "titulo": "Clasicos del Ecuador",
        "fechaLanzamiento": "1965-01-01",
        "tipo": "Album",
        "idAlbum": 4,
        "canciones": [
          {
            "titulo": "Nuestro Juramento",
            "duracionSeg": 205,
            "estadoCancion": "Activo",
            "idCancion": 10,
            "generos": [
              "Pasillo"
            ]
          },
          {
            "titulo": "Fatalidad",
            "duracionSeg": 190,
            "estadoCancion": "Activo",
            "idCancion": 11,
            "generos": [
              "Balada"
            ]
          },
          {
            "titulo": "Rondando Tu Esquina",
            "duracionSeg": 196,
            "estadoCancion": "Activo",
            "idCancion": 12,
            "generos": [
              "Balada"
            ]
          }
        ]
      }
    ]
  },
  {
    "nombreArtistico": "Feid",
    "biografia": "Cantante colombiano de musica urbana",
    "pais": "Colombia",
    "idArtista": 5,
    "estadoArtista": "Activo",
    "discografica": {
      "nombreDisquera": "Rimas Entertainment",
      "paisDisquera": "Puerto Rico",
      "idDiscografica": 5
    },
    "albumes": [
      {
        "titulo": "Feliz Cumpleanos Ferxxo",
        "fechaLanzamiento": "2022-09-14",
        "tipo": "Album",
        "idAlbum": 5,
        "canciones": [
          {
            "titulo": "Normal",
            "duracionSeg": 172,
            "estadoCancion": "Activo",
            "idCancion": 13,
            "generos": [
              "Reggaeton"
            ]
          },
          {
            "titulo": "Feliz Cumpleanos Ferxxo",
            "duracionSeg": 186,
            "estadoCancion": "Activo",
            "idCancion": 14,
            "generos": [
              "Reggaeton"
            ]
          },
          {
            "titulo": "Prohibidox",
            "duracionSeg": 180,
            "estadoCancion": "Activo",
            "idCancion": 15,
            "generos": [
              "Reggaeton"
            ]
          }
        ]
      },
      {
        "idAlbum": 37,
        "titulo": "Feid Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 163,
            "titulo": "Luna",
            "duracionSeg": 196,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 164,
            "titulo": "Feliz Cumpleaños Ferxxo",
            "duracionSeg": 155,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 165,
            "titulo": "Classy 101",
            "duracionSeg": 195,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 166,
            "titulo": "Normal",
            "duracionSeg": 172,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 167,
            "titulo": "Chorrito Pa Las Animas",
            "duracionSeg": 168,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "nombreArtistico": "Shakira",
    "biografia": "Cantante colombiana de pop latino",
    "pais": "Colombia",
    "idArtista": 6,
    "estadoArtista": "Activo",
    "discografica": {
      "nombreDisquera": "Sony Music",
      "paisDisquera": "Estados Unidos",
      "idDiscografica": 2
    },
    "albumes": [
      {
        "titulo": "Laundry Service",
        "fechaLanzamiento": "2001-11-13",
        "tipo": "Album",
        "idAlbum": 6,
        "canciones": [
          {
            "titulo": "Suerte",
            "duracionSeg": 196,
            "estadoCancion": "Activo",
            "idCancion": 16,
            "generos": [
              "Pop Latino"
            ]
          },
          {
            "titulo": "Te Aviso Te Anuncio",
            "duracionSeg": 225,
            "estadoCancion": "Activo",
            "idCancion": 17,
            "generos": [
              "Pop Latino"
            ]
          }
        ]
      },
      {
        "idAlbum": 59,
        "titulo": "Shakira Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 273,
            "titulo": "Hips Don't Lie",
            "duracionSeg": 218,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 274,
            "titulo": "Waka Waka",
            "duracionSeg": 202,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 275,
            "titulo": "Monotonía",
            "duracionSeg": 158,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 276,
            "titulo": "BZRP Music Sessions Vol. 53",
            "duracionSeg": 218,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 277,
            "titulo": "Whenever, Wherever",
            "duracionSeg": 196,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "nombreArtistico": "The Weeknd",
    "biografia": "Cantante canadiense de pop y R&B",
    "pais": "Canada",
    "idArtista": 7,
    "estadoArtista": "Activo",
    "discografica": {
      "nombreDisquera": "Interscope Records",
      "paisDisquera": "Estados Unidos",
      "idDiscografica": 6
    },
    "albumes": [
      {
        "titulo": "After Hours",
        "fechaLanzamiento": "2020-03-20",
        "tipo": "Album",
        "idAlbum": 7,
        "canciones": [
          {
            "titulo": "Blinding Lights",
            "duracionSeg": 200,
            "estadoCancion": "Activo",
            "idCancion": 18,
            "generos": [
              "R&B"
            ]
          },
          {
            "titulo": "Save Your Tears",
            "duracionSeg": 215,
            "estadoCancion": "Activo",
            "idCancion": 19,
            "generos": [
              "R&B"
            ]
          }
        ]
      },
      {
        "idAlbum": 24,
        "titulo": "The Weeknd Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 98,
            "titulo": "Blinding Lights",
            "duracionSeg": 200,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 99,
            "titulo": "Starboy",
            "duracionSeg": 230,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 100,
            "titulo": "Save Your Tears",
            "duracionSeg": 215,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 101,
            "titulo": "Can't Feel My Face",
            "duracionSeg": 213,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 102,
            "titulo": "One of the Girls",
            "duracionSeg": 244,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "nombreArtistico": "Dua Lipa",
    "biografia": "Cantante britanica de pop",
    "pais": "Reino Unido",
    "idArtista": 8,
    "estadoArtista": "Activo",
    "discografica": {
      "nombreDisquera": "Universal Music",
      "paisDisquera": "Estados Unidos",
      "idDiscografica": 1
    },
    "albumes": [
      {
        "titulo": "Future Nostalgia",
        "fechaLanzamiento": "2020-03-27",
        "tipo": "Album",
        "idAlbum": 8,
        "canciones": [
          {
            "titulo": "Levitating",
            "duracionSeg": 203,
            "estadoCancion": "Activo",
            "idCancion": 20,
            "generos": [
              "Pop"
            ]
          },
          {
            "titulo": "Dont Start Now",
            "duracionSeg": 183,
            "estadoCancion": "Activo",
            "idCancion": 21,
            "generos": [
              "Pop"
            ]
          },
          {
            "titulo": "Physical",
            "duracionSeg": 194,
            "estadoCancion": "Inactivo",
            "idCancion": 22,
            "generos": [
              "Electronica"
            ]
          }
        ]
      },
      {
        "idAlbum": 29,
        "titulo": "Dua Lipa Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 123,
            "titulo": "Levitating",
            "duracionSeg": 203,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 124,
            "titulo": "Don't Start Now",
            "duracionSeg": 183,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 125,
            "titulo": "New Rules",
            "duracionSeg": 209,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 126,
            "titulo": "Houdini",
            "duracionSeg": 185,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 127,
            "titulo": "Training Season",
            "duracionSeg": 209,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 9,
    "nombreArtistico": "Drake",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 9,
        "titulo": "Drake Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 23,
            "titulo": "God's Plan",
            "duracionSeg": 198,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 24,
            "titulo": "One Dance",
            "duracionSeg": 174,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 25,
            "titulo": "Hotline Bling",
            "duracionSeg": 267,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 26,
            "titulo": "In My Feelings",
            "duracionSeg": 217,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 27,
            "titulo": "Passionfruit",
            "duracionSeg": 299,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 10,
    "nombreArtistico": "Rauw Alejandro",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Puerto Rico",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 11,
        "titulo": "Rauw Alejandro Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 33,
            "titulo": "Todo de Ti",
            "duracionSeg": 199,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 34,
            "titulo": "Desesperados",
            "duracionSeg": 224,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 35,
            "titulo": "Dile a Él",
            "duracionSeg": 205,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 36,
            "titulo": "Museo",
            "duracionSeg": 208,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 37,
            "titulo": "Punto 40",
            "duracionSeg": 190,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 11,
    "nombreArtistico": "Paulo Londra",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Argentina",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 13,
        "titulo": "Paulo Londra Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 43,
            "titulo": "Adán y Eva",
            "duracionSeg": 258,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 44,
            "titulo": "Tal Vez",
            "duracionSeg": 244,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 45,
            "titulo": "Nena Maldición",
            "duracionSeg": 227,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 46,
            "titulo": "Plan A",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 47,
            "titulo": "Forever Alone",
            "duracionSeg": 220,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 12,
    "nombreArtistico": "Bizarrap",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Argentina",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 14,
        "titulo": "Bizarrap Sessions",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 48,
            "titulo": "BZRP Music Sessions Vol. 52",
            "duracionSeg": 198,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 49,
            "titulo": "BZRP Music Sessions Vol. 53",
            "duracionSeg": 218,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 50,
            "titulo": "BZRP Music Sessions Vol. 36",
            "duracionSeg": 160,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 51,
            "titulo": "BZRP Music Sessions Vol. 49",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 52,
            "titulo": "BZRP Music Sessions Vol. 57",
            "duracionSeg": 172,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 13,
    "nombreArtistico": "Nicki Nicole",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Argentina",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 15,
        "titulo": "Nicki Nicole Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 53,
            "titulo": "Wapo Traketero",
            "duracionSeg": 187,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 54,
            "titulo": "Colocao",
            "duracionSeg": 185,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 55,
            "titulo": "Mala Vida",
            "duracionSeg": 196,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 56,
            "titulo": "Dispara",
            "duracionSeg": 174,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 57,
            "titulo": "Ojos Verdes",
            "duracionSeg": 210,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 14,
    "nombreArtistico": "Rels B",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "España",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 16,
        "titulo": "Rels B Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 58,
            "titulo": "A Mí",
            "duracionSeg": 186,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 59,
            "titulo": "cómo dormiste?",
            "duracionSeg": 121,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 60,
            "titulo": "lo que hay x aquí",
            "duracionSeg": 180,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 61,
            "titulo": "Buenos Genes",
            "duracionSeg": 194,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 62,
            "titulo": "Me Olvidé de los 2",
            "duracionSeg": 206,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 15,
    "nombreArtistico": "Yandel",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Puerto Rico",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 17,
        "titulo": "Yandel Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 63,
            "titulo": "Encantadora",
            "duracionSeg": 223,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 64,
            "titulo": "Nunca Me Olvides",
            "duracionSeg": 216,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 65,
            "titulo": "Explícale",
            "duracionSeg": 221,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 66,
            "titulo": "Yandel 150",
            "duracionSeg": 216,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 67,
            "titulo": "Solo Mía",
            "duracionSeg": 204,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 16,
    "nombreArtistico": "Latin Mafia",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "México",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 18,
        "titulo": "Latin Mafia Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 68,
            "titulo": "Patadas de Ahogado",
            "duracionSeg": 192,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 69,
            "titulo": "Se Fue la Luz",
            "duracionSeg": 183,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 70,
            "titulo": "Julieta",
            "duracionSeg": 176,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 71,
            "titulo": "Continuo Atardecer",
            "duracionSeg": 202,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 72,
            "titulo": "Flores",
            "duracionSeg": 195,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 17,
    "nombreArtistico": "HUMBE",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "México",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 19,
        "titulo": "HUMBE Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 73,
            "titulo": "Fantasmas",
            "duracionSeg": 223,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 74,
            "titulo": "Confieso",
            "duracionSeg": 203,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 75,
            "titulo": "El Poeta",
            "duracionSeg": 214,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 76,
            "titulo": "Amor de Cine",
            "duracionSeg": 210,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 77,
            "titulo": "Kintsugi",
            "duracionSeg": 196,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 18,
    "nombreArtistico": "Nilo J",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Argentina",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 20,
        "titulo": "Nilo J Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 78,
            "titulo": "Milo J BZRP Music Sessions Vol. 57",
            "duracionSeg": 172,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 79,
            "titulo": "Milagrosa",
            "duracionSeg": 192,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 80,
            "titulo": "Rara Vez",
            "duracionSeg": 188,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 81,
            "titulo": "M.A.I",
            "duracionSeg": 190,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 82,
            "titulo": "Al Borde",
            "duracionSeg": 199,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 19,
    "nombreArtistico": "Kendrick Lamar",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 21,
        "titulo": "Hip Hop US Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 83,
            "titulo": "HUMBLE.",
            "duracionSeg": 177,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 84,
            "titulo": "DNA.",
            "duracionSeg": 185,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 85,
            "titulo": "Not Like Us",
            "duracionSeg": 274,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 86,
            "titulo": "Swimming Pools",
            "duracionSeg": 247,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 87,
            "titulo": "All The Stars",
            "duracionSeg": 232,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 20,
    "nombreArtistico": "Travis Scott",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 22,
        "titulo": "Travis Scott Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 88,
            "titulo": "SICKO MODE",
            "duracionSeg": 312,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 89,
            "titulo": "goosebumps",
            "duracionSeg": 243,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 90,
            "titulo": "HIGHEST IN THE ROOM",
            "duracionSeg": 175,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 91,
            "titulo": "FE!N",
            "duracionSeg": 191,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 92,
            "titulo": "MY EYES",
            "duracionSeg": 251,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 21,
    "nombreArtistico": "Post Malone",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 23,
        "titulo": "Post Malone Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 93,
            "titulo": "Circles",
            "duracionSeg": 215,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 94,
            "titulo": "Sunflower",
            "duracionSeg": 158,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 95,
            "titulo": "Rockstar",
            "duracionSeg": 218,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 96,
            "titulo": "Congratulations",
            "duracionSeg": 220,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 97,
            "titulo": "I Had Some Help",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 22,
    "nombreArtistico": "Taylor Swift",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 25,
        "titulo": "Taylor Swift Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 103,
            "titulo": "Cruel Summer",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 104,
            "titulo": "Blank Space",
            "duracionSeg": 231,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 105,
            "titulo": "Anti-Hero",
            "duracionSeg": 200,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 106,
            "titulo": "Shake It Off",
            "duracionSeg": 219,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 107,
            "titulo": "Fortnight",
            "duracionSeg": 228,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 23,
    "nombreArtistico": "Billie Eilish",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 26,
        "titulo": "Billie Eilish Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 108,
            "titulo": "bad guy",
            "duracionSeg": 194,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 109,
            "titulo": "BIRDS OF A FEATHER",
            "duracionSeg": 210,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 110,
            "titulo": "ocean eyes",
            "duracionSeg": 200,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 111,
            "titulo": "when the party's over",
            "duracionSeg": 196,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 112,
            "titulo": "lovely",
            "duracionSeg": 200,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 24,
    "nombreArtistico": "Olivia Rodrigo",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 27,
        "titulo": "Olivia Rodrigo Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 113,
            "titulo": "drivers license",
            "duracionSeg": 242,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 114,
            "titulo": "good 4 u",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 115,
            "titulo": "vampire",
            "duracionSeg": 219,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 116,
            "titulo": "deja vu",
            "duracionSeg": 215,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 117,
            "titulo": "traitor",
            "duracionSeg": 229,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 25,
    "nombreArtistico": "SZA",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 28,
        "titulo": "SZA Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 118,
            "titulo": "Kill Bill",
            "duracionSeg": 153,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 119,
            "titulo": "Snooze",
            "duracionSeg": 201,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 120,
            "titulo": "Good Days",
            "duracionSeg": 279,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 121,
            "titulo": "Nobody Gets Me",
            "duracionSeg": 180,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 122,
            "titulo": "Broken Clocks",
            "duracionSeg": 231,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 26,
    "nombreArtistico": "Ariana Grande",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 30,
        "titulo": "Ariana Grande Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 128,
            "titulo": "7 rings",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 129,
            "titulo": "thank u, next",
            "duracionSeg": 207,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 130,
            "titulo": "positions",
            "duracionSeg": 172,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 131,
            "titulo": "we can't be friends",
            "duracionSeg": 228,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 132,
            "titulo": "Into You",
            "duracionSeg": 244,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 27,
    "nombreArtistico": "Harry Styles",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Reino Unido",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 31,
        "titulo": "Harry Styles Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 133,
            "titulo": "As It Was",
            "duracionSeg": 167,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 134,
            "titulo": "Watermelon Sugar",
            "duracionSeg": 174,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 135,
            "titulo": "Sign of the Times",
            "duracionSeg": 340,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 136,
            "titulo": "Adore You",
            "duracionSeg": 207,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 137,
            "titulo": "Late Night Talking",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 28,
    "nombreArtistico": "Ed Sheeran",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Reino Unido",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 32,
        "titulo": "Ed Sheeran Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 138,
            "titulo": "Shape of You",
            "duracionSeg": 234,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 139,
            "titulo": "Perfect",
            "duracionSeg": 263,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 140,
            "titulo": "Photograph",
            "duracionSeg": 258,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 141,
            "titulo": "Bad Habits",
            "duracionSeg": 231,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 142,
            "titulo": "Castle on the Hill",
            "duracionSeg": 261,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 29,
    "nombreArtistico": "Miley Cyrus",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 33,
        "titulo": "Miley Cyrus Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 143,
            "titulo": "Flowers",
            "duracionSeg": 200,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 144,
            "titulo": "Wrecking Ball",
            "duracionSeg": 221,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 145,
            "titulo": "Party in the U.S.A.",
            "duracionSeg": 202,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 146,
            "titulo": "Midnight Sky",
            "duracionSeg": 223,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 147,
            "titulo": "Used To Be Young",
            "duracionSeg": 191,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 30,
    "nombreArtistico": "Sabrina Carpenter",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 34,
        "titulo": "Sabrina Carpenter Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 148,
            "titulo": "Espresso",
            "duracionSeg": 175,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 149,
            "titulo": "Please Please Please",
            "duracionSeg": 186,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 150,
            "titulo": "Taste",
            "duracionSeg": 157,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 151,
            "titulo": "Nonsense",
            "duracionSeg": 163,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 152,
            "titulo": "Feather",
            "duracionSeg": 185,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 31,
    "nombreArtistico": "Morgan Wallen",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 35,
        "titulo": "Country Pop Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 153,
            "titulo": "Last Night",
            "duracionSeg": 163,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 154,
            "titulo": "You Proof",
            "duracionSeg": 157,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 155,
            "titulo": "Wasted On You",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 156,
            "titulo": "Thinkin' Bout Me",
            "duracionSeg": 177,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 157,
            "titulo": "Whiskey Glasses",
            "duracionSeg": 234,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 32,
    "nombreArtistico": "J Balvin",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Colombia",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 38,
        "titulo": "J Balvin Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 168,
            "titulo": "Mi Gente",
            "duracionSeg": 189,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 169,
            "titulo": "Ginza",
            "duracionSeg": 171,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 170,
            "titulo": "Rojo",
            "duracionSeg": 150,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 171,
            "titulo": "Qué Más Pues?",
            "duracionSeg": 217,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 172,
            "titulo": "Ay Vamos",
            "duracionSeg": 226,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 33,
    "nombreArtistico": "Maluma",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Colombia",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 39,
        "titulo": "Maluma Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 173,
            "titulo": "Hawái",
            "duracionSeg": 199,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 174,
            "titulo": "Felices los 4",
            "duracionSeg": 229,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 175,
            "titulo": "Borro Cassette",
            "duracionSeg": 207,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 176,
            "titulo": "Sobrio",
            "duracionSeg": 201,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 177,
            "titulo": "Corazón",
            "duracionSeg": 184,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 34,
    "nombreArtistico": "Peso Pluma",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "México",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 40,
        "titulo": "Peso Pluma Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 178,
            "titulo": "Lady Gaga",
            "duracionSeg": 212,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 179,
            "titulo": "Ella Baila Sola",
            "duracionSeg": 165,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 180,
            "titulo": "PRC",
            "duracionSeg": 184,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 181,
            "titulo": "La Bebé",
            "duracionSeg": 234,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 182,
            "titulo": "La People",
            "duracionSeg": 153,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 35,
    "nombreArtistico": "Junior H",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "México",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 41,
        "titulo": "Junior H Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 183,
            "titulo": "Y Lloro",
            "duracionSeg": 181,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 184,
            "titulo": "Fin de Semana",
            "duracionSeg": 224,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 185,
            "titulo": "El Azul",
            "duracionSeg": 188,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 186,
            "titulo": "Extssy Model",
            "duracionSeg": 156,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 187,
            "titulo": "Las 3 Torres",
            "duracionSeg": 198,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 36,
    "nombreArtistico": "Natanael Cano",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "México",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 42,
        "titulo": "Natanael Cano Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 188,
            "titulo": "Amor Tumbado",
            "duracionSeg": 211,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 189,
            "titulo": "Madonna",
            "duracionSeg": 187,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 190,
            "titulo": "Pacas de Billetes",
            "duracionSeg": 205,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 191,
            "titulo": "PRC",
            "duracionSeg": 184,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 192,
            "titulo": "AMG",
            "duracionSeg": 175,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 37,
    "nombreArtistico": "Imagine Dragons",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 43,
        "titulo": "Rock Pop Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 193,
            "titulo": "Believer",
            "duracionSeg": 204,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 194,
            "titulo": "Radioactive",
            "duracionSeg": 186,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 195,
            "titulo": "Demons",
            "duracionSeg": 178,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 196,
            "titulo": "Thunder",
            "duracionSeg": 187,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 197,
            "titulo": "Whatever It Takes",
            "duracionSeg": 201,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 38,
    "nombreArtistico": "Coldplay",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Reino Unido",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 44,
        "titulo": "Coldplay Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 198,
            "titulo": "Yellow",
            "duracionSeg": 267,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 199,
            "titulo": "Viva La Vida",
            "duracionSeg": 242,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 200,
            "titulo": "Something Just Like This",
            "duracionSeg": 247,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 201,
            "titulo": "A Sky Full of Stars",
            "duracionSeg": 268,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 202,
            "titulo": "Fix You",
            "duracionSeg": 295,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 39,
    "nombreArtistico": "Linkin Park",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 45,
        "titulo": "Alternative Rock Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 203,
            "titulo": "In the End",
            "duracionSeg": 216,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 204,
            "titulo": "Numb",
            "duracionSeg": 187,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 205,
            "titulo": "What I've Done",
            "duracionSeg": 205,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 206,
            "titulo": "Faint",
            "duracionSeg": 163,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 207,
            "titulo": "One Step Closer",
            "duracionSeg": 157,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 40,
    "nombreArtistico": "Arctic Monkeys",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Reino Unido",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 46,
        "titulo": "Indie Rock Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 208,
            "titulo": "Do I Wanna Know?",
            "duracionSeg": 272,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 209,
            "titulo": 505,
            "duracionSeg": 253,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 210,
            "titulo": "R U Mine?",
            "duracionSeg": 201,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 211,
            "titulo": "I Wanna Be Yours",
            "duracionSeg": 184,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 212,
            "titulo": "Fluorescent Adolescent",
            "duracionSeg": 183,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 41,
    "nombreArtistico": "Tame Impala",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Australia",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 47,
        "titulo": "Psychedelic Pop Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 213,
            "titulo": "The Less I Know The Better",
            "duracionSeg": 216,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 214,
            "titulo": "Let It Happen",
            "duracionSeg": 467,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 215,
            "titulo": "Borderline",
            "duracionSeg": 237,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 216,
            "titulo": "Feels Like We Only Go Backwards",
            "duracionSeg": 193,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 217,
            "titulo": "New Person, Same Old Mistakes",
            "duracionSeg": 363,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 42,
    "nombreArtistico": "Metallica",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 48,
        "titulo": "Metal Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 218,
            "titulo": "Enter Sandman",
            "duracionSeg": 332,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 219,
            "titulo": "Nothing Else Matters",
            "duracionSeg": 388,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 220,
            "titulo": "Master of Puppets",
            "duracionSeg": 515,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 221,
            "titulo": "One",
            "duracionSeg": 447,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 222,
            "titulo": "Sad But True",
            "duracionSeg": 324,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 43,
    "nombreArtistico": "Queen",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Reino Unido",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 49,
        "titulo": "Classic Rock Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 223,
            "titulo": "Bohemian Rhapsody",
            "duracionSeg": 354,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 224,
            "titulo": "Don't Stop Me Now",
            "duracionSeg": 209,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 225,
            "titulo": "Another One Bites the Dust",
            "duracionSeg": 215,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 226,
            "titulo": "We Will Rock You",
            "duracionSeg": 122,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 227,
            "titulo": "Radio Ga Ga",
            "duracionSeg": 343,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 44,
    "nombreArtistico": "Daft Punk",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Francia",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 50,
        "titulo": "Electronic Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 228,
            "titulo": "Get Lucky",
            "duracionSeg": 369,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 229,
            "titulo": "One More Time",
            "duracionSeg": 320,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 230,
            "titulo": "Harder Better Faster Stronger",
            "duracionSeg": 224,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 231,
            "titulo": "Around the World",
            "duracionSeg": 429,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 232,
            "titulo": "Instant Crush",
            "duracionSeg": 337,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 45,
    "nombreArtistico": "Calvin Harris",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Reino Unido",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 51,
        "titulo": "EDM Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 233,
            "titulo": "Summer",
            "duracionSeg": 223,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 234,
            "titulo": "Feel So Close",
            "duracionSeg": 206,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 235,
            "titulo": "One Kiss",
            "duracionSeg": 214,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 236,
            "titulo": "This Is What You Came For",
            "duracionSeg": 222,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 237,
            "titulo": "How Deep Is Your Love",
            "duracionSeg": 212,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 46,
    "nombreArtistico": "Martin Garrix",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Países Bajos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 52,
        "titulo": "Festival EDM Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 238,
            "titulo": "Animals",
            "duracionSeg": 303,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 239,
            "titulo": "Scared to Be Lonely",
            "duracionSeg": 221,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 240,
            "titulo": "In the Name of Love",
            "duracionSeg": 196,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 241,
            "titulo": "Tremor",
            "duracionSeg": 294,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 242,
            "titulo": "High on Life",
            "duracionSeg": 230,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 47,
    "nombreArtistico": "Avicii",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Suecia",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 53,
        "titulo": "Avicii Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 243,
            "titulo": "Wake Me Up",
            "duracionSeg": 247,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 244,
            "titulo": "The Nights",
            "duracionSeg": 176,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 245,
            "titulo": "Levels",
            "duracionSeg": 199,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 246,
            "titulo": "Hey Brother",
            "duracionSeg": 254,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 247,
            "titulo": "Waiting For Love",
            "duracionSeg": 230,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 48,
    "nombreArtistico": "Beyoncé",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 54,
        "titulo": "Beyoncé Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 248,
            "titulo": "TEXAS HOLD 'EM",
            "duracionSeg": 233,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 249,
            "titulo": "CUFF IT",
            "duracionSeg": 225,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 250,
            "titulo": "Crazy In Love",
            "duracionSeg": 236,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 251,
            "titulo": "HALO",
            "duracionSeg": 261,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 252,
            "titulo": "BREAK MY SOUL",
            "duracionSeg": 278,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 49,
    "nombreArtistico": "Rihanna",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Barbados",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 55,
        "titulo": "Rihanna Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 253,
            "titulo": "Umbrella",
            "duracionSeg": 275,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 254,
            "titulo": "Diamonds",
            "duracionSeg": 225,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 255,
            "titulo": "Work",
            "duracionSeg": 219,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 256,
            "titulo": "We Found Love",
            "duracionSeg": 215,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 257,
            "titulo": "Only Girl",
            "duracionSeg": 235,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 50,
    "nombreArtistico": "Bruno Mars",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 56,
        "titulo": "Bruno Mars Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 258,
            "titulo": "Uptown Funk",
            "duracionSeg": 270,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 259,
            "titulo": "Locked out of Heaven",
            "duracionSeg": 233,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 260,
            "titulo": "Just the Way You Are",
            "duracionSeg": 221,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 261,
            "titulo": "That's What I Like",
            "duracionSeg": 206,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 262,
            "titulo": "24K Magic",
            "duracionSeg": 226,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 51,
    "nombreArtistico": "Kali Uchis",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Colombia",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 57,
        "titulo": "R&B Latino Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 263,
            "titulo": "telepatía",
            "duracionSeg": 160,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 264,
            "titulo": "Moonlight",
            "duracionSeg": 187,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 265,
            "titulo": "After the Storm",
            "duracionSeg": 207,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 266,
            "titulo": "Melting",
            "duracionSeg": 208,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 267,
            "titulo": "Igual Que Un Ángel",
            "duracionSeg": 260,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 52,
    "nombreArtistico": "Rosalía",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "España",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 58,
        "titulo": "Rosalía Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 268,
            "titulo": "DESPECHÁ",
            "duracionSeg": 157,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 269,
            "titulo": "LA FAMA",
            "duracionSeg": 188,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 270,
            "titulo": "MALAMENTE",
            "duracionSeg": 150,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 271,
            "titulo": "SAOKO",
            "duracionSeg": 137,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 272,
            "titulo": "BESO",
            "duracionSeg": 194,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 53,
    "nombreArtistico": "Manuel Turizo",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Colombia",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 60,
        "titulo": "Pop Urbano Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 278,
            "titulo": "La Bachata",
            "duracionSeg": 162,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 279,
            "titulo": "Una Lady Como Tú",
            "duracionSeg": 213,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 280,
            "titulo": "El Merengue",
            "duracionSeg": 189,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 281,
            "titulo": "Vagabundo",
            "duracionSeg": 215,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 282,
            "titulo": "Déjala Que Vuelva",
            "duracionSeg": 215,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 54,
    "nombreArtistico": "Ozuna",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Puerto Rico",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 61,
        "titulo": "Ozuna Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 283,
            "titulo": "Se Preparó",
            "duracionSeg": 188,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 284,
            "titulo": "Criminal",
            "duracionSeg": 235,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 285,
            "titulo": "Baila Baila Baila",
            "duracionSeg": 158,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 286,
            "titulo": "Taki Taki",
            "duracionSeg": 212,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 287,
            "titulo": "Caramelo",
            "duracionSeg": 218,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 55,
    "nombreArtistico": "Anuel AA",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Puerto Rico",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 62,
        "titulo": "Anuel AA Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 288,
            "titulo": "Sola",
            "duracionSeg": 214,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 289,
            "titulo": "Secreto",
            "duracionSeg": 258,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 290,
            "titulo": "China",
            "duracionSeg": 302,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 291,
            "titulo": "Me Gusta",
            "duracionSeg": 189,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 292,
            "titulo": "Adicto",
            "duracionSeg": 270,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 56,
    "nombreArtistico": "Daddy Yankee",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Puerto Rico",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 63,
        "titulo": "Daddy Yankee Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 293,
            "titulo": "Gasolina",
            "duracionSeg": 193,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 294,
            "titulo": "Con Calma",
            "duracionSeg": 193,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 295,
            "titulo": "Limbo",
            "duracionSeg": 224,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 296,
            "titulo": "Rompe",
            "duracionSeg": 190,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 297,
            "titulo": "La Despedida",
            "duracionSeg": 202,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 57,
    "nombreArtistico": "Wisin & Yandel",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Puerto Rico",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 64,
        "titulo": "Reggaeton Clásico Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 298,
            "titulo": "Rakata",
            "duracionSeg": 188,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 299,
            "titulo": "Abusadora",
            "duracionSeg": 208,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 300,
            "titulo": "Pam Pam",
            "duracionSeg": 214,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 301,
            "titulo": "Ahora Es",
            "duracionSeg": 205,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 302,
            "titulo": "Sexy Movimiento",
            "duracionSeg": 202,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 58,
    "nombreArtistico": "Myke Towers",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Puerto Rico",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 65,
        "titulo": "Myke Towers Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 303,
            "titulo": "LALA",
            "duracionSeg": 197,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 304,
            "titulo": "Diosa",
            "duracionSeg": 214,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 305,
            "titulo": "La Curiosidad",
            "duracionSeg": 220,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 306,
            "titulo": "Girl",
            "duracionSeg": 212,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 307,
            "titulo": "Experimento",
            "duracionSeg": 201,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 59,
    "nombreArtistico": "Eladio Carrión",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Puerto Rico",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 66,
        "titulo": "Eladio Carrión Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 308,
            "titulo": "Coco Chanel",
            "duracionSeg": 208,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 309,
            "titulo": "Kemba Walker",
            "duracionSeg": 206,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 310,
            "titulo": "Mbappe",
            "duracionSeg": 196,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 311,
            "titulo": "Hola Cómo Vas",
            "duracionSeg": 192,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 312,
            "titulo": "No Te Deseo el Mal",
            "duracionSeg": 202,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 60,
    "nombreArtistico": "Quevedo",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "España",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 67,
        "titulo": "Quevedo Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 313,
            "titulo": "BZRP Music Sessions Vol. 52",
            "duracionSeg": 198,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 314,
            "titulo": "Vista al Mar",
            "duracionSeg": 183,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 315,
            "titulo": "Columbia",
            "duracionSeg": 186,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 316,
            "titulo": "Playa del Inglés",
            "duracionSeg": 238,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 317,
            "titulo": "Buenas",
            "duracionSeg": 181,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 61,
    "nombreArtistico": "Central Cee",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Reino Unido",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 68,
        "titulo": "UK Rap Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 318,
            "titulo": "Dojo",
            "duracionSeg": 105,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 319,
            "titulo": "Sprinter",
            "duracionSeg": 229,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 320,
            "titulo": "Loading",
            "duracionSeg": 173,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 321,
            "titulo": "Let Go",
            "duracionSeg": 174,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 322,
            "titulo": "Band4Band",
            "duracionSeg": 140,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 62,
    "nombreArtistico": "21 Savage",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 69,
        "titulo": "21 Savage Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 323,
            "titulo": "Bank Account",
            "duracionSeg": 220,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 324,
            "titulo": "a lot",
            "duracionSeg": 288,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 325,
            "titulo": "red rum",
            "duracionSeg": 270,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 326,
            "titulo": "Rich Flex",
            "duracionSeg": 239,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 327,
            "titulo": "No Heart",
            "duracionSeg": 236,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  },
  {
    "idArtista": 63,
    "nombreArtistico": "Future",
    "biografia": "Artista agregado desde biblioteca popular",
    "pais": "Estados Unidos",
    "estadoArtista": "Activo",
    "discografica": {
      "idDiscografica": 7,
      "nombreDisquera": "StreamFlow Global",
      "paisDisquera": "Estados Unidos"
    },
    "albumes": [
      {
        "idAlbum": 70,
        "titulo": "Future Essentials",
        "fechaLanzamiento": "2025-01-01",
        "tipo": "Album",
        "canciones": [
          {
            "idCancion": 328,
            "titulo": "Mask Off",
            "duracionSeg": 204,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 329,
            "titulo": "Life Is Good",
            "duracionSeg": 237,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 330,
            "titulo": "WAIT FOR U",
            "duracionSeg": 189,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 331,
            "titulo": "Like That",
            "duracionSeg": 267,
            "estadoCancion": "Activo",
            "generos": []
          },
          {
            "idCancion": 332,
            "titulo": "March Madness",
            "duracionSeg": 262,
            "estadoCancion": "Activo",
            "generos": []
          }
        ]
      }
    ]
  }
];
const reproducciones = [
  {
    "idReproduccion": 1,
    "usuario": {
      "idUsuario": 1,
      "nombre": "Bruno Moreno",
      "email": "bruno@streamflow.com"
    },
    "cancion": {
      "idCancion": 1,
      "titulo": "Titi Me Pregunto",
      "artista": "Bad Bunny",
      "album": "Un Verano Sin Ti"
    },
    "fechaReproduccion": "2026-04-10 10:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 243,
    "fueSaltada": false
  },
  {
    "idReproduccion": 2,
    "usuario": {
      "idUsuario": 1,
      "nombre": "Bruno Moreno",
      "email": "bruno@streamflow.com"
    },
    "cancion": {
      "idCancion": 2,
      "titulo": "Me Porto Bonito",
      "artista": "Bad Bunny",
      "album": "Un Verano Sin Ti"
    },
    "fechaReproduccion": "2026-04-10 10:05",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 178,
    "fueSaltada": false
  },
  {
    "idReproduccion": 3,
    "usuario": {
      "idUsuario": 1,
      "nombre": "Bruno Moreno",
      "email": "bruno@streamflow.com"
    },
    "cancion": {
      "idCancion": 4,
      "titulo": "Provenza",
      "artista": "Karol G",
      "album": "Manana Sera Bonito"
    },
    "fechaReproduccion": "2026-04-11 12:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 180,
    "fueSaltada": true
  },
  {
    "idReproduccion": 4,
    "usuario": {
      "idUsuario": 2,
      "nombre": "Miguel Punin",
      "email": "miguel@streamflow.com"
    },
    "cancion": {
      "idCancion": 1,
      "titulo": "Titi Me Pregunto",
      "artista": "Bad Bunny",
      "album": "Un Verano Sin Ti"
    },
    "fechaReproduccion": "2026-04-11 14:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 200,
    "fueSaltada": true
  },
  {
    "idReproduccion": 5,
    "usuario": {
      "idUsuario": 2,
      "nombre": "Miguel Punin",
      "email": "miguel@streamflow.com"
    },
    "cancion": {
      "idCancion": 10,
      "titulo": "Nuestro Juramento",
      "artista": "Julio Jaramillo",
      "album": "Clasicos del Ecuador"
    },
    "fechaReproduccion": "2026-04-12 15:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 205,
    "fueSaltada": false
  },
  {
    "idReproduccion": 6,
    "usuario": {
      "idUsuario": 3,
      "nombre": "Jose Freire",
      "email": "jose@streamflow.com"
    },
    "cancion": {
      "idCancion": 5,
      "titulo": "TQG",
      "artista": "Karol G",
      "album": "Manana Sera Bonito"
    },
    "fechaReproduccion": "2026-04-12 17:00",
    "paisReproduccion": "Colombia",
    "duracionEscuchada": 197,
    "fueSaltada": false
  },
  {
    "idReproduccion": 7,
    "usuario": {
      "idUsuario": 3,
      "nombre": "Jose Freire",
      "email": "jose@streamflow.com"
    },
    "cancion": {
      "idCancion": 7,
      "titulo": 512,
      "artista": "Mora",
      "album": "Microdosis"
    },
    "fechaReproduccion": "2026-04-13 18:00",
    "paisReproduccion": "Peru",
    "duracionEscuchada": 193,
    "fueSaltada": false
  },
  {
    "idReproduccion": 8,
    "usuario": {
      "idUsuario": 1,
      "nombre": "Bruno Moreno",
      "email": "bruno@streamflow.com"
    },
    "cancion": {
      "idCancion": 10,
      "titulo": "Nuestro Juramento",
      "artista": "Julio Jaramillo",
      "album": "Clasicos del Ecuador"
    },
    "fechaReproduccion": "2026-04-14 09:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 205,
    "fueSaltada": false
  },
  {
    "idReproduccion": 9,
    "usuario": {
      "idUsuario": 6,
      "nombre": "Ana Torres",
      "email": "ana.torres@streamflow.com"
    },
    "cancion": {
      "idCancion": 13,
      "titulo": "Normal",
      "artista": "Feid",
      "album": "Feliz Cumpleanos Ferxxo"
    },
    "fechaReproduccion": "2026-04-14 10:30",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 172,
    "fueSaltada": false
  },
  {
    "idReproduccion": 10,
    "usuario": {
      "idUsuario": 6,
      "nombre": "Ana Torres",
      "email": "ana.torres@streamflow.com"
    },
    "cancion": {
      "idCancion": 14,
      "titulo": "Feliz Cumpleanos Ferxxo",
      "artista": "Feid",
      "album": "Feliz Cumpleanos Ferxxo"
    },
    "fechaReproduccion": "2026-04-14 10:35",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 186,
    "fueSaltada": false
  },
  {
    "idReproduccion": 11,
    "usuario": {
      "idUsuario": 7,
      "nombre": "Carlos Mejia",
      "email": "carlos.mejia@streamflow.com"
    },
    "cancion": {
      "idCancion": 18,
      "titulo": "Blinding Lights",
      "artista": "The Weeknd",
      "album": "After Hours"
    },
    "fechaReproduccion": "2026-04-15 11:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 200,
    "fueSaltada": false
  },
  {
    "idReproduccion": 12,
    "usuario": {
      "idUsuario": 8,
      "nombre": "Valeria Castillo",
      "email": "valeria.castillo@streamflow.com"
    },
    "cancion": {
      "idCancion": 20,
      "titulo": "Levitating",
      "artista": "Dua Lipa",
      "album": "Future Nostalgia"
    },
    "fechaReproduccion": "2026-04-15 11:20",
    "paisReproduccion": "Colombia",
    "duracionEscuchada": 203,
    "fueSaltada": false
  },
  {
    "idReproduccion": 13,
    "usuario": {
      "idUsuario": 8,
      "nombre": "Valeria Castillo",
      "email": "valeria.castillo@streamflow.com"
    },
    "cancion": {
      "idCancion": 21,
      "titulo": "Dont Start Now",
      "artista": "Dua Lipa",
      "album": "Future Nostalgia"
    },
    "fechaReproduccion": "2026-04-15 11:25",
    "paisReproduccion": "Colombia",
    "duracionEscuchada": 183,
    "fueSaltada": false
  },
  {
    "idReproduccion": 14,
    "usuario": {
      "idUsuario": 9,
      "nombre": "Daniel Rivera",
      "email": "daniel.rivera@streamflow.com"
    },
    "cancion": {
      "idCancion": 16,
      "titulo": "Suerte",
      "artista": "Shakira",
      "album": "Laundry Service"
    },
    "fechaReproduccion": "2026-04-16 12:00",
    "paisReproduccion": "Peru",
    "duracionEscuchada": 196,
    "fueSaltada": false
  },
  {
    "idReproduccion": 15,
    "usuario": {
      "idUsuario": 10,
      "nombre": "Camila Ortiz",
      "email": "camila.ortiz@streamflow.com"
    },
    "cancion": {
      "idCancion": 5,
      "titulo": "TQG",
      "artista": "Karol G",
      "album": "Manana Sera Bonito"
    },
    "fechaReproduccion": "2026-04-16 12:30",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 197,
    "fueSaltada": false
  },
  {
    "idReproduccion": 16,
    "usuario": {
      "idUsuario": 10,
      "nombre": "Camila Ortiz",
      "email": "camila.ortiz@streamflow.com"
    },
    "cancion": {
      "idCancion": 6,
      "titulo": "Mientras Me Curo Del Cora",
      "artista": "Karol G",
      "album": "Manana Sera Bonito"
    },
    "fechaReproduccion": "2026-04-16 12:35",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 120,
    "fueSaltada": true
  },
  {
    "idReproduccion": 17,
    "usuario": {
      "idUsuario": 11,
      "nombre": "Mateo Sanchez",
      "email": "mateo.sanchez@streamflow.com"
    },
    "cancion": {
      "idCancion": 3,
      "titulo": "Ojitos Lindos",
      "artista": "Bad Bunny",
      "album": "Un Verano Sin Ti"
    },
    "fechaReproduccion": "2026-04-17 13:00",
    "paisReproduccion": "Mexico",
    "duracionEscuchada": 258,
    "fueSaltada": false
  },
  {
    "idReproduccion": 18,
    "usuario": {
      "idUsuario": 12,
      "nombre": "Lucia Fernandez",
      "email": "lucia.fernandez@streamflow.com"
    },
    "cancion": {
      "idCancion": 19,
      "titulo": "Save Your Tears",
      "artista": "The Weeknd",
      "album": "After Hours"
    },
    "fechaReproduccion": "2026-04-17 13:20",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 215,
    "fueSaltada": false
  },
  {
    "idReproduccion": 19,
    "usuario": {
      "idUsuario": 13,
      "nombre": "Andres Lopez",
      "email": "andres.lopez@streamflow.com"
    },
    "cancion": {
      "idCancion": 8,
      "titulo": "La Inocente",
      "artista": "Mora",
      "album": "Microdosis"
    },
    "fechaReproduccion": "2026-04-18 14:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 218,
    "fueSaltada": false
  },
  {
    "idReproduccion": 20,
    "usuario": {
      "idUsuario": 14,
      "nombre": "Sofia Herrera",
      "email": "sofia.herrera@streamflow.com"
    },
    "cancion": {
      "idCancion": 11,
      "titulo": "Fatalidad",
      "artista": "Julio Jaramillo",
      "album": "Clasicos del Ecuador"
    },
    "fechaReproduccion": "2026-04-18 15:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 190,
    "fueSaltada": false
  },
  {
    "idReproduccion": 21,
    "usuario": {
      "idUsuario": 15,
      "nombre": "Diego Ramirez",
      "email": "diego.ramirez@streamflow.com"
    },
    "cancion": {
      "idCancion": 12,
      "titulo": "Rondando Tu Esquina",
      "artista": "Julio Jaramillo",
      "album": "Clasicos del Ecuador"
    },
    "fechaReproduccion": "2026-04-18 15:30",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 196,
    "fueSaltada": false
  },
  {
    "idReproduccion": 22,
    "usuario": {
      "idUsuario": 6,
      "nombre": "Ana Torres",
      "email": "ana.torres@streamflow.com"
    },
    "cancion": {
      "idCancion": 1,
      "titulo": "Titi Me Pregunto",
      "artista": "Bad Bunny",
      "album": "Un Verano Sin Ti"
    },
    "fechaReproduccion": "2026-04-19 09:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 243,
    "fueSaltada": false
  },
  {
    "idReproduccion": 23,
    "usuario": {
      "idUsuario": 7,
      "nombre": "Carlos Mejia",
      "email": "carlos.mejia@streamflow.com"
    },
    "cancion": {
      "idCancion": 2,
      "titulo": "Me Porto Bonito",
      "artista": "Bad Bunny",
      "album": "Un Verano Sin Ti"
    },
    "fechaReproduccion": "2026-04-19 09:20",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 100,
    "fueSaltada": true
  },
  {
    "idReproduccion": 24,
    "usuario": {
      "idUsuario": 8,
      "nombre": "Valeria Castillo",
      "email": "valeria.castillo@streamflow.com"
    },
    "cancion": {
      "idCancion": 4,
      "titulo": "Provenza",
      "artista": "Karol G",
      "album": "Manana Sera Bonito"
    },
    "fechaReproduccion": "2026-04-19 09:40",
    "paisReproduccion": "Colombia",
    "duracionEscuchada": 210,
    "fueSaltada": false
  },
  {
    "idReproduccion": 25,
    "usuario": {
      "idUsuario": 9,
      "nombre": "Daniel Rivera",
      "email": "daniel.rivera@streamflow.com"
    },
    "cancion": {
      "idCancion": 13,
      "titulo": "Normal",
      "artista": "Feid",
      "album": "Feliz Cumpleanos Ferxxo"
    },
    "fechaReproduccion": "2026-04-20 10:00",
    "paisReproduccion": "Peru",
    "duracionEscuchada": 172,
    "fueSaltada": false
  },
  {
    "idReproduccion": 26,
    "usuario": {
      "idUsuario": 10,
      "nombre": "Camila Ortiz",
      "email": "camila.ortiz@streamflow.com"
    },
    "cancion": {
      "idCancion": 18,
      "titulo": "Blinding Lights",
      "artista": "The Weeknd",
      "album": "After Hours"
    },
    "fechaReproduccion": "2026-04-20 10:30",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 200,
    "fueSaltada": false
  },
  {
    "idReproduccion": 27,
    "usuario": {
      "idUsuario": 11,
      "nombre": "Mateo Sanchez",
      "email": "mateo.sanchez@streamflow.com"
    },
    "cancion": {
      "idCancion": 20,
      "titulo": "Levitating",
      "artista": "Dua Lipa",
      "album": "Future Nostalgia"
    },
    "fechaReproduccion": "2026-04-20 11:00",
    "paisReproduccion": "Mexico",
    "duracionEscuchada": 203,
    "fueSaltada": false
  },
  {
    "idReproduccion": 28,
    "usuario": {
      "idUsuario": 12,
      "nombre": "Lucia Fernandez",
      "email": "lucia.fernandez@streamflow.com"
    },
    "cancion": {
      "idCancion": 21,
      "titulo": "Dont Start Now",
      "artista": "Dua Lipa",
      "album": "Future Nostalgia"
    },
    "fechaReproduccion": "2026-04-20 11:30",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 183,
    "fueSaltada": false
  },
  {
    "idReproduccion": 29,
    "usuario": {
      "idUsuario": 13,
      "nombre": "Andres Lopez",
      "email": "andres.lopez@streamflow.com"
    },
    "cancion": {
      "idCancion": 15,
      "titulo": "Prohibidox",
      "artista": "Feid",
      "album": "Feliz Cumpleanos Ferxxo"
    },
    "fechaReproduccion": "2026-04-21 12:00",
    "paisReproduccion": "Ecuador",
    "duracionEscuchada": 180,
    "fueSaltada": false
  },
  {
    "idReproduccion": 30,
    "usuario": {
      "idUsuario": 14,
      "nombre": "Sofia Herrera",
      "email": "sofia.herrera@streamflow.com"
    },
    "cancion": {
      "idCancion": 17,
      "titulo": "Te Aviso Te Anuncio",
      "artista": "Shakira",
      "album": "Laundry Service"
    },
    "fechaReproduccion": "2026-04-21 12:30",
    "paisReproduccion": "Colombia",
    "duracionEscuchada": 225,
    "fueSaltada": false
  }
];
const playlists = [
  {
    "nombrePlaylist": "Mis favoritas",
    "tipoPlaylist": "Privada",
    "idPlaylist": 1,
    "creador": {
      "idUsuario": 1,
      "nombre": "Bruno Moreno"
    },
    "canciones": [
      {
        "idCancion": 1,
        "titulo": "Titi Me Pregunto",
        "artista": "Bad Bunny",
        "album": "Un Verano Sin Ti",
        "idUsuarioAgrego": 1,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 4,
        "titulo": "Provenza",
        "artista": "Karol G",
        "album": "Manana Sera Bonito",
        "idUsuarioAgrego": 1,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 10,
        "titulo": "Nuestro Juramento",
        "artista": "Julio Jaramillo",
        "album": "Clasicos del Ecuador",
        "idUsuarioAgrego": 1,
        "fechaAgregado": "GETDATE()"
      }
    ]
  },
  {
    "nombrePlaylist": "Urbano Latino",
    "tipoPlaylist": "Publica",
    "idPlaylist": 2,
    "creador": {
      "idUsuario": 2,
      "nombre": "Miguel Punin"
    },
    "canciones": [
      {
        "idCancion": 1,
        "titulo": "Titi Me Pregunto",
        "artista": "Bad Bunny",
        "album": "Un Verano Sin Ti",
        "idUsuarioAgrego": 2,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 5,
        "titulo": "TQG",
        "artista": "Karol G",
        "album": "Manana Sera Bonito",
        "idUsuarioAgrego": 2,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 13,
        "titulo": "Normal",
        "artista": "Feid",
        "album": "Feliz Cumpleanos Ferxxo",
        "idUsuarioAgrego": 2,
        "fechaAgregado": "GETDATE()"
      }
    ]
  },
  {
    "nombrePlaylist": "Colaborativa amigos",
    "tipoPlaylist": "Colaborativa",
    "idPlaylist": 3,
    "creador": {
      "idUsuario": 3,
      "nombre": "Jose Freire"
    },
    "canciones": [
      {
        "idCancion": 7,
        "titulo": 512,
        "artista": "Mora",
        "album": "Microdosis",
        "idUsuarioAgrego": 3,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 10,
        "titulo": "Nuestro Juramento",
        "artista": "Julio Jaramillo",
        "album": "Clasicos del Ecuador",
        "idUsuarioAgrego": 1,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 18,
        "titulo": "Blinding Lights",
        "artista": "The Weeknd",
        "album": "After Hours",
        "idUsuarioAgrego": 6,
        "fechaAgregado": "GETDATE()"
      }
    ]
  },
  {
    "nombrePlaylist": "Musica para entrenar",
    "tipoPlaylist": "Publica",
    "idPlaylist": 4,
    "creador": {
      "idUsuario": 6,
      "nombre": "Ana Torres"
    },
    "canciones": [
      {
        "idCancion": 13,
        "titulo": "Normal",
        "artista": "Feid",
        "album": "Feliz Cumpleanos Ferxxo",
        "idUsuarioAgrego": 6,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 18,
        "titulo": "Blinding Lights",
        "artista": "The Weeknd",
        "album": "After Hours",
        "idUsuarioAgrego": 6,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 20,
        "titulo": "Levitating",
        "artista": "Dua Lipa",
        "album": "Future Nostalgia",
        "idUsuarioAgrego": 6,
        "fechaAgregado": "GETDATE()"
      }
    ]
  },
  {
    "nombrePlaylist": "Pop internacional",
    "tipoPlaylist": "Privada",
    "idPlaylist": 5,
    "creador": {
      "idUsuario": 8,
      "nombre": "Valeria Castillo"
    },
    "canciones": [
      {
        "idCancion": 18,
        "titulo": "Blinding Lights",
        "artista": "The Weeknd",
        "album": "After Hours",
        "idUsuarioAgrego": 8,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 19,
        "titulo": "Save Your Tears",
        "artista": "The Weeknd",
        "album": "After Hours",
        "idUsuarioAgrego": 8,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 20,
        "titulo": "Levitating",
        "artista": "Dua Lipa",
        "album": "Future Nostalgia",
        "idUsuarioAgrego": 8,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 21,
        "titulo": "Dont Start Now",
        "artista": "Dua Lipa",
        "album": "Future Nostalgia",
        "idUsuarioAgrego": 8,
        "fechaAgregado": "GETDATE()"
      }
    ]
  },
  {
    "nombrePlaylist": "Reggaeton actual",
    "tipoPlaylist": "Publica",
    "idPlaylist": 6,
    "creador": {
      "idUsuario": 10,
      "nombre": "Camila Ortiz"
    },
    "canciones": [
      {
        "idCancion": 1,
        "titulo": "Titi Me Pregunto",
        "artista": "Bad Bunny",
        "album": "Un Verano Sin Ti",
        "idUsuarioAgrego": 10,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 2,
        "titulo": "Me Porto Bonito",
        "artista": "Bad Bunny",
        "album": "Un Verano Sin Ti",
        "idUsuarioAgrego": 10,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 5,
        "titulo": "TQG",
        "artista": "Karol G",
        "album": "Manana Sera Bonito",
        "idUsuarioAgrego": 10,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 14,
        "titulo": "Feliz Cumpleanos Ferxxo",
        "artista": "Feid",
        "album": "Feliz Cumpleanos Ferxxo",
        "idUsuarioAgrego": 10,
        "fechaAgregado": "GETDATE()"
      }
    ]
  },
  {
    "nombrePlaylist": "Noche tranquila",
    "tipoPlaylist": "Privada",
    "idPlaylist": 7,
    "creador": {
      "idUsuario": 12,
      "nombre": "Lucia Fernandez"
    },
    "canciones": [
      {
        "idCancion": 10,
        "titulo": "Nuestro Juramento",
        "artista": "Julio Jaramillo",
        "album": "Clasicos del Ecuador",
        "idUsuarioAgrego": 12,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 11,
        "titulo": "Fatalidad",
        "artista": "Julio Jaramillo",
        "album": "Clasicos del Ecuador",
        "idUsuarioAgrego": 12,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 19,
        "titulo": "Save Your Tears",
        "artista": "The Weeknd",
        "album": "After Hours",
        "idUsuarioAgrego": 12,
        "fechaAgregado": "GETDATE()"
      }
    ]
  },
  {
    "nombrePlaylist": "Clasicos latinos",
    "tipoPlaylist": "Publica",
    "idPlaylist": 8,
    "creador": {
      "idUsuario": 14,
      "nombre": "Sofia Herrera"
    },
    "canciones": [
      {
        "idCancion": 10,
        "titulo": "Nuestro Juramento",
        "artista": "Julio Jaramillo",
        "album": "Clasicos del Ecuador",
        "idUsuarioAgrego": 14,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 12,
        "titulo": "Rondando Tu Esquina",
        "artista": "Julio Jaramillo",
        "album": "Clasicos del Ecuador",
        "idUsuarioAgrego": 14,
        "fechaAgregado": "GETDATE()"
      },
      {
        "idCancion": 16,
        "titulo": "Suerte",
        "artista": "Shakira",
        "album": "Laundry Service",
        "idUsuarioAgrego": 14,
        "fechaAgregado": "GETDATE()"
      }
    ]
  }
];
const notificaciones = [];

db.usuarios.insertMany(usuarios);
db.artistas.insertMany(artistas);
db.reproducciones.insertMany(reproducciones);
db.playlists.insertMany(playlists);
if (notificaciones.length > 0) db.notificaciones.insertMany(notificaciones);

// 4. Índices para búsquedas avanzadas
db.usuarios.createIndex({ email: 1 }, { unique: true, name: 'UX_usuarios_email' });
db.usuarios.createIndex({ tipoUsuario: 1, estado: 1 }, { name: 'IX_usuarios_tipo_estado' });
db.artistas.createIndex({ nombreArtistico: 1 }, { name: 'IX_artistas_nombre' });
db.artistas.createIndex({ 'albumes.canciones.titulo': 1 }, { name: 'IX_canciones_titulo_embebido' });
db.reproducciones.createIndex({ 'usuario.idUsuario': 1, fechaReproduccion: -1 }, { name: 'IX_reproducciones_usuario_fecha' });
db.reproducciones.createIndex({ 'cancion.idCancion': 1, fechaReproduccion: -1 }, { name: 'IX_reproducciones_cancion_fecha' });
db.playlists.createIndex({ 'creador.idUsuario': 1, tipoPlaylist: 1 }, { name: 'IX_playlists_creador_tipo' });

// 5. CRUD - Usuarios
// CREATE
db.usuarios.insertOne({
  idUsuario: 1001,
  nombre: 'Usuario Prueba Mongo',
  email: 'prueba.mongo@streamflow.com',
  contrasena: '12345',
  fechaRegistro: new Date(),
  estado: 'Activo',
  tipoUsuario: 'Free',
  suscripciones: [],
  artistasSeguidos: [],
  cancionesLike: []
});

// READ
db.usuarios.find({ estado: 'Activo' }, { contrasena: 0 }).limit(10);

// UPDATE
db.usuarios.updateOne(
  { email: 'prueba.mongo@streamflow.com' },
  { $set: { tipoUsuario: 'Premium' }, $push: { suscripciones: {
    idSuscripcion: 1001,
    tipoPlan: 'Premium Individual',
    fechaInicio: '2026-06-01',
    fechaVencimiento: '2026-07-01',
    estadoSuscripcion: 'Activo',
    pagos: [{ idPago: 1001, monto: 5.99, fechaPago: '2026-06-01', metodoPago: 'Tarjeta', resultado: 'Aprobado' }]
  } } }
);

// DELETE lógico recomendado para mantener trazabilidad
db.usuarios.updateOne(
  { email: 'prueba.mongo@streamflow.com' },
  { $set: { estado: 'Inactivo' } }
);

// 6. Consultas avanzadas con find
// 6.1 Usuarios Premium activos
db.usuarios.find(
  { tipoUsuario: 'Premium', estado: 'Activo' },
  { nombre: 1, email: 1, tipoUsuario: 1, _id: 0 }
);

// 6.2 Canciones por título dentro de documentos embebidos de artistas
db.artistas.find(
  { 'albumes.canciones.titulo': /Provenza/i },
  { nombreArtistico: 1, 'albumes.titulo': 1, 'albumes.canciones.titulo': 1, _id: 0 }
);

// 6.3 Reproducciones saltadas por país
db.reproducciones.find(
  { paisReproduccion: 'Ecuador', fueSaltada: true },
  { usuario: 1, cancion: 1, fechaReproduccion: 1, duracionEscuchada: 1, _id: 0 }
);

// 7. Consultas con lookup
// 7.1 Playlists con datos completos del usuario creador desde usuarios
db.playlists.aggregate([
  { $lookup: { from: 'usuarios', localField: 'creador.idUsuario', foreignField: 'idUsuario', as: 'usuarioCreador' } },
  { $unwind: '$usuarioCreador' },
  { $project: { _id: 0, nombrePlaylist: 1, tipoPlaylist: 1, creador: '$usuarioCreador.nombre', email: '$usuarioCreador.email', totalCanciones: { $size: '$canciones' } } }
]);

// 7.2 Reproducciones enriquecidas con el usuario desde colección usuarios
db.reproducciones.aggregate([
  { $lookup: { from: 'usuarios', localField: 'usuario.idUsuario', foreignField: 'idUsuario', as: 'usuarioCompleto' } },
  { $unwind: '$usuarioCompleto' },
  { $group: { _id: '$usuarioCompleto.nombre', totalReproducciones: { $sum: 1 }, cancionesSaltadas: { $sum: { $cond: ['$fueSaltada', 1, 0] } } } },
  { $sort: { totalReproducciones: -1 } }
]);

// 8. Búsqueda usando índices
// Ejecutar explain para evidenciar que usa IX_reproducciones_usuario_fecha.
db.reproducciones.find({ 'usuario.idUsuario': 1 }).sort({ fechaReproduccion: -1 }).explain('executionStats');

// Ejecutar explain para evidenciar índice por título de canción embebido.
db.artistas.find({ 'albumes.canciones.titulo': 'Titi Me Pregunto' }).explain('executionStats');

// 9. Lógica de negocio implementada en MongoDB
// Regla 1: no insertar reproducción si la canción está inactiva.
function registrarReproduccion(reproduccion) {
  const artista = db.artistas.findOne(
    { 'albumes.canciones.idCancion': reproduccion.cancion.idCancion },
    { 'albumes.$': 1, nombreArtistico: 1 }
  );

  if (!artista) throw new Error('La canción no existe en el catálogo.');

  const canciones = artista.albumes.flatMap(a => a.canciones || []);
  const cancion = canciones.find(c => c.idCancion === reproduccion.cancion.idCancion);
  if (cancion.estadoCancion === 'Inactivo') {
    throw new Error('No se puede reproducir una canción inactiva.');
  }

  return db.reproducciones.insertOne(reproduccion);
}

// Regla 2: actualizar usuario y notificar según resultado de pago.
function registrarPago(idUsuario, pago, suscripcion) {
  const nuevoTipo = pago.resultado === 'Aprobado' && suscripcion.tipoPlan !== 'Free' ? 'Premium' : 'Free';
  const estadoSuscripcion = pago.resultado === 'Aprobado' ? 'Activo' : pago.resultado === 'Fallido' ? 'Inactivo' : suscripcion.estadoSuscripcion;

  db.usuarios.updateOne(
    { idUsuario },
    {
      $set: { tipoUsuario: nuevoTipo },
      $push: { suscripciones: { ...suscripcion, estadoSuscripcion, pagos: [pago] } }
    }
  );

  db.notificaciones.insertOne({
    idUsuario,
    asunto: pago.resultado === 'Aprobado' ? 'Suscripción activada' : pago.resultado === 'Fallido' ? 'Pago fallido' : 'Pago pendiente',
    mensaje: pago.resultado === 'Aprobado' ? `Su plan ${suscripcion.tipoPlan} fue activado.` : 'Revise el estado de su pago.',
    fechaCreacion: new Date(),
    estadoEnvio: 'Pendiente'
  });
}

// 10. Validación final de carga
db.usuarios.countDocuments();
db.artistas.countDocuments();
db.reproducciones.countDocuments();
db.playlists.countDocuments();
