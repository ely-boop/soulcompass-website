// The app used to live at this address. Old app links and login emails (soulcompass.online/#/...) go on to the app.
if (/^#(\/|access_token=|error=)/.test(location.hash)) location.replace('https://app.soulcompass.online/' + location.hash)
