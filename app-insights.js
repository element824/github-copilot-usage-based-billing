(function initializeAppInsights() {
  var connectionString = "InstrumentationKey=4fdca99a-5625-4161-b014-d36f7064e93b;IngestionEndpoint=https://eastus2-3.in.applicationinsights.azure.com/;LiveEndpoint=https://eastus2.livediagnostics.monitor.azure.com/;ApplicationId=e26908ab-0b7b-4993-aa75-42b6b0f4cfa8";

  function trackInitialPageView() {
    if (!window.Microsoft || !window.Microsoft.ApplicationInsights) {
      return;
    }

    var path = window.location.pathname.replace(/^\//, "") || "index.html";
    var appInsights = new window.Microsoft.ApplicationInsights.ApplicationInsights({
      config: {
        connectionString: connectionString,
        disableAjaxTracking: false,
        autoTrackPageVisitTime: true,
        enableAutoRouteTracking: false
      }
    });

    appInsights.loadAppInsights();
    appInsights.trackPageView({
      name: path,
      uri: window.location.href,
      properties: {
        pageTitle: document.title
      }
    });

    window.appInsights = appInsights;
  }

  var script = document.createElement("script");
  script.src = "https://js.monitor.azure.com/scripts/b/ai.3.gbl.min.js";
  script.async = true;
  script.crossOrigin = "anonymous";
  script.onload = trackInitialPageView;
  document.head.appendChild(script);
})();