"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    FB: any;
  }
}

export default function FacebookPageEmbed() {
  useEffect(() => {
    // Load Facebook SDK
    if (!document.getElementById("facebook-jssdk")) {
      const script = document.createElement("script");

      script.id = "facebook-jssdk";
      script.src =
        "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v23.0";

      script.async = true;
      script.defer = true;
      script.crossOrigin = "anonymous";

      document.body.appendChild(script);
    }

    // Re-render plugin
    if (window.FB) {
      window.FB.XFBML.parse();
    }
  }, []);

  return (
    <>
      <div id="fb-root"></div>

      <div
        className="fb-page"
        data-href="https://www.facebook.com/ReserveVFD317/"
        data-tabs="timeline"
        data-width="500"
        data-height="700"
        data-small-header="false"
        data-adapt-container-width="true"
        data-hide-cover="false"
        data-show-facepile="true"
      >
        <blockquote
          cite="https://www.facebook.com/ReserveVFD317/"
          className="fb-xfbml-parse-ignore"
        >
          <a href="https://www.facebook.com/ReserveVFD317/">
            Your Page
          </a>
        </blockquote>
      </div>
    </>
  );
}