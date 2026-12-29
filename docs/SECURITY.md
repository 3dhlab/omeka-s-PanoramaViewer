# Reporting a security concern

Use the repository’s private vulnerability reporting form when enabled. Keep sensitive material out of public issues. Include the module version, Omeka version, PHP version and a minimal reproduction using synthetic media. Omit credentials, collection records, access tokens and original media links.

## Private installations

Before importing restricted media, verify access to the original and every thumbnail using a signed-out browser and a user without access. Test full and partial requests. A private item flag cannot protect a static URL served outside Omeka’s permission checks. Protect alternate storage URLs and caches too. Confirm that an authorized reader can view the media and that access stops after sign-out.

Use only trusted sources for URL ingestion. Keep file validation enabled. Remove private metadata from viewing copies and preserve originals separately.
