function veInatorTrackingUrl(endpoint, feature, action) {
	const url = new URL(endpoint, document.baseURI);
	url.searchParams.set("utm_source", "valueedge-beautifier");
	url.searchParams.set("utm_medium", "browser-extension");
	url.searchParams.set("utm_campaign", feature);
	url.searchParams.set("utm_content", action);
	return url;
}
