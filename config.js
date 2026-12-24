// Nastavení cloudové zálohy (viz NAVOD.md). Stačí vyplnit jedno nebo obě úložiště.
window.BADWEIGHT_CONFIG = {
  // OneDrive: "Application (client) ID" z registrace aplikace v Microsoft Entra.
  // Lze použít stejnou registraci jako u BadCars, jen do ní přidej adresu BadWeight jako další Redirect URI.
  clientId: 'e4312909-1cfc-4e83-91aa-9329801d8417',
  tenant: 'common',      // 'common' = osobní i pracovní/školní účty Microsoft
  // Google Drive: "Client ID" (končí na .apps.googleusercontent.com) z Google Cloud Console.
  googleClientId: ''
};
