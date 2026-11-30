if (!["localhost", "127.0.0.1"].includes(location.hostname)) {
    const script = document.createElement("script");

    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=G-FX7CFMMHFY";

    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];

    function gtag() {
        window.dataLayer.push(arguments);
    }

    gtag("js", new Date());
    gtag("config", "G-FX7CFMMHFY");
}
