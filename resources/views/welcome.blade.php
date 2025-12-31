<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>AgriNutria</title>
    <!-- Deep Green Theme Color -->
    <meta name="theme-color" content="#1F7A5A">

    <!-- Fonts: DM Sans, Averia Sans Libre, Shadows Into Light -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Averia+Sans+Libre:wght@300;400;700&family=DM+Sans:wght@400;500;700&family=Shadows+Into+Light&display=swap"
        rel="stylesheet">

    <link rel="manifest" href="/build/manifest.webmanifest">
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>

<body class="antialiased">
    <div id="app"></div>
</body>

</html>