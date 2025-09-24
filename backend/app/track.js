(function() {
    const apiUrl = "/api";
    let startTime = Date.now();

    function getDeviceType() {
        const ua = navigator.userAgent;
        if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
            return "tablet";
        }
        if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
            return "mobile";
        }
        return "desktop";
    }

    function track() {
        const duration = Math.round((Date.now() - startTime) / 1000);
        const data = {
            ip_address: "", // Will be set by the server
            user_agent: navigator.userAgent,
            country: navigator.language,
            device: getDeviceType(),
            source: document.referrer || "direct",
            page_view: {
                url: window.location.href,
                duration_seconds: duration
            }
        };

        fetch(`${apiUrl}/track/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => {
            console.log("Visitor tracked:", data);
            // Store visitor ID for goal tracking
            localStorage.setItem("webTrafficVisitorId", data.id);
        })
        .catch(error => console.error("Error tracking visitor:", error));
    }

    // Track on page load
    track();

    // Track goals
    window.trackGoal = function(goalName) {
        const visitorId = localStorage.getItem("webTrafficVisitorId");
        if (!visitorId) {
            console.error("Visitor ID not found. Cannot track goal.");
            return;
        }

        const goalData = { name: goalName };

        fetch(`${apiUrl}/track/goal/${visitorId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(goalData)
        })
        .then(response => response.json())
        .then(data => console.log("Goal tracked:", data))
        .catch(error => console.error("Error tracking goal:", error));
    };
})();
