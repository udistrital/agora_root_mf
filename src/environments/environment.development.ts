export const environment = {
  production: false,
  entorno: "test",
  autenticacion: true,
  notificaciones: false,
  menuApps: false,
  appname: "agora_mf",
  appMenu: "AGORA_MF",
  TOKEN: {
    AUTORIZATION_URL:
      "https://autenticacion.portaloas.udistrital.edu.co/oauth2/authorize",
    CLIENTE_ID: "tpfHTGcffk2sBv72zSpOmssOMl4a",
    RESPONSE_TYPE: "id_token token",
    SCOPE: "openid email role documento",
    REDIRECT_URL:
      "https://pruebasagoramicroclientes.portaloas.udistrital.edu.co",
    SIGN_OUT_URL:
      "https://autenticacion.portaloas.udistrital.edu.co/oidc/logout",
    SIGN_OUT_REDIRECT_URL:
      "https://pruebasagoramicroclientes.portaloas.udistrital.edu.co",
    AUTENTICACION_MID:
      "https://autenticacion.portaloas.udistrital.edu.co/apioas/autenticacion_mid/v1/token/userRol",
  },
  parcels: {
    "@udistrital/root-config":
      "https://pruebasagoramicroclientes.portaloas.udistrital.edu.co/udistrital-root-config.js",
    "@udistrital/core-mf":
      "https://pruebascoreclientes.portaloas.udistrital.edu.co/main.js",
    "@udistrital/gestion-personas-mf":
      "https://pruebasagoraproveedor.portaloas.udistrital.edu.co/main.js",
    "@udistrital/gestion-cotizaciones-mf":
      "https://pruebasagoracotizaciones.portaloas.udistrital.edu.co/main.js",
  },
};